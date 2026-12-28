import type { Translation } from "../types";

const fr: Translation = {
  common: {
    cancel: "Annuler",
    continue: "Continuer",
    close: "Fermer",
    okay: "D'accord",
    loading: "Chargement…",
    save: "Enregistrer",
    create: "Créer",
    delete: "Supprimer",
    rename: "Renommer",
    remove: "Retirer",
    add: "Ajouter",
    confirm: "Confirmer",
    human: "Humain",
    bot: "Bot",
    webhook: "Webhook",
  },

  nav: {
    support: "Assistance",
    tip: "Pourboire",
    createGroup: "Créer un groupe interserveur",
    exploreGroups: "Explorer les groupes",
    inviteBot: "Inviter le bot",
    switchPlatform: "Changer de plateforme",
    logout: "Se déconnecter",
    user: "Utilisateur",
    dashboard: "Tableau de bord",
    settings: "Paramètres",
  },

  oraxPlus: {
    badgeActive: "Orax Plus",
    badgeSupporter: "Soutien Orax",
    badgeFree: "Plan gratuit",
    title: "Orax Plus",
    supportTitle: "Soutenir Orax & débloquer Orax Plus",
    supporterTitle: "Merci de soutenir Orax !",
    activeDesc:
      "Ce serveur dispose des limites étendues d'Orax Plus, de la traduction automatique, de la modération d'images, de la commande /resync et d'une synchronisation plus rapide des messages.",
    supporterActiveDesc:
      "Ton soutien permet à Orax de rester indépendant et actif. Ce serveur dispose des limites étendues, de la traduction automatique, de la modération d'images, de /resync et d'une synchronisation plus rapide des messages.",
    freeDescSupport:
      "Je développe Orax en indépendant depuis plus de 5 ans, sans pub ni revente de données. Quel que soit le montant, tu débloques tous les avantages Orax Plus.",
    bannerFreeSubtitle:
      "Développé par un dev indépendant depuis plus de 5 ans · Débloque 100 groupes, 50 salons, la traduction auto, la modération d'images & /resync.",
    bannerCtaLabel: "Soutenir Orax",
    bannerCtaLifetimeLabel: "Passer à vie",
    bannerFromPrice: "dès {price}",
    bannerCtaFromMonthly: "Soutenir Orax — dès {price}/mois",
    bannerCtaFromLifetime: "Passer à vie — dès {price}",
    compareFree: "Gratuit",
    comparePlus: "Orax Plus",
    compareGroups: "Groupes par serveur",
    compareChannels: "Salons par groupe",
    compareTranslateResync: "Traduction auto & /resync",
    compareImageModeration: "Modération d'images",
    comparePriority: "Synchronisation plus rapide",
    freeDescVote:
      "Votez gratuitement sur {provider}, abonnez-vous mensuellement ou achetez à vie pour débloquer des limites plus élevées, la traduction automatique, la modération d'images, /resync et une synchronisation plus rapide des messages.",
    freeDescNoVote:
      "Abonnez-vous mensuellement ou achetez à vie pour débloquer des limites plus élevées, la traduction automatique, la modération d'images, /resync et une synchronisation plus rapide des messages.",
    learnMore: "En savoir plus",
    voteExpiresIn:
      "Expire dans {time}, votez à nouveau pour prolonger votre plan.",
    battleRewardExpiresIn:
      "🏆 Gagné à la Battle de groupes, expire dans {time}.",
    ownedGroups: "groupes possédés",
    channelsPerGroup: "canaux par groupe",
    chooseContribution: "Choisis ta contribution",
    minPerMonth: "dès {price}/mois",
    minOnce: "dès {price} une fois",
    billingCycle: "Fréquence de paiement",
    planMonthlyTab: "Mensuel",
    planLifetimeTab: "À vie",
    upgradeToLifetime: "Passer à vie",
    minTag: "min",
    customAmountButton: "Autre",
    customAmountAction: "Choisir un autre montant",
    customAmountLabel: "Montant personnalisé",
    perMonthShort: "/mois",
    onceLabel: "une fois",
    customAmountInvalid: "Saisis un montant valide (ex. 5 ou 5,50).",
    customAmountTooLow: "La contribution minimale est de {min}.",
    customAmountTooHigh: "La contribution maximale est de {max}.",
    impactMonthlyMin:
      "Couvre les frais de serveur et la traduction de ton serveur.",
    impactMonthlyBoost:
      "Aide aussi à garder Orax gratuit pour les petites communautés.",
    impactMonthlySuper:
      "Finance directement les prochaines fonctionnalités et l'indépendance d'Orax. Merci !",
    impactLifetimeMin:
      "Débloque Orax Plus à vie et soutient le projet sur le long terme.",
    impactLifetimeBoost:
      "Un vrai coup de pouce pour l'hébergement et l'indépendance d'Orax.",
    impactLifetimeSuper:
      "Un soutien énorme qui finance directement l'avenir d'Orax. Un grand merci !",
    supportMonthlyCta: "Soutenir Orax — {price}/mois",
    supportLifetimeCta: "Soutenir Orax à vie — {price}",
    freeVoteHint: "Pas de budget ? Aucun souci :",
    subscribe: "S'abonner {price}/mois",
    lifetime: "À vie {price}",
    footnotePrefix:
      "Garantie de remboursement de 15 jours. Une question ou besoin de transférer Orax Plus vers un autre serveur ? ",
    footnoteLink: "Écris-moi directement",
    footnoteSuffix: " — je lis et réponds à chaque message.",
    only: "Orax Plus uniquement",
    requiredTitle: "Orax Plus requis",
    requiredDesc:
      "La traduction automatique est une fonctionnalité Orax Plus. {vote} ou abonnez-vous à Orax Plus pour activer la traduction automatique de ce groupe.",
    requiredDescNoVote:
      " Abonnez-vous à Orax Plus pour activer la traduction automatique de ce groupe.",
    imageModerationRequiredDesc:
      "La modération d'images est une fonctionnalité Orax Plus. {vote} ou abonnez-vous à Orax Plus pour activer la modération d'images de ce groupe.",
    imageModerationRequiredDescNoVote:
      " Abonnez-vous à Orax Plus pour activer la modération d'images de ce groupe.",
    voteNotDetectedTitle: "Vote non détecté pour le moment",
    voteNotDetectedDesc:
      "Votre vote est peut-être encore en cours de traitement. Si Orax Plus n'apparaît pas d'ici une minute, rechargez la page.",
    activatedTitle: "Orax Plus activé",
    activatedExtendedDesc: "Votre vote a prolongé le plan de ce serveur.",
    activatedNewDesc: "Votre vote a été appliqué à ce serveur.",
    activatedTopggDesc: "Votre dernier vote a été appliqué à ce serveur.",
    voteOpenedTitle: "Vote ouvert",
    voteOpenedDesc:
      "Orax Plus s'activera automatiquement dès que votre vote sera détecté.",
    voteSetupFailedTitle: "Échec de la préparation du vote",
    retrievingVote: "En attente de votre vote ou bump sur FluxerList…",
    activatedFluxerDesc: "Orax Plus est actif pour 7 jours grâce à votre soutien sur FluxerList.",
    voteActivationFailedTitle: "Échec de l'activation du vote",
    groupLimitTitle: "Limite de groupes atteinte",
    groupLimitDesc:
      "Ce serveur a atteint son quota actuel de groupes. {vote} ou abonnez-vous à Orax Plus pour débloquer plus de groupes interserveur.",
    groupLimitDescNoVote:
      " Ce serveur a atteint son quota actuel de groupes. Abonnez-vous à Orax Plus pour débloquer plus de groupes interserveur.",
    transferTitle: "Orax Plus transféré",
    transferDesc: "Votre plan a été déplacé vers le serveur sélectionné.",
    transferFailedTitle: "Échec du transfert",
    transferFailedDesc:
      "Impossible de transférer Orax Plus vers ce serveur. Veuillez réessayer ou contacter l'assistance.",
    activationTimeoutTitle: "L'activation prend plus de temps que prévu",
    activationTimeoutDesc:
      "Orax Plus devrait apparaître sur le serveur sélectionné dans une ou deux minutes. Si ce n'est pas le cas, veuillez actualiser la page ou contacter l'assistance.",
    checkoutFailedTitle: "Échec du paiement",
    applySameTitle: "Appliquer Orax Plus à ce serveur ?",
    applyDifferentTitle:
      "Êtes-vous sûr de vouloir appliquer Orax Plus à ce serveur ?",
    applySubtitle:
      "Merci de soutenir Orax ! Orax Plus est maintenant actif sur {server}.",
    applySubtitleExtra:
      "Un immense merci pour ton soutien généreux ! Orax Plus est maintenant actif sur {server}.",
    applySubtitleTransfer:
      " Choisissez un autre serveur ci-dessous si vous préférez l'y utiliser.",
    applyTransferLabel: "Transférer vers un autre serveur",
    applyCurrent: "(actuel)",
    applying: "Application…",
    applyContinue: "Continuer",
    applyToServer: "Appliquer à ce serveur",
    thanksTitle: "Merci de soutenir Orax !",
    thanksDesc:
      "Orax Plus est maintenant actif — merci d'aider un développeur indépendant à faire vivre et évoluer Orax.",
    thanksExtraTitle: "Un immense merci pour ton soutien généreux !",
    thanksExtraDesc:
      "Orax Plus est maintenant actif. Donner plus que le minimum fait une vraie différence pour les serveurs et les futures mises à jour !",
  },

  groups: {
    ownedTitle: "Groupes possédés",
    emptyTitle: "Ce serveur ne possède aucun groupe.",
    emptyDescPrefix: "Vous pouvez en créer un ou explorer les groupes ",
    emptyDescLink: "ici",
    emptyDescSuffix: ".",
    inviteLink: "Lien d'invitation :",
    noInviteLink: "Aucun lien d'invitation trouvé",
    copied: "Copié !",
    regenerateInvite: "Régénérer le lien d'invitation",
    linkedChannels: "Canaux liés",
    searchChannelsPlaceholder: "Rechercher un salon ou un serveur…",
    clearSearch: "Effacer la recherche",
    noChannelsMatch: "Aucun salon lié ne correspond à votre recherche.",
    channelSettingsAria: "Paramètres du salon",
    unlinkChannel: "Délier",
    unlinkChannelTitle: "Délier le salon",
    unlinkChannelDesc: "Retirer #{channel} ({server}) de ce groupe ?",
    noChannelsTitle: "Aucun salon lié à ce groupe",
    noChannelsDesc:
      "Utilisez ou partagez le lien d'invitation pour commencer à ajouter d'autres canaux",
    suggestFeature: "Suggérer une fonctionnalité",
    docs: "Documentation",
    botMissingTooltip:
      "Le bot n'est plus présent sur ce serveur ou ce salon n'existe plus",
    limitReachedDesc:
      "Ce serveur a atteint sa limite actuelle de groupes. Activez Orax Plus depuis le tableau de bord pour créer plus de groupes.",
  },

  settings: {
    serverTitle: "Paramètres du serveur",
    language: "Langue",
    public: "Public",
    publicInfo: "Votre serveur est public :",
    publicInfoDesc:
      "cela signifie que les membres de votre/vos groupe(s) interserveur(s) pourront rejoindre {server} en utilisant la commande /channel-infos",
    publicLink: "Lien public",
    publicLinkHint: "discord.gg/",
    publicName: "Nom public",
    saveFailedTitle: "Échec de l'enregistrement des paramètres",
    saveFailedDesc:
      "Impossible d'enregistrer vos paramètres. Veuillez réessayer.",
    invalidLink: "Lien invalide",
  },

  userSettings: {
    title: "Paramètres du compte",
    subtitle: "Gérez vos achats Orax Plus et obtenez de l'aide.",
    back: "Retour au tableau de bord",
    purchaseHistory: "Historique d'achat",
    manageSubscription: "Gérer l'abonnement",
    portalFailed: "Impossible d’ouvrir le portail Stripe. Veuillez réessayer.",
    empty: "Vous n'avez pas encore d'achat Orax Plus.",
    loadFailed:
      "Impossible de charger votre historique d'achat. Veuillez réessayer.",
    unknownServer: "Serveur inconnu",
    planMonthly: "Mensuel",
    planLifetime: "À vie",
    statusActive: "Actif",
    statusInactive: "Inactif",
    purchasedAt: "Date d'achat",
    expiresAt: "Expire le",
    neverExpires: "Jamais",
    guildId: "ID du serveur",
    previousGuildId: "ID du serveur précédent",
    platform: "Plateforme",
    stripeCustomer: "Client Stripe",
    checkoutSession: "Session de paiement",
    invoice: "Facture",
    paymentIntent: "Paiement",
    reference: "Référence",
    notAvailable: "—",
    view: "Voir",
    supportTitle: "Assistance",
    supportDesc: "Besoin d'aide pour un achat ? Écrivez-nous à",
    selfHostedTitle: "Instance Fluxer auto-hébergée",
    selfHostedDesc:
      "Connectez Orax à votre propre instance Fluxer auto-hébergée.",
    selfHostedOriginLabel: "URL de l'instance",
    selfHostedOriginPlaceholder: "https://fluxer.votredomaine.com",
    selfHostedTokenLabel: "Token du bot",
    selfHostedTokenPlaceholder:
      "Collez le token du bot créé sur votre instance",
    selfHostedTokenKeepPlaceholder:
      "Laisser vide pour conserver le token actuel",
    selfHostedConnect: "Enregistrer et connecter",
    selfHostedSaving: "Connexion…",
    selfHostedDelete: "Déconnecter l'instance",
    selfHostedDeleting: "Déconnexion…",
    selfHostedStatusRunning: "Connecté ({bot})",
    selfHostedStatusPaused: "En veille (Orax Plus expiré)",
    selfHostedStatusError: "Erreur de connexion",
    selfHostedPlusRequired:
      "Un plan Orax Plus actif sur votre compte est requis pour connecter une instance auto-hébergée.",
    selfHostedSavedTitle: "Instance connectée",
    selfHostedSavedDesc:
      "Votre instance Fluxer auto-hébergée est maintenant connectée.",
    selfHostedDeletedTitle: "Instance déconnectée",
    selfHostedDeletedDesc:
      "Votre instance Fluxer auto-hébergée a été supprimée.",
    selfHostedErrorTitle: "Erreur d'instance",
    unassignedCardTitle: "Appliquer Orax Plus à un serveur",
    unassignedCardDesc:
      "Votre abonnement Orax Plus couvre déjà l'intégralité de votre instance Fluxer auto-hébergée. Vous pouvez également, quand vous le souhaitez, l'appliquer à un serveur Fluxer en particulier ci-dessous.",
    unassignedSelectPlaceholder: "Sélectionner un serveur",
    unassignedApplyButton: "Appliquer au serveur",
    unassignedApplying: "Application…",
    unassignedAppliedTitle: "Serveur associé",
    unassignedAppliedDesc:
      "Votre plan Orax Plus est maintenant aussi appliqué au serveur sélectionné.",
  },

  groupSettings: {
    tabsAriaLabel: "Sections des paramètres du groupe",
    tabOverview: "Vue d'ensemble",
    tabGeneral: "Général",
    tabModeration: "Modération",
    tabFilters: "Filtres",
    tabExplore: "Explorer",
    tabAdvanced: "Avancé",
    appearanceFormat: "Apparence et format",
    behaviorFeatures: "Comportement et fonctionnalités",
    rulesAndBlacklist: "Règles et liste noire",
    mutedUsersDesc:
      "Consultez et rétablissez la parole aux utilisateurs actuellement muets dans ce groupe.",
    settingsTitle: "Paramètres",
    basicConfig: "Configuration de base",
    repliesStyle: "Style des réponses",
    repliesModern: "Moderne (par défaut)",
    repliesEmbed: "Embed",
    repliesQuote: "Citation (ancien style Discord)",
    repliesQuoteNoButton: "Citation sans bouton de saut",
    repliesEmbedNoButton: "Embed sans bouton de saut",
    emojiFallback: "Emojis inaccessibles",
    emojiFallbackSearch:
      "Remplacer par un emoji du même nom, sinon afficher l'image (par défaut)",
    emojiFallbackImage: "Toujours afficher l'image de l'emoji",
    allowEveryone: "Autoriser @everyone et @here",
    allowEveryoneDesc:
      "Autoriser les utilisateurs à mentionner @everyone et @here dans l'interserveur.",
    syncMentions: "Synchroniser les mentions de rôle entre serveurs",
    syncMentionsDesc:
      "Autoriser les mentions @Rôle à notifier les rôles correspondants dans les serveurs liés (les noms doivent correspondre exactement).",
    syncReactions: "Synchroniser les réactions",
    syncReactionsDesc:
      "Copier les nouvelles réactions sur le même message dans les salons liés.",
    acceptCalls: "Accepter les appels entrants (/call)",
    acceptCallsDesc:
      "Autoriser les demandes d'appel aléatoires (/call) d'autres serveurs à rejoindre temporairement ce groupe.",
    autoEvents: "Événements mini-jeux automatiques",
    autoEventsDesc:
      "Lancer automatiquement des mini-jeux multijoueurs (comme le pendu) pendant les conversations actives.",
    autoEventsFrequency: "Fréquence des événements automatiques",
    autoEventsFrequencyDesc:
      "Réglez à quelle fréquence les mini-jeux automatiques peuvent se déclencher.",
    autoEventsFrequencyLow: "Faible (tous les 200 messages · 1h min.)",
    autoEventsFrequencyMedium: "Moyenne (tous les 80 messages · 25 min min.)",
    autoEventsFrequencyHigh: "Élevée (tous les 35 messages · 10 min min.)",
    learnMore: "En savoir plus",
    translation: "Traduction",
    translationDesc:
      "Traduire automatiquement les messages synchronisés. La langue cible peut être sélectionnée dans les paramètres de chaque salon.",
    imageModeration: "Modération d'images",
    imageModerationDesc:
      "Analyser automatiquement les images avant leur diffusion pour bloquer les contenus sensibles ou inappropriés.",
    moderationSecurity: "Modération et sécurité",
    moderators: "Modérateurs",
    moderatorsDesc:
      "Par défaut, Orax considère tous les membres ayant la permission « Gérer les messages » comme des modérateurs. Vous pouvez remplacer ce comportement en ajoutant des utilisateurs précis depuis n'importe quel serveur du groupe ci-dessous.",
    addModerator: "Ajouter un modérateur",
    moderatorSearchPlaceholder: "Rechercher un utilisateur par nom…",
    moderatorsEmpty: "Aucun modérateur n'a encore été ajouté.",
    moderatorsLoading: "Chargement des modérateurs…",
    moderatorAddedTitle: "Modérateur ajouté",
    moderatorAddedDesc:
      "L'utilisateur peut désormais exécuter les commandes de modération.",
    moderatorAddFailedTitle: "Échec de l'ajout du modérateur",
    moderatorAddFailedDesc:
      "Impossible d'ajouter cet utilisateur comme modérateur. Veuillez réessayer.",
    moderatorAddAlreadyTitle: "Déjà modérateur",
    moderatorAddAlreadyDesc: "Cet utilisateur est déjà modérateur du groupe.",
    moderatorRemovedTitle: "Modérateur retiré",
    moderatorRemovedDesc:
      "L'utilisateur n'a plus les permissions de modérateur dans ce groupe.",
    moderatorRemoveFailedTitle: "Échec du retrait du modérateur",
    moderatorRemoveFailedDesc:
      "Impossible de retirer ce modérateur. Veuillez réessayer.",
    moderatorsLoadFailedTitle: "Échec du chargement des modérateurs",
    moderatorsLoadFailedDesc:
      "Impossible de récupérer la liste des modérateurs. Veuillez réessayer.",
    usersLoadFailedTitle: "Échec du chargement des utilisateurs",
    usersLoadFailedDesc:
      "Impossible de récupérer la liste des utilisateurs de ce groupe. Veuillez réessayer.",
    usersEmpty: "Aucun utilisateur ne correspond à votre recherche.",
    usersLoading: "Recherche des utilisateurs…",
    blacklist: "Liste noire",
    blacklistDesc:
      "Empêcher les messages contenant certains mots d'être envoyés dans l'interserveur. Séparés par des virgules. Utilisez * comme joker (ex. *mot, mot*, *mot*).",
    blacklistPlaceholder:
      "Entrez les mots séparés par des virgules (ex. mot, mot*, *mot*)…",
    interservRules: "Règles de l'interserveur",
    interservRulesDesc:
      'Ces règles sont affichées aux utilisateurs avec la commande "/rules".',
    interservRulesPlaceholder: "Écrivez les règles de l'interserveur ici…",

    advancedTitle: "Paramètres avancés",
    privacySync: "Confidentialité et synchronisation",
    userWarningMessage: "Message d'avertissement aux utilisateurs",
    customWarningMsg: "Message d'avertissement personnalisé",
    customWarningMsgDesc:
      "Remplace le texte d'avertissement par défaut affiché dans les canaux synchronisés.",
    customWarningMsgPlaceholder:
      "ex., Les messages ici peuvent être partagés entre serveurs.",
    disableDeleteSync:
      "Désactiver la synchronisation de suppression de messages",
    messageFiltering: "Filtrage des messages",
    groupManagement: "Gestion du groupe",
    renameGroup: "Renommer le groupe",
    newGroupNamePlaceholder: "Nouveau nom du groupe",
    deleteGroup: "Supprimer le groupe",
    deleteGroupDesc:
      "Cette action est irréversible. Tous les canaux liés à votre groupe seront déliés.",
    viewMutedUsers: "Voir les utilisateurs muets",
    mutedUsersTitle: "Utilisateurs muets",

    customUsernamesPattern: "Modèle de noms d'utilisateur personnalisés :",
    customUsernamesDesc:
      "Vous pouvez utiliser {username}, {nickname}, {serverName} et {role} pour personnaliser dynamiquement les noms d'utilisateur.",
    customUsernamesPlaceholder: "{username} [{serverName}]",
    customPictureLabel: "URL d'image de profil personnalisée :",
    customPictureDesc:
      "Vous pouvez utiliser {userAvatarUrl} pour personnaliser dynamiquement les photos de profil.",
    customPicturePlaceholder:
      "https://exemple.com/utilisateurs/{userAvatarUrl}",

    logMessagesLabel:
      "Enregistrer les messages interserveur dans le salon suivant :",
    noLog: "Pas de journal (désactivé)",

    exploreListingTitle: "Fiche Explorer",
    exploreBannerTitle: "Image de bannière",
    explorePublishedLabel: "Publié (visible sur Explorer)",
    explorePublishedDescPrefix: "Rendez votre groupe visible sur la ",
    explorePublishedDescLink: "page Explorer publique",
    explorePublishedDescSuffix:
      " afin que d'autres communautés puissent le découvrir et demander à le rejoindre.",
    exploreStatusPublished: "Publié",
    exploreStatusUnpublished: "Non publié",
    exploreViewListing: "Voir sur Explorer",
    exploreDescriptionLabel: "Description",
    exploreDescriptionPlaceholder: "Description du sujet de votre groupe.",
    exploreBannerLabel: "Image de bannière (PNG, JPG, WEBP, GIF — max 5 Mo)",
    exploreBannerSelected: "Sélectionnée : {name}",
    exploreBannerDropzone: "Cliquez ou glissez-déposez une image à importer",
    exploreBannerHint:
      "Ratio recommandé 16:9 — PNG, JPG, WEBP ou GIF jusqu'à 5 Mo",
    exploreBannerRemove: "Retirer l'image",
    exploreBannerUnsupported:
      "Format non pris en charge. Veuillez importer un fichier PNG, JPG, WEBP ou GIF.",
    exploreBannerTooLarge:
      "L'image est trop volumineuse. La taille maximale est de 5 Mo.",
    exploreBannerReadError:
      "Impossible de lire le fichier image. Veuillez réessayer.",
    exploreProposalsChannelLabel: "Salon des propositions",
    exploreSelectChannel: "Sélectionner un salon",
    exploreProposalsChannelHint:
      "C'est le salon {platform} dans lequel les serveurs souhaitant rejoindre votre groupe enverront leurs propositions.",
    exploreSaveError:
      "Impossible d'enregistrer les paramètres Explorer. Veuillez réessayer.",
  },

  filters: {
    title: "Filtres de messages",
    loading: "Chargement des règles de filtre…",
    desc: "Configurez des règles pour filtrer les messages transférés dans l'interserveur. Les messages doivent correspondre à au moins une règle d'inclusion (s'il y en a) et à aucune règle d'exclusion.",
    noRules:
      "Aucune règle de filtre configurée. Tous les messages seront transférés.",
    keyword: "Mot-clé",
    media: "Média",
    author: "Auteur",
    include: "Inclure",
    exclude: "Exclure",
    enterKeywords: "Entrez les mots-clés (séparés par des virgules)",
    selectAuthorType: "Sélectionner le type d'auteur",
    selectMediaType: "Sélectionner le type de média",
    images: "Images",
    videos: "Vidéos",
    attachments: "Fichiers/Pièces jointes",
    links: "Liens",
    embeds: "Intégrés",
    addRule: "+ Ajouter une règle de filtre",
    howItWorks: "Comment ça marche :",
    includeDesc:
      "Seuls les messages correspondant à ces règles seront transférés (s'il n'y a pas de règle d'inclusion, tous les messages passent)",
    excludeDesc:
      "Les messages correspondant à ces règles ne seront jamais transférés",
    keywordsDesc:
      "Mots séparés par des virgules à faire correspondre dans le contenu du message. Prend en charge le joker * (ex. *mot, mot*, *mot*).",
    mediaDesc: "Filtrer en fonction des pièces jointes et du type de contenu",
    authorDesc:
      "Filtrer en fonction du type d'auteur du message (humain, webhook ou bot)",
  },

  activityGraph: {
    title: "Graphique d'activité (30 jours)",
    messagesCount: "{count} messages envoyés au cours des 30 derniers jours.",
    seriesName: "Messages envoyés dans l'interserveur",
  },

  channelSettings: {
    backButton: "Paramètres du salon",
    selectOption: "Sélectionner une option",
    channelConfig: "Configuration du salon",
    messageDirection: "Direction des messages",
    messageDirectionDesc:
      "Entrant uniquement : recevoir les messages de l'interserveur, mais ne pas envoyer de messages depuis ce salon vers d'autres. Sortant uniquement : envoyer des messages depuis ce salon vers l'interserveur, mais ne pas recevoir de messages ici.",
    directionAll: "Tous les messages (par défaut)",
    directionIncoming: "Entrant uniquement",
    directionOutgoing: "Sortant uniquement",
    translationLanguage: "Langue de traduction",
    translationLanguageDesc:
      "La traduction automatique est activée, donc tous les messages envoyés vers ce salon seront traduits dans la langue sélectionnée. Besoin d'une autre langue ? N'hésitez pas à contacter l'assistance et nous l'ajouterons pour vous.",
    overrideGroup: "Remplacer les paramètres du groupe",
  },

  createGroup: {
    title: "Créer un nouveau groupe",
    quotaWithPlus: "{owned}/{limit} groupes possédés avec Orax Plus",
    quotaFree: "{owned}/{limit} groupes possédés avec le plan gratuit",
    limitWarning:
      "Ce serveur a atteint sa limite actuelle de groupes. Activez Orax Plus depuis le tableau de bord pour créer plus de groupes.",
    groupNamePlaceholder: "Nom du groupe",
    firstChannel: "Choisissez un premier salon à connecter à « {name} ».",
    skip: "Plus tard",
    retry: "Réessayer",
    channelLoadFailedTitle: "Échec du chargement des canaux",
    channelLoadFailedDesc:
      "Impossible de charger les canaux du serveur. Veuillez réessayer.",
    validationTitle: "Erreur de validation",
    enterGroupName: "Veuillez entrer un nom de groupe",
    selectChannel: "Veuillez sélectionner un salon",
    manageWebhooksError:
      "Vous devez donner la permission « Gérer les webhooks » au bot",
    groupLimitError:
      "Ce serveur a atteint sa limite de groupes ({owned}/{limit}).",
    unknownError: "Erreur inconnue ; Code d'erreur : {code}",
    customErrorSuffix: "; Erreur personnalisée : {error}",
    creationFailedTitle: "Échec de la création du groupe",
    creationFailedDesc: "Impossible de créer le groupe. Veuillez réessayer.",
    successTitle: "Succès",
    successDesc: "Groupe créé avec succès !",
  },

  mutedUsers: {
    desc: "Gérez les utilisateurs muets dans ce groupe. Utilisez l'icône poubelle pour les réactiver.",
    loading: "Chargement des utilisateurs muets…",
    empty: "Aucun utilisateur n'est actuellement muet.",
    unmutedTitle: "Utilisateur réactivé",
    unmutedDesc: "L'utilisateur a été retiré de la liste des muets.",
    unmuteFailedTitle: "Échec de la réactivation de l'utilisateur",
    unmuteFailedDesc:
      "Impossible de retirer cet utilisateur de la liste des muets. Veuillez réessayer.",
    loadFailedTitle: "Échec du chargement des utilisateurs muets",
    loadFailedDesc:
      "Impossible de récupérer la liste des utilisateurs muets. Veuillez réessayer.",
  },

  serviceLimits: {
    title: "Limites du service",
    desc: "Les serveurs gratuits peuvent posséder jusqu'à 2 groupes et lier jusqu'à 5 canaux par groupe. Orax Plus augmente ce serveur à 100 groupes et 50 canaux par groupe, et débloque la traduction automatique, une synchronisation plus rapide des messages et la commande '/resync'.",
    ownedGroupsProgress: "{owned}/{limit} groupes possédés",
    channelsProgress: "{name} : {count}/{limit} canaux connectés",
  },

  notifications: {
    loginFailedTitle: "Échec de la connexion",
    loginFailedDesc: "Réponse d'authentification invalide. Redirection…",
    loginFailedRetry:
      "Impossible de terminer l'authentification. Veuillez réessayer.",
    loginFailedPlatformDesc:
      "Nous n'avons pas pu déterminer avec quelle plateforme vous avez essayé de vous connecter.",
    dataLoadFailedTitle: "Échec du chargement des données",
    dataLoadFailedGuilds:
      "Impossible de charger vos serveurs {platform}. Veuillez actualiser la page.",
    dataLoadFailedProfile:
      "Impossible de charger votre profil {platform}. Veuillez actualiser la page.",
    serverDataErrorTitle: "Erreur de données du serveur",
    serverDataErrorDesc:
      "Impossible de charger la configuration du serveur. Certaines fonctionnalités peuvent ne pas fonctionner correctement.",
    checkoutCancelledTitle: "Paiement annulé",
    checkoutCancelledDesc: "Orax Plus n'a pas été activé.",
  },

  vote: {
    topgg: "Voter sur Botillon",
    fluxerlist: "Voter ou bumper sur FluxerList",
  },

  time: {
    lessThanMinute: "moins d'une minute",
    oneDay: "{count} jour",
    multipleDays: "{count} jours",
    oneHour: "{count} heure",
    multipleHours: "{count} heures",
    oneMinute: "{count} minute",
    multipleMinutes: "{count} minutes",
  },

  siteHeader: {
    brand: "Orax bot",
    pricing: "Tarifs",
    free: "Gratuit",
    login: "Connexion",
    kofiAlt: "Soutenez-moi sur Ko-fi",
  },

  siteFooter: {
    tagline: "Synchronisez vos salons entre serveurs Discord et Fluxer.",
    language: "Langue",
    product: "Produit",
    resources: "Ressources",
    community: "Communauté",
    pricing: "Tarifs",
    dashboard: "Tableau de bord",
    addToDiscord: "Ajouter à Discord",
    addToFluxer: "Ajouter à Fluxer",
    docs: "Documentation",
    explore: "Explorer les groupes",
    leaderboard: "Classement de la Battle",
    autoTranslateGuide: "Guide de traduction automatique",
    supportServer: "Serveur de support",
    github: "GitHub",
    tip: "Soutenir sur Ko-fi",
    tos: "Conditions d'utilisation",
    privacy: "Politique de confidentialité",
  },

  home: {
    metaTitle: "Bot interserveur Discord et Fluxer : reliez vos salons | Orax",
    metaDescription:
      "Reliez plusieurs serveurs Discord ou connectez Discord à Fluxer. Orax synchronise les messages, réponses et réactions dans les salons de votre choix.",
    metaKeywords:
      "bot Discord, synchronisation de salons, chat interserveur, intégration Discord, Orax, Interserv, pont entre serveurs",
    ogImageAlt: "Logo Orax",
    brand: "Orax",
    heroTitle: "Synchronisez vos salons entre plusieurs serveurs Discord",
    heroTitlePrefix: "Synchronisez vos salons entre plusieurs",
    heroTitlePlatformPrefix: "serveurs",
    heroTitleSuffix: "",
    platformDiscord: "Discord",
    platformFluxer: "Fluxer",
    platformTelegram: "Telegram",
    heroDescription:
      "Connectez vos communautés pour qu'elles puissent discuter, partager des événements et collaborer — sans quitter leur propre serveur",
    cta: "Ajouter à Discord",
    scrollToFeatures: "Voir les fonctionnalités",
    feature1Title: "Connectez plusieurs salons entre eux",
    feature1Description:
      "Orax vous permet de synchroniser des salons entre plusieurs serveurs différents, favorisant les discussions entre membres de divers serveurs, les événements, etc., sans forcer tout le monde à rejoindre un serveur spécifique pour échanger.",
    feature2Title: "Comme un vrai chat",
    feature2Description:
      "Tout fonctionne comme dans un salon normal : vous pouvez envoyer, modifier et supprimer des messages, et tout sera répliqué sur les autres serveurs Discord.",
    waveAlt: "Séparateur décoratif en vague",
    syncChannelsAlt:
      "Salons Orax synchronisés affichés côte à côte sur deux serveurs Discord",
    slashCommandAlt: "Exemple de commande slash",
    dashboard: "Tableau de bord",
    resourcesTitle: "Ressources et liens",
    cardDocsTitle: "Documentation →",
    cardDocsDescription:
      "Apprenez à utiliser le bot grâce à notre documentation",
    cardTipTitle: "Soutenir →",
    cardTipDescription: "Soutenez mon travail via mon Ko-fi récemment créé ✨",
    cardSupportTitle: "Serveur de support →",
    cardSupportDescription:
      "Une question ? Un problème ? Une suggestion ? Contactez-nous",
    cardExploreTitle: "Explorer →",
    cardExploreDescription: "Découvrez les groupes publics",
    switchLanguage: "Langue",
  },

  pricing: {
    metaTitle: "Tarifs — Orax",
    metaDescription:
      "Orax est gratuit. Débloquez Orax Plus pour augmenter vos limites en votant sur Top.gg, en vous abonnant chaque mois ou en achetant un plan à vie.",
    metaKeywords:
      "tarifs Orax, Orax Plus, bot Discord premium, bot Discord gratuit, vote Top.gg",
    ogImageAlt: "Logo Orax",
    pageTitle: "Tarifs",
    pageSubtitle:
      "Orax est gratuit pour tous. Débloquez Orax Plus pour augmenter les limites de votre serveur — votez gratuitement sur Top.gg, abonnez-vous chaque mois ou achetez un plan à vie.",
    tierFreeName: "Gratuit",
    tierFreeDescription:
      "Tout ce dont vous avez besoin pour commencer à connecter vos communautés.",
    tierFreeFeature1: "Jusqu'à 2 groupes interserveurs par serveur",
    tierFreeFeature2: "Jusqu'à 5 salons synchronisés par groupe",
    tierFreeFeature3: "Support communautaire",
    tierFreeCta: "Ajouter à Discord",
    tierPlusBadge: "Le plus populaire",
    tierPlusName: "Orax Plus",
    tierPlusDescription:
      "Pour les utilisateurs avancés et les grandes communautés qui ont besoin de plus.",
    tierPlusFeature1: "Jusqu'à 100 groupes interserveurs par serveur",
    tierPlusFeature2: "Jusqu'à 50 salons synchronisés par groupe",
    tierPlusFeature3: "Traduction automatique",
    tierPlusFeature4: "Commande /resync",
    tierPlusFeature5: "Synchronisation plus rapide des messages",
    tierPlusFeature6: "Support prioritaire par e-mail",
    tierPlusFeature7: "Modération automatique des images",
    tierPlusCta: "Obtenir Orax Plus",
    freeVoteNotePrefix: "ou obtenez-le",
    freeVoteNoteStrong: "gratuitement",
    freeVoteNoteSuffix: "en votant sur Top.gg",
    fromPrice: "à partir de {price}",
    perMonth: "/ mois",
    waysSectionTitle: "Trois façons d'obtenir Orax Plus",
    waysVoteTitle: "Voter pour débloquer",
    waysVotePrice: "Gratuit",
    waysVoteDescription:
      "Votez une fois par semaine pour Orax sur Top.gg ou Fluxerlist. L'activation est automatique et dure jusqu'à l'expiration de votre vote.",
    waysMonthlyTitle: "Abonnement mensuel",
    waysMonthlyPrice: "{price} / mois",
    waysMonthlyDescription:
      "Un abonnement mensuel récurrent facturé en toute sécurité via Stripe. Annulable à tout moment.",
    waysLifetimeTitle: "À vie",
    waysLifetimePrice: "{price} une fois",
    waysLifetimeDescription:
      "Payez une fois et conservez Orax Plus pour toujours sur ce serveur. Aucun frais récurrent.",
    waysNote:
      "Orax Plus est activé par serveur Discord. Ouvrez le tableau de bord, sélectionnez votre serveur et choisissez la façon dont vous souhaitez le débloquer.",
    faqTitle: "Questions fréquentes",
    faq1Question: "Orax est-il vraiment gratuit ?",
    faq1Answer:
      "Oui. Le plan gratuit vous permet de créer des groupes interserveurs et de synchroniser des salons sans frais. Orax Plus est entièrement optionnel.",
    faq2Question: "Comment fonctionne le vote ?",
    faq2Answer:
      "Les serveurs Discord votent pour Orax sur Top.gg et les serveurs Fluxer votent sur Fluxerlist. Orax Plus s'active automatiquement et reste actif jusqu'à l'expiration du vote — votez à nouveau pour le prolonger.",
    faq3Question: "Puis-je annuler mon abonnement mensuel ?",
    faq3Answer:
      "Absolument. Vous pouvez annuler à tout moment et vous conserverez l'accès jusqu'à la fin de votre période de facturation.",
    faq4Question: "Puis-je obtenir un remboursement ?",
    faq4Answer:
      "Oui. Si vous n'êtes pas satisfait, vous pouvez demander un remboursement complet dans les 15 jours suivant votre achat en contactant le support.",
    faq4SupportLink: "support@oraxbot.com",
    faq5Question: "Orax Plus est-il par serveur ou par compte ?",
    faq5Answer:
      "Orax Plus est activé par serveur Discord. Chaque serveur que vous souhaitez améliorer nécessite son propre plan Orax Plus. Besoin de le déplacer ? Vous pouvez transférer votre Orax Plus vers un autre serveur à tout moment — il suffit de contacter le support.",
    faq5SupportLink: "contacter le support",
    faqMore: "Plus",
    ariaLabelPricing: "Tarifs",
    ariaLabelFreeTier: "Offre gratuite",
    ariaLabelPlusTier: "Offre Orax Plus",
    ariaLabelWays: "Façons d'obtenir Orax Plus",
    ariaLabelFaq: "Questions fréquentes",
  },

  explore: {
    metaTitle: "Explorer les groupes publics — Orax",
    metaDescription:
      "Découvrez les groupes interserveurs publics créés par la communauté Orax et rejoignez ceux qui correspondent à vos centres d'intérêt.",
    metaKeywords:
      "groupes Orax, groupes Discord publics, groupes interserveurs, explorer les groupes",
    ogImageAlt: "Logo Orax",
    pageTitle: "Explorer les groupes publics",
    pageSubtitle:
      "Découvrez les groupes interserveurs créés par la communauté et rejoignez ceux qui correspondent à vos centres d'intérêt.",
    publishGroup: "Publier votre groupe",
    connecting: "Connexion{platform}…",
    servers: "{count} serveurs",
    messagesThisMonth: "{count} messages ce mois-ci",
    members: "{count} membres",
    unknownServer: "Serveur inconnu",
    noPublicGroups: "Aucun groupe public trouvé pour le moment.",
    loadingMore: "Chargement de groupes supplémentaires…",
    reachedEnd: "Vous avez atteint la fin.",
    loadGroupsError:
      "Une erreur est survenue lors du chargement des groupes. Réessayez.",
    groupLinkCopied: "Lien du groupe copié dans le presse-papiers.",
    failedToCopyLink: "Impossible de copier le lien. Réessayez.",
    voteRecorded: "Votre vote a bien été enregistré.",
    failedToSubmitVote: "Impossible d'envoyer le vote",
    failedToSubmitYourVote: "Impossible d'envoyer votre vote. Réessayez.",
    voteAuthenticationFailed:
      "Échec de l'authentification. Réessayez de voter.",
    failedToAuthenticate: "Échec de l'authentification",
    authenticationFailed: "Échec de l'authentification. Réessayez.",
    serversTitle: "Serveurs",
    loadingServers: "Chargement des serveurs…",
    failedToLoadServers:
      "Impossible de charger les serveurs publics de ce groupe.",
    noServersListed: "Aucun serveur n'est encore listé dans ce groupe.",
    join: "Rejoindre",
    noInvite: "Aucune invitation",
    close: "Fermer",
    vote: "Voter ({count})",
    voting: "Vote en cours…",
    voteIn: "Voter dans {time} ({count})",
    share: "Partager",
    edit: "Modifier",
    joinGroup: "Rejoindre le groupe",
    selectServer: "Sélectionner un serveur",
    publishServerDescription:
      "Choisissez le serveur {platform} qui possède le groupe que vous souhaitez publier.",
    joinServerDescription:
      "Choisissez le serveur {platform} qui rejoindra ce groupe.",
    noServersFound:
      "Aucun serveur trouvé. Vérifiez que vous êtes connecté avec le bon compte {platform}.",
    back: "Retour",
    selectGroup: "Sélectionner un groupe à publier",
    selectGroupDescription:
      "Choisissez l'un de vos groupes sur ce serveur à configurer sur la page d'exploration.",
    noOwnedGroups: "Ce serveur ne possède encore aucun groupe.",
    selectChannel: "Sélectionner un salon",
    selectChannelDescription:
      "Choisissez le salon que vous souhaitez connecter à ce groupe.",
    noChannelsFound: "Aucun salon disponible trouvé pour ce serveur.",
    searchGroups: "Rechercher un groupe…",
    searchChannels: "Rechercher un salon…",
    loadingGroups: "Chargement des groupes…",
    loadingChannels: "Chargement des salons…",
    noSearchResults: "Aucun résultat pour cette recherche.",
    clearSearch: "Effacer la recherche",
    writeProposal: "Rédiger votre proposition",
    proposalDescription:
      "Expliquez pourquoi ce serveur souhaite rejoindre ce groupe interserveur.",
    proposalPlaceholder: "Présentez votre serveur et décrivez vos objectifs.",
    sendProposal: "Envoyer la proposition",
    sendingProposal: "Envoi de la proposition…",
    proposalSent: "Votre proposition a été envoyée avec succès.",
    failedToSendProposal: "Impossible d'envoyer la proposition",
    failedToSendYourProposal:
      "Impossible d'envoyer votre proposition. Vérifiez vos choix et réessayez.",
    selectServerChannelFirst: "Sélectionnez d'abord un serveur et un salon.",
    closePublishMenu: "Fermer le menu de publication",
    closeJoinMenu: "Fermer le menu pour rejoindre un groupe",
  },

  leaderboard: {
    metaTitle: "Classement de la Battle de groupes — Orax",
    metaDescription:
      "Chaque mois, les groupes interserveurs s'affrontent pour devenir la communauté la plus active d'Orax. Découvrez le classement en direct.",
    metaKeywords:
      "classement Orax, battle de groupes, groupes Discord les plus actifs, classement interserveur",
    ogImageAlt: "Logo Orax",
    pageTitle: "Battle de groupes",
    pageSubtitle:
      "Chaque mois, les groupes interserveurs s'affrontent pour devenir la communauté la plus active d'Orax.",
    endsIn: "fin de la saison dans",
    seasonEnded: "saison terminée",
    countdown: {
      days: "Jours",
      hours: "Heures",
      minutes: "Minutes",
      seconds: "Secondes",
      aria: "Temps restant dans la saison",
    },
    loading: "Chargement du classement…",
    loadError:
      "Une erreur est survenue lors du chargement du classement. Veuillez réessayer.",
    empty:
      "Aucun groupe n'a encore marqué de points cette saison. Soyez les premiers !",
    points: "{points} pts",
    authors: "{count} auteurs",
    bonus: "+{bonus} de bonus",
    boostTooltip: "Boost de vote actif : +{bonus} de points",
    moreServers: "{count} autre(s) serveur(s)",
    movedUp: "A gagné des places",
    movedDown: "A perdu des places",
    howToTitle: "Comment ça marche",
    howToChat:
      "Chaque message d'au moins 4 mots rapporte des points à votre groupe (max 4 messages par personne et par minute : spammer ne sert à rien).",
    howToDiversity:
      "Plus il y a de personnes différentes qui participent, plus le bonus de votre groupe est grand.",
    howToVote:
      "Chaque vote pour Orax (Top.gg, Botillon) donne +10 % de points à votre groupe pendant 12h. Les votes se cumulent !",
    howToSeason: "Les scores sont remis à zéro le 1er de chaque mois (UTC).",
    useCommand:
      "Utilisez /battle dans un salon lié pour voir le rang de votre groupe et le booster.",
    learnMore: "En savoir plus",
  },

  join: {
    metaTitleNamed: "Rejoindre {name} sur {site}",
    metaTitleGeneric: "Rejoindre un groupe interserveur sur {site}",
    metaServerConnected: "{count} serveur connecté",
    metaServersConnected: "{count} serveurs connectés",
    metaMessagesSynced: "{count} messages synchronisés",
    metaDescriptionNamed:
      "Vous êtes invité à rejoindre le groupe interserveur {name}. Connectez un salon pour commencer à discuter.",
    metaDescriptionNamedStats:
      "Vous êtes invité à rejoindre le groupe interserveur {name} — {stats}. Connectez un salon pour commencer à discuter.",
    metaDescriptionGeneric:
      "Connectez un salon pour discuter entre serveurs sur Discord, Fluxer et Telegram.",
    metaAcceptInvite: "Accepter l'invitation",
    imageAltNamed: "{name} sur {site}",
    helpButton: "Qu'est-ce qu'un groupe interserveur ?",
    invitedTitle: "Vous êtes invité à rejoindre le groupe interserveur {name}.",
    loginWith: "Se connecter avec {platform}",
    changeServer: "Changer de serveur",
    selectChannelTitle: "Sélectionnez un salon",
    channelDescriptionOnServerGroup:
      "Choisissez le salon sur {server} qui rejoindra le groupe {group}.",
    channelDescriptionOnServerThis:
      "Choisissez le salon sur {server} qui rejoindra ce groupe.",
    channelDescriptionGroup:
      "Choisissez le salon qui rejoindra le groupe {group}.",
    channelDescriptionThis: "Choisissez le salon qui rejoindra ce groupe.",
    loadingChannels: "Chargement des salons…",
    searchChannels: "Rechercher des salons…",
    noChannelAvailable: "Aucun salon disponible sur ce serveur.",
    noChannelMatches: "Aucun salon ne correspond à votre recherche.",
    createChannel: "Créer un salon",
    createChannelFailed: "Impossible de créer le salon. Veuillez réessayer.",
    addBotButton: "Vous devez ajouter Orax à votre serveur pour continuer",
    expiredTitle: "Le lien d'invitation a expiré",
    selectServerSubtitle: "Sélectionnez un serveur pour rejoindre le groupe.",
    loadingServers: "Chargement de vos serveurs…",
    searchServers: "Rechercher un serveur…",
    noServerAvailable:
      "Aucun serveur où vous avez les permissions administrateur n'a été trouvé.",
    noServerMatches: "Aucun serveur ne correspond à votre recherche.",
    clearSearch: "Effacer la recherche",
    botInstalledBadge: "Orax ajouté",
    channelLimitTitle: "Limite de salons atteinte",
    channelLimitDescription:
      "Ce groupe a déjà {current}/{limit} salons liés. Choisissez une option ci-dessous pour continuer.",
    voteDescription:
      "Votez pour Orax pour rejoindre ce groupe immédiatement, même au-delà de la limite.",
    plusTitleOwner: "Abonnement Orax Plus",
    plusTitleSponsor: "Sponsoriser ce groupe",
    plusDescriptionOwner:
      "Abonnez-vous à Orax Plus ({price}/mois) pour porter la limite à {maxLimit} salons par groupe.",
    plusDescriptionSponsor:
      "Offrez Orax Plus au serveur qui possède ce groupe ({monthly}/mois, ou {lifetime} une fois). La limite passe à {maxLimit} salons et vous pourrez rejoindre immédiatement.",
    checkoutMonthlyOwner: "S'abonner {price}/mois",
    checkoutLifetimeOwner: "À vie {price}",
    checkoutMonthlySponsor: "Sponsoriser {price}/mois",
    checkoutLifetimeSponsor: "Sponsoriser à vie {price}",
    thankYouTitle: "Merci !",
    thankYouDescription:
      "Orax Plus est en cours d'activation sur le serveur qui possède ce groupe. Sélectionnez à nouveau votre salon dans quelques secondes pour rejoindre.",
    checkoutCancelledTitle: "Paiement annulé",
    checkoutCancelledDescription:
      "Aucun paiement n'a été effectué. Vous pouvez réessayer quand vous le souhaitez.",
    errorTitle: "Erreur",
    errorGeneric: "Une erreur est survenue",
    successTitle: "Succès",
    successDescription: "Vous avez rejoint le groupe avec succès !",
  },

  login: {
    metaTitle: "Tableau de bord Orax — Choisissez votre plateforme",
    metaDescription:
      "Connectez-vous au tableau de bord Orax avec Discord ou Fluxer pour gérer vos groupes interserveur.",
    metaKeywords:
      "connexion Orax, connexion Discord, connexion Fluxer, tableau de bord",
    ogImageAlt: "Logo Orax",
    pageTitle: "Bienvenue sur Orax",
    pageSubtitle:
      "Choisissez une plateforme pour accéder à votre tableau de bord",
    subtitleContinue: "Choisissez une plateforme pour continuer",
    subtitleExplore: "Choisissez une plateforme pour continuer sur Explore",
    subtitlePublish:
      "Choisissez la plateforme du serveur qui possède le groupe à publier",
    subtitleJoin:
      "Choisissez la plateforme du serveur que vous souhaitez connecter à ce groupe",
    subtitleVote: "Choisissez une plateforme pour voter pour ce groupe",
    newHere: "Nouveau ici ?",
    learnMore: "En savoir plus sur Orax",
    loginWith: "Se connecter avec {platform}",
    loading: "Chargement…",
    exchanging: "Finalisation de la connexion…",
  },
};

export default fr;
