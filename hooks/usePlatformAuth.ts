import { useEffect, useState } from "react";
import type { PlatformConfig } from "../utils/platforms/types";
import type { DiscordUser, Guild } from "../types";
import { getCookie } from "../utils/cookies";
import { getStorage, removeStorage } from "../utils/storage";
import { notify } from "../components/ui/NotificationSystem";
import {
  cachePlatformSession,
  exchangeOauthCode,
  fetchPlatformGuilds,
  fetchPlatformUser,
  filterAdminGuilds,
  persistPlatformToken,
  setActivePlatformSession,
} from "../utils/platforms/oauth";
import { t } from "../utils/i18n";

export interface PlatformAuthState {
  user: DiscordUser | undefined;
  guilds: Guild[];
  loading: boolean;
}

export interface UsePlatformAuthResult extends PlatformAuthState {
  /**
   * Refetch the user profile + guilds from the platform API using the
   * token currently stored in the cookie. No-op when no token is set.
   */
  reload: () => void;
}

/**
 * Drives the OAuth flow for a platform dashboard page:
 *  - On mount, restores cached profile data so the UI can paint instantly.
 *  - If a `?code=` param is present, exchanges it for a token via the bot
 *    API and persists it in the platform cookie.
 *  - Loads the user profile + admin guilds from the platform's REST API.
 *  - Handles the `?state=` redirect target after a successful login.
 *
 * Returning the raw platform user/guild payloads lets each caller decide
 * how to render them.
 */
export function usePlatformAuth(platform: PlatformConfig): UsePlatformAuthResult {
  const [state, setState] = useState<PlatformAuthState>({
    user: undefined,
    guilds: [],
    loading: true,
  });
  const [reloadCounter, setReloadCounter] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let retryTimeoutId: number | undefined;

    const cachedUserRaw = getStorage(platform.cachedUserStorageKey);
    const cachedGuildsRaw = getStorage(platform.cachedGuildsStorageKey);
    if (cachedUserRaw && cachedGuildsRaw) {
      try {
        const cachedUser = JSON.parse(cachedUserRaw) as DiscordUser;
        const cachedGuilds = JSON.parse(cachedGuildsRaw) as Guild[];
        if (!cancelled) {
          setState({
            user: cachedUser,
            guilds: cachedGuilds,
            loading: false,
          });
        }
      } catch (error) {
        console.error(`Error parsing cached data for ${platform.slug}:`, error);
        removeStorage(platform.cachedUserStorageKey);
        removeStorage(platform.cachedGuildsStorageKey);
      }
    }

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const stateTarget = params.get("state");
    const existingToken = getCookie(platform.cookieName);

    if (code) {
      exchangeOauthCode(platform, code)
        .then((response) => {
          if (cancelled) return;
          if (!response.access_token || response.access_token === "undefined") {
            notify.error(
              t("notifications.loginFailedTitle"),
              t("notifications.loginFailedDesc"),
            );
            setTimeout(() => {
              window.location.href = `/dashboard/${platform.slug}`;
            }, 2000);
            return;
          }

          const expiresIn =
            typeof response.expires_in === "number" ? response.expires_in : 0;
          persistPlatformToken(
            platform,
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
            window.location.href = `/dashboard/${platform.slug}`;
          }, 3000);
        });
      return;
    }

    if (!existingToken || existingToken === "undefined") {
      // No session: bounce to the platform's OAuth authorize URL. We embed
      // the destination in `state` so /dashboard (the redirect_uri) knows
      // which platform to exchange the code with and where to send the
      // user afterwards.
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.delete("code");
      currentUrl.searchParams.delete("state");
      const currentTarget = `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`;
      const target = currentTarget.startsWith(`/dashboard/${platform.slug}`)
        ? currentTarget
        : `/dashboard/${platform.slug}`;
      const stateParam = encodeURIComponent(target);
      const sep = platform.authorizeUrl.includes("?") ? "&" : "?";
      window.location.href = `${platform.authorizeUrl}${sep}state=${stateParam}`;
      return;
    }

    setActivePlatformSession(platform, existingToken);
    loadUserData(existingToken);

    async function loadUserData(token: string) {
      const [userResult, guildsResult] = await Promise.allSettled([
        fetchPlatformUser(platform, token),
        fetchPlatformGuilds(platform, token),
      ]);
      if (cancelled) return;

      const userPayload =
        userResult.status === "fulfilled" ? userResult.value : undefined;
      const guildsPayload =
        guildsResult.status === "fulfilled" ? guildsResult.value : undefined;

      const isUnauthorized = (payload: unknown): boolean =>
        (payload as { message?: string } | undefined)?.message ===
        "401: Unauthorized";

      if (isUnauthorized(userPayload) || isUnauthorized(guildsPayload)) {
        persistPlatformToken(platform, "", 0);
        window.location.reload();
        return;
      }

      const userRetryAfter = (userPayload as { retry_after?: number } | undefined)
        ?.retry_after;
      const guildsRetryAfter = (
        guildsPayload as unknown as { retry_after?: number } | undefined
      )?.retry_after;

      if (userRetryAfter || guildsRetryAfter) {
        if (userPayload && !userRetryAfter) {
          setState((prev) => ({ ...prev, user: userPayload }));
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
          t("notifications.dataLoadFailedProfile", { platform: platform.label }),
        );
        setState((prev) => ({ ...prev, loading: false }));
        return;
      }

      if (guildsResult.status === "rejected") {
        notify.error(
          t("notifications.dataLoadFailedTitle"),
          t("notifications.dataLoadFailedGuilds", { platform: platform.label }),
        );
        setState((prev) => ({ ...prev, user: userPayload, loading: false }));
        return;
      }

      if (Array.isArray(guildsPayload)) {
        const adminGuilds = filterAdminGuilds(platform, guildsPayload);
        cachePlatformSession(platform, userPayload, adminGuilds);
        setState({ user: userPayload, guilds: adminGuilds, loading: false });
      } else {
        setState({ user: userPayload, guilds: [], loading: false });
      }
    }

    return () => {
      cancelled = true;
      if (retryTimeoutId !== undefined) {
        window.clearTimeout(retryTimeoutId);
      }
    };
  }, [platform, reloadCounter]);

  const reload = () => setReloadCounter((c) => c + 1);

  return { ...state, reload };
}
