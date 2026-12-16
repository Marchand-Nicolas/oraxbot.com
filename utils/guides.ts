export const setupPaths = {
  en: "/blog/how-to-link-two-discord-servers",
  fr: "/blog/relier-deux-serveurs-discord",
};

export const guides = {
  chat: { path: "/discord-cross-server-chat", label: "Discord cross-server chat" },
  mirror: { path: "/discord-mirror-channel", label: "Mirror a Discord channel" },
  setup: { path: setupPaths.en, label: "How to link two Discord servers" },
  relay: { path: "/discord-relay-bot", label: "Discord message relay" },
  unifier: { path: "/alternatives/unifier", label: "Moving from Unifier" },
  giveaway: { path: "/blog/discord-cross-server-giveaway", label: "Cross-server giveaways" },
  staff: { path: "/blog/discord-shared-staff-chat", label: "Shared staff chat" },
  fr: { path: setupPaths.fr, label: "Relier deux serveurs Discord" },
};

export type GuideId = keyof typeof guides;
