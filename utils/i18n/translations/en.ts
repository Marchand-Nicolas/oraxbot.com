/**
 * English translations — the source of truth.
 *
 * Every other language file mirrors this exact shape. The `Translation`
 * type is derived from this object so adding a key here automatically
 * requires every language file to provide it.
 */
const en = {
  common: {
    cancel: "Cancel",
    continue: "Continue",
    close: "Close",
    okay: "Okay",
    loading: "Loading…",
    save: "Save",
    create: "Create",
    delete: "Delete",
    rename: "Rename",
    remove: "Remove",
    add: "Add",
    confirm: "Confirm",
    human: "Human",
    bot: "Bot",
    webhook: "Webhook",
  },

  nav: {
    support: "Support",
    tip: "Tip",
    createGroup: "Create an interserver group",
    exploreGroups: "Explore groups",
    inviteBot: "Invite the bot",
    switchPlatform: "Switch platform",
    logout: "Log out",
    user: "User",
    dashboard: "Dashboard",
    settings: "Settings",
  },

  oraxPlus: {
    badgeActive: "Orax Plus",
    badgeSupporter: "Orax Supporter",
    badgeFree: "Free plan",
    title: "Orax Plus",
    supportTitle: "Support Orax & unlock Orax Plus",
    supporterTitle: "Thank you for supporting Orax!",
    activeDesc:
      "This server has the extended Orax Plus limits, auto-translate, image moderation, the /resync command, and faster message sync.",
    supporterActiveDesc:
      "Your support keeps Orax independent and running smoothly. This server has extended limits, auto-translate, image moderation, /resync, and faster message sync.",
    freeDescSupport:
      "I've been building Orax independently for over 5 years, with no ads or data selling. Whatever amount you choose, you unlock every Orax Plus perk.",
    bannerFreeSubtitle:
      "Built by an indie dev for over 5 years · Unlock 100 groups, 50 channels, auto-translate, image moderation & /resync.",
    bannerCtaLabel: "Support Orax",
    bannerCtaLifetimeLabel: "Switch to Lifetime",
    bannerFromPrice: "from {price}",
    bannerCtaFromMonthly: "Support Orax — from {price}/mo",
    bannerCtaFromLifetime: "Switch to Lifetime — from {price}",
    compareFree: "Free",
    comparePlus: "Orax Plus",
    compareGroups: "Groups per server",
    compareChannels: "Channels per group",
    compareTranslateResync: "Auto-translate & /resync",
    compareImageModeration: "Image moderation",
    comparePriority: "Faster message sync",
    freeDescVote:
      "Vote for free on {provider}, subscribe monthly, or buy lifetime to unlock higher limits, auto-translate, image moderation, /resync, and faster message sync.",
    freeDescNoVote:
      "Subscribe monthly or buy lifetime to unlock higher limits, auto-translate, image moderation, /resync, and faster message sync.",
    learnMore: "Learn more",
    voteExpiresIn:
      "Expires in {time}, vote again to extend your plan.",
    battleRewardExpiresIn:
      "🏆 Won in the Group Battle, expires in {time}.",
    ownedGroups: "owned groups",
    channelsPerGroup: "channels per group",
    chooseContribution: "Choose your contribution",
    minPerMonth: "from {price}/mo",
    minOnce: "from {price} once",
    billingCycle: "Billing cycle",
    planMonthlyTab: "Monthly",
    planLifetimeTab: "Lifetime",
    upgradeToLifetime: "Switch to Lifetime",
    minTag: "min",
    customAmountButton: "Custom",
    customAmountAction: "Choose another amount",
    customAmountLabel: "Custom contribution amount",
    perMonthShort: "/mo",
    onceLabel: "once",
    customAmountInvalid: "Enter a valid amount (e.g. 5 or 5.50).",
    customAmountTooLow: "Minimum contribution is {min}.",
    customAmountTooHigh: "Maximum contribution is {max}.",
    impactMonthlyMin:
      "Covers server hosting and translation costs for your community.",
    impactMonthlyBoost:
      "Also helps keep Orax free for smaller communities.",
    impactMonthlySuper:
      "Directly funds new features and keeps Orax independent. Thank you!",
    impactLifetimeMin:
      "Unlocks Orax Plus forever and supports the project for the long haul.",
    impactLifetimeBoost:
      "A big boost toward server costs and keeping Orax independent.",
    impactLifetimeSuper:
      "Huge support that directly funds Orax's future. Thank you so much!",
    supportMonthlyCta: "Support Orax — {price}/mo",
    supportLifetimeCta: "Support Orax for life — {price}",
    freeVoteHint: "No budget right now? No worries:",
    subscribe: "Subscribe {price}/mo",
    lifetime: "Lifetime {price}",
    footnotePrefix:
      "15-day refund guarantee. Need to move Orax Plus to another server or have a question? ",
    footnoteLink: "Write to me directly",
    footnoteSuffix: " — I read and reply to every email myself.",
    only: "Orax Plus only",
    requiredTitle: "Orax Plus required",
    requiredDesc:
      "Auto translation is an Orax Plus feature. {vote} or subscribe to Orax Plus to enable automatic translation for this group.",
    requiredDescNoVote:
      " Subscribe to Orax Plus to enable automatic translation for this group.",
    imageModerationRequiredDesc:
      "Image moderation is an Orax Plus feature. {vote} or subscribe to Orax Plus to enable automatic image moderation for this group.",
    imageModerationRequiredDescNoVote:
      " Subscribe to Orax Plus to enable automatic image moderation for this group.",
    voteNotDetectedTitle: "Vote not detected yet",
    voteNotDetectedDesc:
      "Top.gg may still be processing your vote. If Orax Plus does not appear within a minute, reload the page.",
    activatedTitle: "Orax Plus activated",
    activatedExtendedDesc:
      "Your Top.gg vote extended this server's plan.",
    activatedNewDesc: "Your Top.gg vote was applied to this server.",
    activatedTopggDesc: "Your latest Top.gg vote was applied to this server.",
    voteOpenedTitle: "Vote opened",
    voteOpenedDesc:
      "Orax Plus will activate automatically when Top.gg sends the vote.",
    voteSetupFailedTitle: "Vote setup failed",
    retrievingVote: "Waiting for your vote or bump on FluxerList…",
    activatedFluxerDesc: "Your support on FluxerList unlocked Orax Plus for 7 days.",
    voteActivationFailedTitle: "Vote activation failed",
    groupLimitTitle: "Group limit reached",
    groupLimitDesc:
      "This server has reached its current group quota. {vote} or subscribe to Orax Plus to unlock more interserver groups.",
    groupLimitDescNoVote:
      " This server has reached its current group quota. Subscribe to Orax Plus to unlock more interserver groups.",
    transferTitle: "Orax Plus transferred",
    transferDesc: "Your plan has been moved to the selected server.",
    transferFailedTitle: "Transfer failed",
    transferFailedDesc:
      "Unable to transfer Orax Plus to that server. Please try again or contact support.",
    activationTimeoutTitle: "Activation taking longer than expected",
    activationTimeoutDesc:
      "Orax Plus should appear on the selected server within a minute or two. If it doesn't, please refresh the page or contact support.",
    checkoutFailedTitle: "Checkout failed",
    applySameTitle: "Apply Orax Plus to this server?",
    applyDifferentTitle:
      "Are you sure you want to apply Orax Plus to this server?",
    applySubtitle:
      "Thank you for supporting Orax! Orax Plus is now active on {server}.",
    applySubtitleExtra:
      "Thank you so much for your generous extra support! Orax Plus is now active on {server}.",
    applySubtitleTransfer: " Pick a different server below if you'd rather use it there.",
    applyTransferLabel: "Transfer to a different server",
    applyCurrent: "(current)",
    applying: "Applying…",
    applyContinue: "Continue",
    applyToServer: "Apply to this server",
    thanksTitle: "Thank you for supporting Orax!",
    thanksDesc:
      "Orax Plus is now active — thank you for helping an indie developer keep Orax alive and growing.",
    thanksExtraTitle: "A huge thank you for your generous support!",
    thanksExtraDesc:
      "Orax Plus is now active. Giving above the minimum makes a real difference for server costs and future updates!",
  },

  groups: {
    ownedTitle: "Owned groups",
    emptyTitle: "This server does not own any group.",
    emptyDescPrefix: "You can either create one or explore groups ",
    emptyDescLink: "here",
    emptyDescSuffix: ".",
    inviteLink: "Invite link:",
    noInviteLink: "No invitation link found",
    copied: "Copied!",
    regenerateInvite: "Regenerate invite link",
    linkedChannels: "Linked channels",
    searchChannelsPlaceholder: "Search a channel or server…",
    clearSearch: "Clear search",
    noChannelsMatch: "No linked channels match your search.",
    channelSettingsAria: "Channel settings",
    unlinkChannel: "Unlink",
    unlinkChannelTitle: "Unlink channel",
    unlinkChannelDesc: "Remove #{channel} ({server}) from this group?",
    noChannelsTitle: "No channels linked to this group",
    noChannelsDesc:
      "Use or share the invite link to start adding more channels",
    suggestFeature: "Suggest a feature",
    docs: "Docs",
    botMissingTooltip:
      "The bot is no longer present on this server or this channel no longer exists",
    limitReachedDesc:
      "This server has reached its current group limit. Activate Orax Plus from the dashboard to create more groups.",
  },

  settings: {
    serverTitle: "Server settings",
    language: "Language",
    public: "Public",
    publicInfo: "Your server is public:",
    publicInfoDesc:
      "this means that members of your interserver group(s) will be able to join {server} using the /channel-infos command",
    publicLink: "Public link",
    publicLinkHint: "discord.gg/",
    publicName: "Public name",
    saveFailedTitle: "Settings Save Failed",
    saveFailedDesc: "Unable to save your settings. Please try again.",
    invalidLink: "Invalid link",
  },

  userSettings: {
    title: "Account settings",
    subtitle: "Manage your Orax Plus purchases and get help.",
    back: "Back to dashboard",
    purchaseHistory: "Purchase history",
    manageSubscription: "Manage subscription",
    portalFailed: "Unable to open the Stripe portal. Please try again.",
    empty: "You have no Orax Plus purchases yet.",
    loadFailed: "Unable to load your purchase history. Please try again.",
    unknownServer: "Unknown server",
    planMonthly: "Monthly",
    planLifetime: "Lifetime",
    statusActive: "Active",
    statusInactive: "Inactive",
    purchasedAt: "Purchase date",
    expiresAt: "Expires",
    neverExpires: "Never",
    guildId: "Server ID",
    previousGuildId: "Previous server ID",
    platform: "Platform",
    stripeCustomer: "Stripe customer",
    checkoutSession: "Checkout session",
    invoice: "Invoice",
    paymentIntent: "Payment",
    reference: "Reference",
    notAvailable: "—",
    view: "View",
    supportTitle: "Support",
    supportDesc: "Need help with a purchase? Email us at",
    selfHostedTitle: "Self-hosted Fluxer instance",
    selfHostedDesc: "Connect Orax to your own self-hosted Fluxer instance.",
    selfHostedOriginLabel: "Instance URL",
    selfHostedOriginPlaceholder: "https://fluxer.yourdomain.com",
    selfHostedTokenLabel: "Bot token",
    selfHostedTokenPlaceholder: "Paste the bot token created on your instance",
    selfHostedTokenKeepPlaceholder: "Leave empty to keep the current token",
    selfHostedConnect: "Save & Connect",
    selfHostedSaving: "Connecting…",
    selfHostedDelete: "Disconnect instance",
    selfHostedDeleting: "Disconnecting…",
    selfHostedStatusRunning: "Connected ({bot})",
    selfHostedStatusPaused: "Paused (Orax Plus expired)",
    selfHostedStatusError: "Connection error",
    selfHostedPlusRequired: "An active Orax Plus plan on your account is required to connect a self-hosted instance.",
    selfHostedSavedTitle: "Instance connected",
    selfHostedSavedDesc: "Your self-hosted Fluxer instance is now connected.",
    selfHostedDeletedTitle: "Instance disconnected",
    selfHostedDeletedDesc: "Your self-hosted Fluxer instance has been removed.",
    selfHostedErrorTitle: "Instance error",
    unassignedCardTitle: "Apply Orax Plus to a server",
    unassignedCardDesc:
      "Your Orax Plus plan is already active for your entire self-hosted Fluxer instance. Whenever you want, you can also apply it to a specific Fluxer server below.",
    unassignedSelectPlaceholder: "Select a server",
    unassignedApplyButton: "Apply to server",
    unassignedApplying: "Applying…",
    unassignedAppliedTitle: "Server linked",
    unassignedAppliedDesc: "Your Orax Plus plan is now also applied to the selected server.",
  },

  groupSettings: {
    tabsAriaLabel: "Group settings sections",
    tabOverview: "Overview",
    tabGeneral: "General",
    tabModeration: "Moderation",
    tabFilters: "Filters",
    tabExplore: "Explore",
    tabAdvanced: "Advanced",
    appearanceFormat: "Appearance & Format",
    behaviorFeatures: "Behavior & Features",
    rulesAndBlacklist: "Rules & Blacklist",
    mutedUsersDesc: "View and unmute users currently muted in this group.",
    settingsTitle: "Settings",
    basicConfig: "Basic Configuration",
    repliesStyle: "Replies style",
    repliesModern: "Modern (default)",
    repliesEmbed: "Embed",
    repliesQuote: "Quote (Discord's legacy)",
    repliesQuoteNoButton: "Quote without jump button",
    repliesEmbedNoButton: "Embed without jump button",
    emojiFallback: "Inaccessible emojis",
    emojiFallbackSearch:
      "Replace with a same-name emoji, else show the image (default)",
    emojiFallbackImage: "Always show the emoji image",
    allowEveryone: "Allow @everyone and @here",
    allowEveryoneDesc:
      "Allow people to ping @everyone and @here in the interserver.",
    syncMentions: "Sync role mentions across servers",
    syncMentionsDesc:
      "Allow @Role pings to notify matching roles across linked servers (names must exactly match).",
    syncReactions: "Sync reactions",
    syncReactionsDesc:
      "Copy new reactions to the same message in linked channels.",
    acceptCalls: "Accept incoming /call requests",
    acceptCallsDesc:
      "Allow random /call requests from other servers to temporarily join this group.",
    autoEvents: "Automatic mini-game events",
    autoEventsDesc:
      "Automatically start multiplayer mini-games (such as Hangman) during active conversations.",
    autoEventsFrequency: "Automatic events frequency",
    autoEventsFrequencyDesc:
      "Control how often automatic mini-game events can trigger.",
    autoEventsFrequencyLow: "Low (every 200 messages · 1h cooldown)",
    autoEventsFrequencyMedium: "Medium (every 80 messages · 25m cooldown)",
    autoEventsFrequencyHigh: "High (every 35 messages · 10m cooldown)",
    learnMore: "Learn more",
    translation: "Translation",
    translationDesc:
      "Automatically translate synced messages. Target language can be selected in every channel's settings.",
    imageModeration: "Image moderation",
    imageModerationDesc:
      "Automatically scan images before relaying them to block sensitive or inappropriate content.",
    moderationSecurity: "Moderation & Security",
    moderators: "Moderators",
    moderatorsDesc:
      "By default Orax considers all members with the 'Manage Messages' permission as moderators. You can override this by adding specific users from any server of the group below.",
    addModerator: "Add a moderator",
    moderatorSearchPlaceholder: "Search a user by username…",
    moderatorsEmpty: "No moderators have been added yet.",
    moderatorsLoading: "Loading moderators…",
    moderatorAddedTitle: "Moderator added",
    moderatorAddedDesc: "The user can now run moderator commands.",
    moderatorAddFailedTitle: "Failed to add moderator",
    moderatorAddFailedDesc: "Unable to add this user as a moderator. Please try again.",
    moderatorAddAlreadyTitle: "Already a moderator",
    moderatorAddAlreadyDesc: "This user is already a moderator of the group.",
    moderatorRemovedTitle: "Moderator removed",
    moderatorRemovedDesc: "The user no longer has moderator permissions in this group.",
    moderatorRemoveFailedTitle: "Failed to remove moderator",
    moderatorRemoveFailedDesc: "Unable to remove this moderator. Please try again.",
    moderatorsLoadFailedTitle: "Failed to load moderators",
    moderatorsLoadFailedDesc: "Unable to fetch the moderator list. Please try again.",
    usersLoadFailedTitle: "Failed to load users",
    usersLoadFailedDesc: "Unable to fetch the user list for this group. Please try again.",
    usersEmpty: "No users match your search.",
    usersLoading: "Searching users…",
    blacklist: "Blacklist",
    blacklistDesc:
      "Prevent messages containing certain words from being sent in the interserver. Comma separated. Use * as a wildcard (e.g. *word, word*, *word*).",
    blacklistPlaceholder:
      "Enter words separated by commas (e.g. word, word*, *word*)…",
    interservRules: "Interserv rules",
    interservRulesDesc: 'These rules are displayed to users with the "/rules" command.',
    interservRulesPlaceholder: "Write the interserv rules here…",

    advancedTitle: "Advanced Settings",
    privacySync: "Privacy & Synchronization",
    userWarningMessage: "User warning message",
    customWarningMsg: "Custom warning message",
    customWarningMsgDesc:
      "Override the default user warning text shown in synced channels.",
    customWarningMsgPlaceholder:
      "e.g., Messages here may be shared across servers.",
    disableDeleteSync: "Disable message deletion sync",
    messageFiltering: "Message Filtering",
    groupManagement: "Group Management",
    renameGroup: "Rename the group",
    newGroupNamePlaceholder: "New group name",
    deleteGroup: "Delete the group",
    deleteGroupDesc:
      "This action is irreversible. All channels linked to your group will be unlinked.",
    viewMutedUsers: "View muted users",
    mutedUsersTitle: "Muted users",

    customUsernamesPattern: "Custom usernames pattern:",
    customUsernamesDesc:
      "You can use {username}, {nickname}, {serverName} and {role} to customize the usernames dynamically.",
    customUsernamesPlaceholder: "{username} [{serverName}]",
    customPictureLabel: "Custom user picture url:",
    customPictureDesc:
      "You can use {userAvatarUrl} to customize the profile pictures dynamically.",
    customPicturePlaceholder: "https://example.com/users/{userAvatarUrl}",

    logMessagesLabel: "Log interserv messages in the following channel:",
    noLog: "No log (disabled)",

    exploreListingTitle: "Explore listing",
    exploreBannerTitle: "Banner image",
    explorePublishedLabel: "Published (visible on Explore)",
    explorePublishedDescPrefix: "Make your group discoverable on the ",
    explorePublishedDescLink: "public Explore page",
    explorePublishedDescSuffix:
      " so other communities can find it and request to join.",
    exploreStatusPublished: "Published",
    exploreStatusUnpublished: "Not published",
    exploreViewListing: "View on Explore",
    exploreDescriptionLabel: "Description",
    exploreDescriptionPlaceholder: "Description of what your group is about.",
    exploreBannerLabel: "Banner image (PNG, JPG, WEBP, GIF — max 5 MB)",
    exploreBannerSelected: "Selected: {name}",
    exploreBannerDropzone: "Click or drag & drop an image to upload",
    exploreBannerHint: "Recommended ratio 16:9 — PNG, JPG, WEBP or GIF up to 5 MB",
    exploreBannerRemove: "Remove image",
    exploreBannerUnsupported:
      "Unsupported format. Please upload a PNG, JPG, WEBP, or GIF.",
    exploreBannerTooLarge: "Image is too large. Maximum size is 5 MB.",
    exploreBannerReadError: "Failed to read image file. Please try again.",
    exploreProposalsChannelLabel: "Proposals channel",
    exploreSelectChannel: "Select a channel",
    exploreProposalsChannelHint:
      "This is the {platform} channel where servers willing to join your group will send their proposals.",
    exploreSaveError: "Failed to save Explore settings. Please try again.",
  },

  filters: {
    title: "Message Filters",
    loading: "Loading filter rules…",
    desc: "Configure rules to filter which messages are forwarded in the interserver. Messages must match at least one include rule (if any) and no exclude rules.",
    noRules: "No filter rules configured. All messages will be forwarded.",
    keyword: "Keyword",
    media: "Media",
    author: "Author",
    include: "Include",
    exclude: "Exclude",
    enterKeywords: "Enter keywords (comma separated)",
    selectAuthorType: "Select author type",
    selectMediaType: "Select media type",
    images: "Images",
    videos: "Videos",
    attachments: "Files/Attachments",
    links: "Links",
    embeds: "Embeds",
    addRule: "+ Add Filter Rule",
    howItWorks: "How it works:",
    includeDesc:
      "Only messages matching these rules will be forwarded (if no include rules, all messages pass)",
    excludeDesc: "Messages matching these rules will never be forwarded",
    keywordsDesc:
      "Comma-separated words to match in message content. Supports * wildcards (e.g. *word, word*, *word*).",
    mediaDesc: "Filter based on message attachments and content type",
    authorDesc:
      "Filter based on the message author type (human, webhook, or bot)",
  },

  activityGraph: {
    title: "Activity graph (30 days)",
    messagesCount: "{count} messages sent in the last 30 days.",
    seriesName: "Messages sent in the interserv",
  },

  channelSettings: {
    backButton: "Channel settings",
    selectOption: "Select an option",
    channelConfig: "Channel configuration",
    messageDirection: "Message direction",
    messageDirectionDesc:
      "Incoming only: receive messages from the interserver, but do not send messages from this channel to others. Outgoing only: send messages from this channel to the interserver, but do not receive messages here.",
    directionAll: "All messages (default)",
    directionIncoming: "Incoming only",
    directionOutgoing: "Outgoing only",
    translationLanguage: "Translation language",
    translationLanguageDesc:
      "Auto translate is enabled, so all messages sent to this channel will be translated to the selected language. Need another language? Don't hesitate to contact support and we'll add it for you.",
    overrideGroup: "Override group settings",
  },

  createGroup: {
    title: "Create a new group",
    quotaWithPlus: "{owned}/{limit} owned groups with Orax Plus",
    quotaFree: "{owned}/{limit} owned groups on the free plan",
    limitWarning:
      "This server has reached its current group limit. Activate Orax Plus from the dashboard to create more groups.",
    groupNamePlaceholder: "Group name",
    firstChannel: "Choose a first channel to connect to “{name}”.",
    skip: "Maybe later",
    retry: "Try again",
    channelLoadFailedTitle: "Channel Loading Failed",
    channelLoadFailedDesc: "Unable to load server channels. Please try again.",
    validationTitle: "Validation Error",
    enterGroupName: "Please enter a group name",
    selectChannel: "Please select a channel",
    manageWebhooksError:
      'You must give the "Manage Webhooks" permission to the bot',
    groupLimitError:
      "This server has reached its group limit ({owned}/{limit}).",
    unknownError: "Unknown error; Error code: {code}",
    customErrorSuffix: "; Custom error: {error}",
    creationFailedTitle: "Group Creation Failed",
    creationFailedDesc: "Unable to create group. Please try again.",
    successTitle: "Success",
    successDesc: "Group created successfully!",
  },

  mutedUsers: {
    desc: "Manage the users muted in this group. Use the trash icon to unmute them.",
    loading: "Loading muted users…",
    empty: "No users are currently muted.",
    unmutedTitle: "User unmuted",
    unmutedDesc: "The user has been removed from the mute list.",
    unmuteFailedTitle: "Failed to unmute user",
    unmuteFailedDesc:
      "Unable to remove that user from the mute list. Please try again.",
    loadFailedTitle: "Failed to load muted users",
    loadFailedDesc: "Unable to fetch the muted user list. Please try again.",
  },

  serviceLimits: {
    title: "Service limits",
    desc: "Free servers can own up to 2 groups and link up to 5 channels per group. Orax Plus raises this server to 100 groups and 50 channels per group, and unlocks auto-translate, faster message sync, and the '/resync' command.",
    ownedGroupsProgress: "{owned}/{limit} owned groups",
    channelsProgress: "{name} : {count}/{limit} connected channels",
  },

  notifications: {
    loginFailedTitle: "Login Failed",
    loginFailedDesc: "Invalid authentication response. Redirecting…",
    loginFailedRetry: "Unable to complete authentication. Please try again.",
    loginFailedPlatformDesc:
      "We could not determine which platform you tried to log in with.",
    dataLoadFailedTitle: "Data Loading Failed",
    dataLoadFailedGuilds:
      "Unable to load your {platform} guilds. Please try refreshing the page.",
    dataLoadFailedProfile:
      "Unable to load your {platform} profile. Please try refreshing the page.",
    serverDataErrorTitle: "Server Data Error",
    serverDataErrorDesc:
      "Unable to load server configuration. Some features may not work properly.",
    checkoutCancelledTitle: "Checkout cancelled",
    checkoutCancelledDesc: "Orax Plus was not activated.",
  },

  vote: {
    topgg: "Vote on Top.gg",
    fluxerlist: "Vote or bump on FluxerList",
  },

  time: {
    lessThanMinute: "less than a minute",
    oneDay: "{count} day",
    multipleDays: "{count} days",
    oneHour: "{count} hour",
    multipleHours: "{count} hours",
    oneMinute: "{count} minute",
    multipleMinutes: "{count} minutes",
  },

  siteHeader: {
    brand: "Orax bot",
    pricing: "Pricing",
    free: "Free",
    login: "Login",
    kofiAlt: "Buy Me a Coffee at ko-fi.com",
  },

  siteFooter: {
    tagline: "Sync your channels across Discord and Fluxer servers.",
    language: "Language",
    product: "Product",
    resources: "Resources",
    community: "Community",
    pricing: "Pricing",
    dashboard: "Dashboard",
    addToDiscord: "Add to Discord",
    addToFluxer: "Add to Fluxer",
    docs: "Docs",
    explore: "Explore groups",
    leaderboard: "Group Battle leaderboard",
    autoTranslateGuide: "Auto-translation guide",
    supportServer: "Support server",
    github: "GitHub",
    tip: "Support on Ko-fi",
    tos: "Terms of Service",
    privacy: "Privacy Policy",
  },

  home: {
    metaTitle: "Link Discord Servers and Sync Channels with Fluxer | Orax",
    metaDescription:
      "Connect Discord servers or bridge Discord and Fluxer with Orax. Sync messages, replies and reactions so members can chat from their own server.",
    metaKeywords:
      "Discord bot, channel sync, cross-server chat, Discord integration, Orax, Interserv, server bridge",
    ogImageAlt: "Orax logo",
    brand: "Orax",
    heroTitle: "Sync your channels across multiple Discord servers",
    heroTitlePrefix: "Sync your channels across multiple",
    heroTitlePlatformPrefix: "",
    heroTitleSuffix: "servers",
    platformDiscord: "Discord",
    platformFluxer: "Fluxer",
    platformTelegram: "Telegram",
    heroDescription:
      "Connect your communities together so they can chat, share events, and collaborate — without leaving their own server",
    cta: "Add to Discord",
    scrollToFeatures: "Scroll to features",
    feature1Title: "Connect multiple channels together",
    feature1Description:
      "Orax allows you to sync channels between multiple different servers, allowing great discussions of people from other servers, events, etc... without forcing everyone to join a specific server to discuss with each other.",
    feature2Title: "Like a real chat",
    feature2Description:
      "Everything works as in a normal channel, you can send, modify, delete messages, and all this will be replicated on other Discord servers.",
    waveAlt: "Decorative wave divider",
    syncChannelsAlt:
      "Orax synced channels shown side by side across two Discord servers",
    slashCommandAlt: "Slash command example",
    dashboard: "Dashboard",
    resourcesTitle: "Resources and links",
    cardDocsTitle: "Docs →",
    cardDocsDescription:
      "Learn how to use the bot with our documentation",
    cardTipTitle: "Tip →",
    cardTipDescription:
      "Support my hard work with my recently launched Ko-fi ✨",
    cardSupportTitle: "Support server →",
    cardSupportDescription:
      "Any questions? A problem? A suggestion? Contact us",
    cardExploreTitle: "Explore →",
    cardExploreDescription: "Discover public groups",
    switchLanguage: "Language",
  },

  pricing: {
    metaTitle: "Pricing — Orax",
    metaDescription:
      "Orax is free to use. Unlock Orax Plus for higher limits by voting on Top.gg, subscribing monthly, or buying a lifetime plan.",
    metaKeywords:
      "Orax pricing, Orax Plus, Discord bot premium, free Discord bot, Top.gg vote",
    ogImageAlt: "Orax logo",
    pageTitle: "Pricing",
    pageSubtitle:
      "Orax is free to use for everyone. Unlock Orax Plus to raise your server's limits — vote for free on Top.gg, subscribe monthly, or buy a lifetime plan.",
    tierFreeName: "Free",
    tierFreeDescription:
      "Everything you need to get started connecting your communities.",
    tierFreeFeature1: "Up to 2 interserver groups per server",
    tierFreeFeature2: "Up to 5 synced channels per group",
    tierFreeFeature3: "Community support",
    tierFreeCta: "Add to Discord",
    tierPlusBadge: "Most popular",
    tierPlusName: "Orax Plus",
    tierPlusDescription: "For power users and large communities that need more.",
    tierPlusFeature1: "Up to 100 interserver groups per server",
    tierPlusFeature2: "Up to 50 synced channels per group",
    tierPlusFeature3: "Auto-translate feature",
    tierPlusFeature4: "/resync command",
    tierPlusFeature5: "Faster message sync",
    tierPlusFeature6: "Priority email support",
    tierPlusFeature7: "Automatic image moderation",
    tierPlusCta: "Get Orax Plus",
    freeVoteNotePrefix: "or get it",
    freeVoteNoteStrong: "free",
    freeVoteNoteSuffix: "by voting on Top.gg",
    fromPrice: "from {price}",
    perMonth: "/ mo",
    waysSectionTitle: "Three ways to get Orax Plus",
    waysVoteTitle: "Vote to unlock",
    waysVotePrice: "Free",
    waysVoteDescription:
      "Vote once a week for Orax on Top.gg or Fluxerlist. Activation is automatic and lasts until your vote expires.",
    waysMonthlyTitle: "Monthly subscription",
    waysMonthlyPrice: "{price} / month",
    waysMonthlyDescription:
      "A recurring monthly subscription billed securely through Stripe. Cancel anytime.",
    waysLifetimeTitle: "Lifetime",
    waysLifetimePrice: "{price} once",
    waysLifetimeDescription:
      "Pay once and keep Orax Plus forever for this server. No recurring charges.",
    waysNote:
      "Orax Plus is activated per Discord server. Open the dashboard, select your server, and choose how you'd like to unlock it.",
    faqTitle: "Frequently asked questions",
    faq1Question: "Is Orax really free?",
    faq1Answer:
      "Yes. The free plan lets you create interserver groups and sync channels at no cost. Orax Plus is completely optional.",
    faq2Question: "How does voting work?",
    faq2Answer:
      "Discord servers vote for Orax on Top.gg and Fluxer servers vote on Fluxerlist. Orax Plus activates automatically and stays active until the vote expires — just vote again to extend it.",
    faq3Question: "Can I cancel my monthly subscription?",
    faq3Answer:
      "Absolutely. You can cancel whenever you like and you will keep access until the end of your billing period.",
    faq4Question: "Can I get a refund?",
    faq4Answer:
      "Yes. If you're not satisfied, you can request a full refund within 15 days of your purchase by contacting support.",
    faq4SupportLink: "support@oraxbot.com",
    faq5Question: "Is Orax Plus per server or per account?",
    faq5Answer:
      "Orax Plus is activated per Discord server. Each server you want to upgrade needs its own Orax Plus plan. Need to move it elsewhere? You can transfer your Orax Plus to another server anytime — just contact support.",
    faq5SupportLink: "contact support",
    faqMore: "More",
    ariaLabelPricing: "Pricing",
    ariaLabelFreeTier: "Free tier",
    ariaLabelPlusTier: "Orax Plus tier",
    ariaLabelWays: "Ways to get Orax Plus",
    ariaLabelFaq: "Frequently asked questions",
  },

  explore: {
    metaTitle: "Explore public groups — Orax",
    metaDescription:
      "Discover public interserver groups created by the Orax community and join the ones that match your interests.",
    metaKeywords:
      "Orax groups, public Discord groups, interserver groups, explore groups",
    ogImageAlt: "Orax logo",
    pageTitle: "Explore public groups",
    pageSubtitle:
      "Discover interserver groups created by the community and join the ones that match your interests.",
    publishGroup: "Publish your group",
    connecting: "Connecting{platform}…",
    servers: "{count} servers",
    messagesThisMonth: "{count} messages this month",
    members: "{count} members",
    unknownServer: "Unknown server",
    noPublicGroups: "No public groups found yet.",
    loadingMore: "Loading more groups…",
    reachedEnd: "You’ve reached the end.",
    loadGroupsError: "An error occurred while loading groups. Please try again.",
    groupLinkCopied: "Group link copied to clipboard.",
    failedToCopyLink: "Failed to copy link. Please try again.",
    voteRecorded: "Your vote has been recorded successfully.",
    failedToSubmitVote: "Failed to submit vote",
    failedToSubmitYourVote: "Failed to submit your vote. Please try again.",
    voteAuthenticationFailed: "Authentication failed. Please try voting again.",
    failedToAuthenticate: "Failed to authenticate",
    authenticationFailed: "Authentication failed. Please try again.",
    serversTitle: "Servers",
    loadingServers: "Loading servers…",
    failedToLoadServers: "Failed to load public servers for this group.",
    noServersListed: "No servers are listed in this group yet.",
    join: "Join",
    noInvite: "No invite",
    close: "Close",
    vote: "Vote ({count})",
    voting: "Voting…",
    voteIn: "Vote in {time} ({count})",
    share: "Share",
    edit: "Edit",
    joinGroup: "Join group",
    selectServer: "Select a server",
    publishServerDescription:
      "Choose the {platform} server that owns the group you want to publish.",
    joinServerDescription:
      "Choose the {platform} server that will join this group.",
    noServersFound:
      "No servers found. Make sure you are logged in with the correct {platform} account.",
    back: "Back",
    selectGroup: "Select a group to publish",
    selectGroupDescription:
      "Choose one of your groups on this server to configure on the explore page.",
    noOwnedGroups: "This server does not own any group yet.",
    selectChannel: "Select a channel",
    selectChannelDescription: "Choose the channel you want to connect to this group.",
    noChannelsFound: "No available channels found for this server.",
    searchGroups: "Search groups…",
    searchChannels: "Search channels…",
    loadingGroups: "Loading groups…",
    loadingChannels: "Loading channels…",
    noSearchResults: "Nothing matches your search.",
    clearSearch: "Clear search",
    writeProposal: "Write your proposal",
    proposalDescription:
      "Explain why this server wants to join this interserver group.",
    proposalPlaceholder: "Introduce your server and describe your goals.",
    sendProposal: "Send proposal",
    sendingProposal: "Sending proposal…",
    proposalSent: "Your proposal has been sent successfully.",
    failedToSendProposal: "Failed to send proposal",
    failedToSendYourProposal:
      "Failed to send your proposal. Please check your choices and try again.",
    selectServerChannelFirst: "Please select a server and a channel first.",
    closePublishMenu: "Close publish menu",
    closeJoinMenu: "Close join menu",
  },

  leaderboard: {
    metaTitle: "Group Battle leaderboard — Orax",
    metaDescription:
      "Every month, interserver groups compete to be the most active community on Orax. See the live leaderboard.",
    metaKeywords:
      "Orax leaderboard, group battle, most active Discord groups, interserver ranking",
    ogImageAlt: "Orax logo",
    pageTitle: "Group Battle",
    pageSubtitle:
      "Every month, interserver groups compete to be the most active community on Orax.",
    endsIn: "season ends in",
    seasonEnded: "season ended",
    countdown: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      aria: "Time left in the season",
    },
    loading: "Loading leaderboard…",
    loadError: "An error occurred while loading the leaderboard. Please try again.",
    empty: "No group has scored yet this season. Be the first!",
    points: "{points} pts",
    authors: "{count} authors",
    bonus: "+{bonus} bonus",
    boostTooltip: "Vote boost active: +{bonus} points",
    moreServers: "{count} more server(s)",
    movedUp: "Moved up",
    movedDown: "Moved down",
    howToTitle: "How it works",
    howToChat: "Every message of at least 4 words earns points for your group (max 4 messages per person per minute, so spam doesn't help).",
    howToDiversity: "The more different people take part, the bigger your group's bonus.",
    howToVote: "Each vote for Orax (Top.gg, Botillon) boosts your group by +10% for 12h. Votes stack!",
    howToSeason: "Scores reset on the 1st of every month (UTC).",
    useCommand: "Use /battle in a linked channel to see your group's rank and boost it.",
    learnMore: "Learn more",
  },

  join: {
    metaTitleNamed: "Join {name} on {site}",
    metaTitleGeneric: "Join an interserver group on {site}",
    metaServerConnected: "{count} server connected",
    metaServersConnected: "{count} servers connected",
    metaMessagesSynced: "{count} messages synced",
    metaDescriptionNamed:
      "You have been invited to join the {name} interserver group. Connect a channel to start chatting.",
    metaDescriptionNamedStats:
      "You have been invited to join the {name} interserver group — {stats}. Connect a channel to start chatting.",
    metaDescriptionGeneric:
      "Connect a channel to chat across servers on Discord, Fluxer and Telegram.",
    metaAcceptInvite: "Accept Invite",
    imageAltNamed: "{name} on {site}",
    helpButton: "What is an interserver group?",
    invitedTitle:
      "You have been invited to join the {name} interserver group.",
    loginWith: "Log in with {platform}",
    changeServer: "Change server",
    selectChannelTitle: "Select a channel",
    channelDescriptionOnServerGroup:
      "Pick the channel on {server} that will join the {group} group.",
    channelDescriptionOnServerThis:
      "Pick the channel on {server} that will join this group.",
    channelDescriptionGroup:
      "Pick the channel that will join the {group} group.",
    channelDescriptionThis: "Pick the channel that will join this group.",
    loadingChannels: "Loading channels…",
    searchChannels: "Search channels…",
    noChannelAvailable: "No channel available on this server.",
    noChannelMatches: "No channel matches your search.",
    createChannel: "Create a channel",
    createChannelFailed: "Could not create the channel. Please try again.",
    addBotButton: "You must add Orax to your server to continue",
    expiredTitle: "The invitation link has expired",
    selectServerSubtitle: "Select a server to join the group.",
    loadingServers: "Loading your servers…",
    searchServers: "Search servers…",
    noServerAvailable:
      "No server where you have administrator permissions was found.",
    noServerMatches: "No server matches your search.",
    clearSearch: "Clear search",
    botInstalledBadge: "Orax added",
    channelLimitTitle: "Channel limit reached",
    channelLimitDescription:
      "This group already has {current}/{limit} linked channels. Choose an option below to continue.",
    voteDescription:
      "Vote for Orax to join this group right away, even past the limit.",
    plusTitleOwner: "Orax Plus subscription",
    plusTitleSponsor: "Sponsor this group",
    plusDescriptionOwner:
      "Subscribe to Orax Plus ({price}/mo) to raise the limit to {maxLimit} channels per group.",
    plusDescriptionSponsor:
      "Get Orax Plus for the server that owns this group ({monthly}/mo, or {lifetime} once). The limit goes up to {maxLimit} channels and you can join right after.",
    checkoutMonthlyOwner: "Subscribe {price}/mo",
    checkoutLifetimeOwner: "Lifetime {price}",
    checkoutMonthlySponsor: "Sponsor {price}/mo",
    checkoutLifetimeSponsor: "Sponsor lifetime {price}",
    thankYouTitle: "Thank you!",
    thankYouDescription:
      "Orax Plus is being activated on the server that owns this group. Select your channel again in a few seconds to join.",
    checkoutCancelledTitle: "Checkout cancelled",
    checkoutCancelledDescription:
      "No payment was made. You can try again whenever you like.",
    errorTitle: "Error",
    errorGeneric: "An error occurred",
    successTitle: "Success",
    successDescription: "You have successfully joined the group!",
  },

  login: {
    metaTitle: "Orax Dashboard — Choose your platform",
    metaDescription:
      "Sign in to the Orax dashboard with Discord or Fluxer to manage your interserver groups.",
    metaKeywords:
      "Orax login, Discord login, Fluxer login, dashboard sign in",
    ogImageAlt: "Orax logo",
    pageTitle: "Welcome to Orax",
    pageSubtitle: "Choose a platform to access your dashboard",
    subtitleContinue: "Choose a platform to continue",
    subtitleExplore: "Choose a platform to continue on Explore",
    subtitlePublish: "Choose the platform that owns the group you want to publish",
    subtitleJoin: "Choose the platform of the server you want to connect to this group",
    subtitleVote: "Choose a platform to cast your vote for this group",
    newHere: "New here?",
    learnMore: "Learn more about Orax",
    loginWith: "Login with {platform}",
    loading: "Loading…",
    exchanging: "Completing sign-in…",
  },
};

export default en;
