import { useCallback, useEffect, useState } from "react";
import type { PlatformConfig } from "../utils/platforms/types";
import type { DiscordUser, Guild } from "../types";
import { getStorage, removeStorage } from "../utils/storage";
import { notify } from "../components/ui/NotificationSystem";
import {
  cachePlatformSession,
  clearPlatformToken,
  dashboardLoginUrl,
  exchangeOauthCode,
  fetchPlatformGuilds,
  fetchPlatformUser,
  filterAdminGuilds,
  getPlatformToken,
  persistPlatformToken,
  setActivePlatformSession,
} from "../utils/platforms/oauth";
import { t } from "../utils/i18n";

export interface PlatformAuthState {
  user: DiscordUser | undefined;
  guilds: Guild[];
  loading: boolean;
  loggedIn: boolean;
}

export interface UsePlatformAuthOptions {
  /**
   * When true (default, dashboard behavior), missing tokens redirect to OAuth
   * and 401 responses reload the page. When false (e.g. `/join/[linkId]`),
   * unauthenticated sessions expose `loggedIn: false` so the page can render
   * its own login prompt.
   */
  redirectOnUnauthenticated?: boolean;
}

export interface UsePlatformAuthResult extends PlatformAuthState {
  /**
   * Refetch the user profile + guilds from the platform API using the
   * token currently stored in the cookie. No-op when no token is set.
   */
  reload: () => void;
}

/**
 * Drives the OAuth flow for a platform page:
 *  - On mount, restores cached profile + admin guilds so the UI paints instantly.
 *  - If a `?code=` param is present (when redirecting is enabled), exchanges it
 *    for a token via the bot API and persists it in the platform cookie.
 *  - Loads the user profile + admin guilds in parallel from the platform's REST API.
 *  - Handles rate-limit retries (`retry_after`) and expired tokens (`401`).
 *
 * Returning the raw platform user/guild payloads lets each caller decide
 * how to render them.
 */
