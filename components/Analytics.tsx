import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { useEffect, useState } from "react";

function isExcluded() {
  return document.cookie.split(";").some((cookie) => cookie.trim() === "exclude_analytics=true");
}

export default function Analytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    const value = url.searchParams.get("exclude_analytics");
    if (value === "true" || value === "false") {
      const domain = /(^|\.)oraxbot\.com$/.test(url.hostname) ? "; Domain=oraxbot.com; Secure" : "";
      const age = value === "true" ? 31536000 : 0;
      document.cookie = `exclude_analytics=true; Path=/; Max-Age=${age}; SameSite=Lax${domain}`;
      url.searchParams.delete("exclude_analytics");
      window.history.replaceState(window.history.state, "", url.href);
    }
    setEnabled(value !== "true" && !isExcluded());
  }, []);

  return enabled ? <VercelAnalytics beforeSend={(event) => isExcluded() ? null : event} /> : null;
}
