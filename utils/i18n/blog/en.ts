/**
 * English source of truth for the blog article "Discord auto-translation free".
 * Adding a key here forces every other language file to provide it.
 */
const en = {
  metaTitle: "Free Auto Translation on Discord with Orax",
  metaDescription:
    "Set up automatic message translation on your Discord server for free using Orax and a weekly Top.gg vote.",
  metaKeywords:
    "Discord auto translation, free Discord translation bot, Orax auto translate, Top.gg vote, Discord multilingual server",
  ogImageAlt: "Orax auto translate",
  breadcrumbHome: "Home",
  breadcrumbGuide: "Guide",
  publishedOn: "Published on {date}",
  readingTime: "{minutes} min read",
  heroTitle: "How to set up free auto translation on Discord",
  heroSubtitle:
    "Sync channels across languages in real time using Orax, unlocked for free with a weekly Top.gg vote.",
  introP1:
    "Running a multilingual Discord server usually means either splitting your community across separate chats or paying for a translation bot. With Orax, messages sent in one channel are automatically translated and posted in every linked channel in under a second.",
  introP2Before:
    "Auto Translate is part of Orax Plus, which you can unlock for free by voting for Orax on Top.gg once a week. If you'd rather skip voting, you can also check the ",
  pricingLinkAnchor: "pricing page",
  introP2After: ".",
  tocTitle: "On this page",
  tocHowItWorks: "How it works",
  tocSetup: "Step-by-step setup",
  tocProtected: "What stays intact",
  tocFaq: "FAQ",
  howTitle: "How it works",
  howP1:
    "Orax links channels together through an interserver group (either inside one Discord server or across multiple servers). Each channel has its own language setting: when someone posts in #general-en, Orax translates the message into the target language of #general-fr, #general-es, or any other channel in the group.",
  howLi1:
    "Works inside a single Discord server or across a network of servers.",
  howLi2:
    "One language setting per channel. If the sender's channel has no language set, Orax detects it automatically.",
  howLi3:
    "Members don't need to install anything. Everything runs server-side.",
  setupTitle: "Step-by-step setup",
  step1Title: "1. Invite Orax to your server",
  step1Body:
    "You need the Manage Server permission. Use the invite link below and pick the server you want to set up, making sure Orax can read and send messages in the channels you plan to translate.",
  step1Cta: "Add Orax to Discord",
  step1Note:
    "Tip: you don't need to grant Administrator. Giving Orax access only to the channels it syncs is enough.",
  step2Title: "2. Create a group and link your channels",
  step2Body:
    "Sign in to the Orax dashboard with Discord, select your server, and create a new group. Then add one channel per language, for example:",
  step2Ex1: "#general-en (English)",
  step2Ex2: "#general-fr (French)",
  step2Ex3: "#general-es (Spanish)",
  step2After:
    "These channels can live in the same server or in separate servers.",
  step3Title: "3. Unlock Orax Plus for free on Top.gg",
  step3BodyBefore: "Open ",
  step3TopggLink: "Orax's Top.gg page",
  step3BodyAfter:
    ", sign in with Discord, and click Vote. Within a couple of minutes, Orax Plus activates on your server for about a week, with no card or subscription required. Voting again extends it.",
  step4Title: "4. Enable translation and pick channel languages",
  step4Li1:
    "Open your group settings in the dashboard (or run /manage-group in Discord) and turn Translation on.",
  step4Li2:
    "Click each linked channel, open its settings, and select its Translation language.",
  step4Li3:
    "Save and send a test message. Any channel left without a language receives messages untranslated.",
  protectedTitle: "What stays intact",
  protectedP1:
    "Only natural text is translated. Orax preserves Discord formatting so messages don't break:",
  protectedLi1: "User and role mentions (@user, @role)",
  protectedLi2: "Custom emojis (<:name:id>)",
  protectedLi3: "URLs and links",
  protectedLi4: "Inline code and code blocks",
  protectedNote:
    "Pinning a short note in each channel helps newcomers understand that messages are translated automatically. Clear, everyday phrasing also translates much better than heavy slang or idioms.",
  faqTitle: "Frequently asked questions",
  faq1Q: "Is auto translation really free with Orax?",
  faq1A:
    "Yes. Voting for Orax on Top.gg unlocks Orax Plus on your server for about a week, including Auto Translate. Vote once a week and you keep it free indefinitely.",
  faq2Q: "Do server members need to install anything?",
  faq2A:
    "No. Translation happens server-side through Orax. Members simply read and write in their usual channel.",
  faq3Q: "Does it work on a single server as well as multiple servers?",
  faq3A:
    "Yes. You can place all your language channels in one Discord server or connect channels across several servers in the same group.",
  faq4Q: "What happens if I stop voting on Top.gg?",
  faq4A:
    "When your Orax Plus period expires, Auto Translate turns off while normal channel sync continues. Voting again turns translation back on immediately.",
  ctaTitle: "Ready to set it up?",
  ctaSubtitle:
    "Invite Orax to your server and unlock Auto Translate with a quick Top.gg vote.",
  ctaPrimary: "Add Orax to Discord",
  ctaSecondary: "Vote on Top.gg",
  backToHome: "Back to home",
};

export default en;
