/**
 * English source of truth for the blog article "Discord auto-translation free".
 * Adding a key here forces every other language file to provide it.
 */
const en = {
  metaTitle: "Auto Translate on Discord Without an Extension | Orax",
  metaDescription:
    "Translate Discord messages automatically between channels with Orax. No browser extension needed for members; unlock Orax Plus for 7 days with a Top.gg vote.",
  metaKeywords:
    "Discord auto translation, free Discord translation bot, Orax auto translate, Top.gg vote, Discord multilingual server",
  ogImageAlt: "Orax auto translate",
  breadcrumbHome: "Home",
  breadcrumbGuide: "Guide",
  publishedOn: "Published on {date}",
  readingTime: "{minutes} min read",
  heroTitle: "How to set up free auto translation on Discord",
  heroSubtitle:
    "Sync channels across languages in real time using Orax, unlocked for free for 7 days with a Top.gg vote.",
  introP1:
    "Running a multilingual Discord server usually means either splitting your community across separate chats or paying for a translation bot. With Orax, messages and embeds sent in one channel are automatically translated and posted in every linked channel.",
  introP2Before:
    "Auto Translate is part of Orax Plus, which you can unlock for free for 7 days at a time by voting on Top.gg from the Orax dashboard. If you'd rather skip voting, you can also check the ",
  pricingLinkAnchor: "pricing page",
  introP2After: ".",
  tocTitle: "On this page",
  tocHowItWorks: "How it works",
  tocSetup: "Step-by-step setup",
  tocProtected: "What stays intact",
  tocFaq: "FAQ",
  howTitle: "How it works",
  howP1:
    "Orax links channels together through an interserver group (inside one Discord server or across multiple servers). Each channel has its own language setting: when someone posts in #general-en, Orax translates the message into the target language of #general-fr, #general-es, or any other channel in the group.",
  howLi1:
    "Works inside a single Discord server or across a network of servers.",
  howLi2:
    "One language setting per channel. If the sender's channel has no language set, Orax detects the source language automatically.",
  howLi3:
    "Members don't need to install anything. Everything runs server-side.",
  setupTitle: "How to add auto translate to Discord",

  step1Title: "1. Invite Orax to your server",
  step1Body:
    "You need the Manage Server permission to add the bot. Invite Orax to your server and make sure it has View Channel, Send Messages, and Manage Webhooks in the channels you plan to translate.",
  step1Cta: "Add Orax to Discord",
  step1Note:
    "Tip: you don't need to grant Administrator. Giving Orax those permissions only on the channels it syncs is enough.",
  step2Title: "2. Create a group and link your channels",
  step2Body:
    "Sign in to the Orax dashboard with Discord, select your server, and create a group (or run /create-interserv-group in Discord). Then link one channel per language, for example:",
  step2Ex1: "#general-en (English)",
  step2Ex2: "#general-fr (French)",
  step2Ex3: "#general-es (Spanish)",
  step2After:
    "To link each channel, open the group's invite link from the dashboard or run /link-channel inside each channel on Discord. They can be in the same server or across separate servers.",
  step3Title: "3. Unlock Orax Plus for free",
  step3BodyBefore: "From the ",
  step3DashboardLink: "Orax dashboard",
  step3BodyAfter:
    ", open the server that owns the group and start the Top.gg vote there (either from the server page or when toggling Translation). Starting from the dashboard tells Orax which server should receive the 7 days of Orax Plus, with no card or subscription needed.",
  step4Title: "4. Enable translation and pick channel languages",
  step4Li1:
    "In your group settings on the dashboard, turn Translation on.",
  step4Li2:
    "In the Linked channels section, open the settings icon on each channel and choose its Translation language.",
  step4Li3:
    "Save and send a test message. Any channel left without a language receives messages untranslated.",
  protectedTitle: "What stays intact",
  protectedP1:
    "Only natural text (including embeds) is translated. Orax preserves Discord formatting so messages don't break:",
  protectedLi1: "User, role, and channel mentions (@user, @role, #channel)",
  protectedLi2: "Custom emojis (static and animated)",
  protectedLi3: "URLs and links",
  protectedLi4: "Inline code and code blocks",
  protectedNote:
    "Pinning a short note in each channel helps newcomers understand right away that messages are translated automatically.",
  faqTitle: "Frequently asked questions",
  faq1Q: "Is auto translation really free with Orax?",
  faq1A:
    "Yes. Starting a Top.gg vote from the Orax dashboard unlocks Orax Plus on your server for 7 days, including Auto Translate. Vote once a week and you keep it free indefinitely.",
  faq2Q: "Can I translate Discord messages without a browser extension?",
  faq2A:
    "Yes. An admin adds Orax to the server and sets a language for each linked channel. Members can use the regular Discord app on desktop or mobile without installing anything else.",
  faq5Q: "Does Discord have a built-in auto translate feature for linked channels?",
  faq5A:
    "Changing Discord’s language changes menus, not the messages people send. For automatic translation between channels, Orax posts a translated copy in each destination. For example, “See you tomorrow” in #general-en appears as “À demain” in #general-fr.",
  faq3Q: "Does it work on a single server as well as multiple servers?",
  faq3A:
    "Yes. You can place all your language channels in one Discord server or connect channels across several servers in the same group. Only the server that owns the group needs Orax Plus.",
  faq4Q: "What happens if I stop voting on Top.gg?",
  faq4A:
    "When your 7-day Orax Plus period expires, Auto Translate stops immediately. If Translation stays enabled without Orax Plus, Orax sends reminders and eventually pauses sync until you vote again or turn Translation off in the dashboard. Your channel languages stay saved, so voting again resumes translation right away.",
  ctaTitle: "Ready to set it up?",
  ctaSubtitle:
    "Invite Orax to your server, then open the dashboard to create your group and unlock Auto Translate.",
  ctaPrimary: "Add Orax to Discord",
  ctaSecondary: "Open dashboard",
  backToHome: "Back to home",
};

export default en;