export function usePlatformAuth(
  platform: PlatformConfig | undefined,
  options: UsePlatformAuthOptions = {},
): UsePlatformAuthResult {
  const { redirectOnUnauthenticated = true } = options;
  const [state, setState] = useState<PlatformAuthState>({
    user: undefined,
    guilds: [],
    loading: Boolean(platform),
    loggedIn: false,
  });
  const [reloadCounter, setReloadCounter] = useState(0);

  useEffect(() => {
    if (!platform) {
      setState({
        user: undefined,
        guilds: [],
        loading: false,
        loggedIn: false,
      });
      return;
    }

    const activePlatform = platform;
    let cancelled = false;
    let retryTimeoutId: number | undefined;

    const params = new URLSearchParams(window.location.search);
    const code = redirectOnUnauthenticated ? params.get("code") : null;
    const stateTarget = params.get("state");
    const existingToken = getPlatformToken(activePlatform);

    if (code) {
      setState({
        user: undefined,
        guilds: [],
        loading: true,
        loggedIn: false,
      });
      exchangeOauthCode(activePlatform, code)
        .then((response) => {
          if (cancelled) return;
          if (!response.access_token || response.access_token === "undefined") {
            notify.error(
              t("notifications.loginFailedTitle"),
              t("notifications.loginFailedDesc"),
            );
            setTimeout(() => {
              window.location.href = `/dashboard/${activePlatform.slug}`;
            }, 2000);
            return;
          }

          const expiresIn =
            typeof response.expires_in === "number" ? response.expires_in : 0;
          persistPlatformToken(
            activePlatform,
            response.access_token,
            Math.max(expiresIn - 1000, 60),
          );

          if (stateTarget) {
            window.location.href = stateTarget;
            return;
          }

          loadUserData(response.access_token);
        })
        .catch(() => {
          if (cancelled) return;
          notify.error(
            t("notifications.loginFailedTitle"),
            t("notifications.loginFailedRetry"),
          );
          setTimeout(() => {
            window.location.href = `/dashboard/${activePlatform.slug}`;
          }, 3000);
        });
      return () => {
        cancelled = true;
      };
    }

    if (!existingToken) {
      if (!redirectOnUnauthenticated) {
        setState({
          user: undefined,
          guilds: [],
          loading: false,
          loggedIn: false,
        });
        return;
      }

      if (activePlatform.supportsSilentLogin) {
        window.location.replace(dashboardLoginUrl());
        return;
      }

      // No session: bounce to the platform's OAuth authorize URL. We embed
      // the destination in `state` so /dashboard (the redirect_uri) knows
      // which platform to exchange the code with and where to send the
      // user afterwards.
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.delete("code");
      currentUrl.searchParams.delete("state");
      const currentTarget = `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`;
      const target = currentTarget.startsWith(`/dashboard/${activePlatform.slug}`)
        ? currentTarget
        : `/dashboard/${activePlatform.slug}`;
      const stateParam = encodeURIComponent(target);
      const sep = activePlatform.authorizeUrl.includes("?") ? "&" : "?";
      window.location.href = `${activePlatform.authorizeUrl}${sep}state=${stateParam}`;
      return;
    }

    let restoredFromCache = false;
    const cachedUserRaw = getStorage(activePlatform.cachedUserStorageKey);
    const cachedGuildsRaw = getStorage(activePlatform.cachedGuildsStorageKey);
    if (cachedUserRaw && cachedGuildsRaw) {
      try {
        const cachedUser = JSON.parse(cachedUserRaw) as DiscordUser;
        const cachedGuilds = JSON.parse(cachedGuildsRaw) as Guild[];
        if (cachedUser?.id && Array.isArray(cachedGuilds) && !cancelled) {
          restoredFromCache = true;
          setState({
            user: cachedUser,
            guilds: cachedGuilds,
            loading: false,
            loggedIn: true,
          });
        }
      } catch (error) {
        console.error(
          `Error parsing cached data for ${activePlatform.slug}:`,
          error,
        );
        removeStorage(activePlatform.cachedUserStorageKey);
        removeStorage(activePlatform.cachedGuildsStorageKey);
      }
    }

    if (!restoredFromCache) {
      setState({
        user: undefined,
        guilds: [],
        loading: true,
        loggedIn: true,
      });
    }

    setActivePlatformSession(activePlatform, existingToken);
    loadUserData(existingToken);

    async function loadUserData(token: string) {
      const [userResult, guildsResult] = await Promise.allSettled([
        fetchPlatformUser(activePlatform, token),
        fetchPlatformGuilds(activePlatform, token),
      ]);
      if (cancelled) return;

      const userPayload =
        userResult.status === "fulfilled" ? userResult.value : undefined;
      const guildsPayload =
        guildsResult.status === "fulfilled" ? guildsResult.value : undefined;

      const isUnauthorized = (payload: unknown): boolean =>
        (payload as { message?: string } | undefined)?.message ===
        "401: Unauthorized";

      if (
        isUnauthorized(userPayload) ||
        isUnauthorized(guildsPayload) ||
        (!redirectOnUnauthenticated &&
          userResult.status === "fulfilled" &&
          !(userPayload as { retry_after?: number } | undefined)?.retry_after &&
          !userPayload?.id)
      ) {
        removeStorage(activePlatform.cachedUserStorageKey);
        removeStorage(activePlatform.cachedGuildsStorageKey);
        if (redirectOnUnauthenticated) {
          persistPlatformToken(activePlatform, "", 0);
          window.location.reload();
        } else {
          clearPlatformToken(activePlatform);
          setState({
            user: undefined,
            guilds: [],
            loading: false,
            loggedIn: false,
          });
        }
        return;
      }

      const userRetryAfter = (userPayload as { retry_after?: number } | undefined)
        ?.retry_after;
      const guildsRetryAfter = (
        guildsPayload as unknown as { retry_after?: number } | undefined
      )?.retry_after;

      if (userRetryAfter || guildsRetryAfter) {
        if (userPayload && !userRetryAfter) {
          setState((prev) => ({ ...prev, user: userPayload, loggedIn: true }));
        }
        const retryAfter = Math.max(userRetryAfter ?? 0, guildsRetryAfter ?? 0, 1);
        retryTimeoutId = window.setTimeout(
          () => loadUserData(token),
          retryAfter * 1000 + 50,
        );
        return;
      }

      if (userResult.status === "rejected" || !userPayload) {
        notify.error(
          t("notifications.dataLoadFailedTitle"),
          t("notifications.dataLoadFailedProfile", {
            platform: activePlatform.label,
          }),
        );
        setState((prev) => ({ ...prev, loading: false }));
        return;
      }

      if (guildsResult.status === "rejected") {
        notify.error(
          t("notifications.dataLoadFailedTitle"),
          t("notifications.dataLoadFailedGuilds", {
            platform: activePlatform.label,
          }),
        );
        setState((prev) => ({
          ...prev,
          user: userPayload,
          loading: false,
          loggedIn: true,
        }));
        return;
      }

      if (Array.isArray(guildsPayload)) {
        const adminGuilds = filterAdminGuilds(activePlatform, guildsPayload);
        cachePlatformSession(activePlatform, userPayload, adminGuilds);
        setState({
          user: userPayload,
          guilds: adminGuilds,
          loading: false,
          loggedIn: true,
        });
      } else {
        setState({
          user: userPayload,
          guilds: [],
          loading: false,
          loggedIn: true,
        });
      }
    }

    return () => {
      cancelled = true;
      if (retryTimeoutId !== undefined) {
        window.clearTimeout(retryTimeoutId);
      }
    };
  }, [platform, redirectOnUnauthenticated, reloadCounter]);

  const reload = useCallback(() => setReloadCounter((c) => c + 1), []);

  return { ...state, reload };
}
