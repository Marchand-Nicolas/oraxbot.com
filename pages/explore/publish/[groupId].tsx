import { useEffect } from "react";
import type { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { getPlatform } from "../../../utils/platforms";
import { detectActivePlatform } from "../../../utils/platforms/oauth";

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  const groupId = firstParam(query.groupId);
  const guildId = firstParam(query.guild);
  const platformSlug = firstParam(query.platform);
  const platform = platformSlug ? getPlatform(platformSlug) : undefined;

  if (!groupId || !guildId) {
    return {
      redirect: {
        destination: "/explore",
        permanent: false,
      },
    };
  }

  if (platform) {
    const params = new URLSearchParams();
    params.set("guild", guildId);
    params.set("tab", "explore");
    return {
      redirect: {
        destination: `/dashboard/${platform.slug}/ownedgroup/${encodeURIComponent(
          groupId,
        )}?${params.toString()}`,
        permanent: false,
      },
    };
  }

  return { props: {} };
};

export default function PublishGroupRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;
    const groupId = firstParam(router.query.groupId);
    const guildId = firstParam(router.query.guild);
    if (!groupId || !guildId) {
      router.replace("/explore");
      return;
    }

    const platformSlug = detectActivePlatform()?.slug || "discord";
    const params = new URLSearchParams();
    params.set("guild", guildId);
    params.set("tab", "explore");
    router.replace(
      `/dashboard/${platformSlug}/ownedgroup/${encodeURIComponent(
        groupId,
      )}?${params.toString()}`,
    );
  }, [router]);

  return null;
}
