import type { Translation } from "../types";

const es: Translation = {
  common: {
    cancel: "Cancelar",
    continue: "Continuar",
    close: "Cerrar",
    okay: "Vale",
    loading: "Cargando…",
    save: "Guardar",
    create: "Crear",
    delete: "Eliminar",
    rename: "Renombrar",
    remove: "Quitar",
    add: "Añadir",
    confirm: "Confirmar",
    human: "Humano",
    bot: "Bot",
    webhook: "Webhook",
  },

  nav: {
    support: "Soporte",
    tip: "Propina",
    createGroup: "Crear un grupo interservidor",
    exploreGroups: "Explorar grupos",
    inviteBot: "Invitar al bot",
    switchPlatform: "Cambiar plataforma",
    logout: "Cerrar sesión",
    user: "Usuario",
    dashboard: "Panel",
    settings: "Ajustes",
  },

  oraxPlus: {
    badgeActive: "Orax Plus",
    badgeSupporter: "Apoyo a Orax",
    badgeFree: "Plan gratuito",
    title: "Orax Plus",
    supportTitle: "Apoyar a Orax y desbloquear Orax Plus",
    supporterTitle: "¡Gracias por apoyar a Orax!",
    activeDesc:
      "Este servidor tiene los límites ampliados de Orax Plus, traducción automática, moderación de imágenes, el comando /resync y sincronización de mensajes más rápida.",
    supporterActiveDesc:
      "Tu apoyo mantiene a Orax independiente y funcionando. Este servidor cuenta con límites ampliados, traducción automática, moderación de imágenes, /resync y sincronización de mensajes más rápida.",
    freeDescSupport:
      "Desarrollo Orax de forma independiente desde hace más de 5 años, sin anuncios ni venta de datos. Elijas la cantidad que elijas, desbloqueas todas las ventajas de Orax Plus.",
    bannerFreeSubtitle:
      "Desarrollado por un dev independiente desde hace más de 5 años · Desbloquea 100 grupos, 50 canales, traducción auto, moderación de imágenes y /resync.",
    bannerCtaLabel: "Apoyar a Orax",
    bannerCtaLifetimeLabel: "Pasar a de por vida",
    bannerFromPrice: "desde {price}",
    bannerCtaFromMonthly: "Apoyar a Orax — desde {price}/mes",
    bannerCtaFromLifetime: "Pasar a de por vida — desde {price}",
    compareFree: "Gratis",
    comparePlus: "Orax Plus",
    compareGroups: "Grupos por servidor",
    compareChannels: "Canales por grupo",
    compareTranslateResync: "Traducción auto y /resync",
    compareImageModeration: "Moderación de imágenes",
    comparePriority: "Sincronización más rápida",
    freeDescVote:
      "Vota gratis en {provider}, suscríbete mensualmente o compra de por vida para desbloquear límites más altos, traducción automática, moderación de imágenes, /resync y sincronización de mensajes más rápida.",
    freeDescNoVote:
      "Suscríbete mensualmente o compra de por vida para desbloquear límites más altos, traducción automática, moderación de imágenes, /resync y sincronización de mensajes más rápida.",
    learnMore: "Saber más",
    voteExpiresIn: "Expira en {time}, vuelve a votar para extender tu plan.",
    battleRewardExpiresIn:
      "🏆 Ganado en la Batalla de grupos, expira en {time}.",
    ownedGroups: "grupos propios",
    channelsPerGroup: "canales por grupo",
    chooseContribution: "Elige tu contribución",
    minPerMonth: "desde {price}/mes",
    minOnce: "desde {price} una vez",
    billingCycle: "Frecuencia de pago",
    planMonthlyTab: "Mensual",
    planLifetimeTab: "De por vida",
    upgradeToLifetime: "Pasar a de por vida",
    minTag: "mín",
    customAmountButton: "Otro",
    customAmountAction: "Elegir otra cantidad",
    customAmountLabel: "Cantidad personalizada",
    perMonthShort: "/mes",
    onceLabel: "una vez",
    customAmountInvalid: "Introduce una cantidad válida (p. ej. 5 o 5,50).",
    customAmountTooLow: "La contribución mínima es de {min}.",
    customAmountTooHigh: "La contribución máxima es de {max}.",
    impactMonthlyMin:
      "Cubre los gastos de servidor y traducción de tu comunidad.",
    impactMonthlyBoost:
      "También ayuda a mantener Orax gratis para comunidades más pequeñas.",
    impactMonthlySuper:
      "Financia directamente nuevas funciones y la independencia de Orax. ¡Gracias!",
    impactLifetimeMin:
      "Desbloquea Orax Plus para siempre y apoya el proyecto a largo plazo.",
    impactLifetimeBoost:
      "Un gran impulso para el alojamiento y la independencia de Orax.",
    impactLifetimeSuper:
      "Un apoyo enorme que financia directamente el futuro de Orax. ¡Muchas gracias!",
    supportMonthlyCta: "Apoyar a Orax — {price}/mes",
    supportLifetimeCta: "Apoyar a Orax de por vida — {price}",
    freeVoteHint: "¿Sin presupuesto ahora? Sin problema:",
    subscribe: "Suscribirse {price}/mes",
    lifetime: "De por vida {price}",
    footnotePrefix:
      "Garantía de reembolso de 15 días. ¿Alguna duda o necesitas mover Orax Plus a otro servidor? ",
    footnoteLink: "Escríbeme directamente",
    footnoteSuffix: " — leo y respondo cada correo personalmente.",
    only: "Solo Orax Plus",
    requiredTitle: "Se requiere Orax Plus",
    requiredDesc:
      "La traducción automática es una función de Orax Plus. {vote} o suscríbete a Orax Plus para activar la traducción automática de este grupo.",
    requiredDescNoVote:
      " Suscríbete a Orax Plus para activar la traducción automática de este grupo.",
    imageModerationRequiredDesc:
      "La moderación de imágenes es una función de Orax Plus. {vote} o suscríbete a Orax Plus para activar la moderación de imágenes de este grupo.",
    imageModerationRequiredDescNoVote:
      " Suscríbete a Orax Plus para activar la moderación de imágenes de este grupo.",
    voteNotDetectedTitle: "Voto aún no detectado",
    voteNotDetectedDesc:
      "Top.gg puede seguir procesando tu voto. Si Orax Plus no aparece en un minuto, recarga la página.",
    activatedTitle: "Orax Plus activado",
    activatedExtendedDesc: "Tu voto en Top.gg ha extendido el plan de este servidor.",
    activatedNewDesc: "Tu voto en Top.gg se ha aplicado a este servidor.",
    activatedTopggDesc: "Tu último voto en Top.gg se ha aplicado a este servidor.",
    voteOpenedTitle: "Voto abierto",
    voteOpenedDesc:
      "Orax Plus se activará automáticamente cuando Top.gg envíe el voto.",
    voteSetupFailedTitle: "Error al preparar el voto",
    retrievingVote: "Esperando tu voto o bump en FluxerList…",
    activatedFluxerDesc: "Gracias a tu apoyo en FluxerList, tienes Orax Plus durante 7 días.",
    voteActivationFailedTitle: "Error de activación del voto",
    groupLimitTitle: "Límite de grupos alcanzado",
    groupLimitDesc:
      "Este servidor ha alcanzado su cuota actual de grupos. {vote} o suscríbete a Orax Plus para desbloquear más grupos interservidor.",
    groupLimitDescNoVote:
      " Este servidor ha alcanzado su cuota actual de grupos. Suscríbete a Orax Plus para desbloquear más grupos interservidor.",
    transferTitle: "Orax Plus transferido",
    transferDesc: "Tu plan ha sido trasladado al servidor seleccionado.",
    transferFailedTitle: "Transferencia fallida",
    transferFailedDesc:
      "No se pudo transferir Orax Plus a ese servidor. Inténtalo de nuevo o contacta con soporte.",
    activationTimeoutTitle: "La activación está tardando más de lo esperado",
    activationTimeoutDesc:
      "Orax Plus debería aparecer en el servidor seleccionado en uno o dos minutos. Si no es así, actualiza la página o contacta con soporte.",
    checkoutFailedTitle: "Error en el pago",
    applySameTitle: "¿Aplicar Orax Plus a este servidor?",
    applyDifferentTitle:
      "¿Estás seguro de que quieres aplicar Orax Plus a este servidor?",
    applySubtitle:
      "¡Gracias por apoyar a Orax! Orax Plus ya está activo en {server}.",
    applySubtitleExtra:
      "¡Muchísimas gracias por tu generoso apoyo extra! Orax Plus ya está activo en {server}.",
    applySubtitleTransfer:
      " Elige otro servidor abajo si prefieres usarlo allí.",
    applyTransferLabel: "Transferir a otro servidor",
    applyCurrent: "(actual)",
    applying: "Aplicando…",
    applyContinue: "Continuar",
    applyToServer: "Aplicar a este servidor",
    thanksTitle: "¡Gracias por apoyar a Orax!",
    thanksDesc:
      "Orax Plus ya está activo — gracias por ayudar a un desarrollador independiente a mantener y mejorar Orax.",
    thanksExtraTitle: "¡Un enorme gracias por tu generoso apoyo!",
    thanksExtraDesc:
      "Orax Plus ya está activo. Aportar por encima del mínimo marca una gran diferencia para los servidores y futuras novedades.",
  },

  groups: {
    ownedTitle: "Grupos propios",
    emptyTitle: "Este servidor no tiene ningún grupo.",
    emptyDescPrefix: "Puedes crear uno o explorar grupos ",
    emptyDescLink: "aquí",
    emptyDescSuffix: ".",
    inviteLink: "Enlace de invitación:",
    noInviteLink: "No se ha encontrado ningún enlace de invitación",
    copied: "¡Copiado!",
    regenerateInvite: "Regenerar enlace de invitación",
    linkedChannels: "Canales vinculados",
    searchChannelsPlaceholder: "Buscar un canal o servidor…",
    clearSearch: "Borrar búsqueda",
    noChannelsMatch: "Ningún canal vinculado coincide con tu búsqueda.",
    channelSettingsAria: "Ajustes del canal",
    unlinkChannel: "Desvincular",
    unlinkChannelTitle: "Desvincular canal",
    unlinkChannelDesc: "¿Eliminar #{channel} ({server}) de este grupo?",
    noChannelsTitle: "No hay canales vinculados a este grupo",
    noChannelsDesc:
      "Usa o comparte el enlace de invitación para empezar a añadir más canales",
    suggestFeature: "Sugerir una función",
    docs: "Documentación",
    botMissingTooltip:
      "El bot ya no está presente en este servidor o este canal ya no existe",
    limitReachedDesc:
      "Este servidor ha alcanzado su límite actual de grupos. Activa Orax Plus desde el panel para crear más grupos.",
  },

  settings: {
    serverTitle: "Configuración del servidor",
    language: "Idioma",
    public: "Público",
    publicInfo: "Tu servidor es público:",
    publicInfoDesc:
      "esto significa que los miembros de tu(s) grupo(s) interservidor(es) podrán unirse a {server} usando el comando /channel-infos",
    publicLink: "Enlace público",
    publicLinkHint: "discord.gg/",
    publicName: "Nombre público",
    saveFailedTitle: "Error al guardar la configuración",
    saveFailedDesc: "No se pudieron guardar tus ajustes. Inténtalo de nuevo.",
    invalidLink: "Enlace no válido",
  },

  userSettings: {
    title: "Ajustes de la cuenta",
    subtitle: "Gestiona tus compras de Orax Plus y obtén ayuda.",
    back: "Volver al panel",
    purchaseHistory: "Historial de compras",
    manageSubscription: "Gestionar suscripción",
    portalFailed: "No se pudo abrir el portal de Stripe. Inténtalo de nuevo.",
    empty: "Aún no tienes compras de Orax Plus.",
    loadFailed: "No se pudo cargar tu historial de compras. Inténtalo de nuevo.",
    unknownServer: "Servidor desconocido",
    planMonthly: "Mensual",
    planLifetime: "De por vida",
    statusActive: "Activo",
    statusInactive: "Inactivo",
    purchasedAt: "Fecha de compra",
    expiresAt: "Caduca",
    neverExpires: "Nunca",
    guildId: "ID del servidor",
    previousGuildId: "ID del servidor anterior",
    platform: "Plataforma",
    stripeCustomer: "Cliente de Stripe",
    checkoutSession: "Sesión de pago",
    invoice: "Factura",
    paymentIntent: "Pago",
    reference: "Referencia",
    notAvailable: "—",
    view: "Ver",
    supportTitle: "Soporte",
    supportDesc: "¿Necesitas ayuda con una compra? Escríbenos a",
    selfHostedTitle: "Instancia Fluxer autoalojada",
    selfHostedDesc: "Conecta Orax a tu propia instancia de Fluxer autoalojada.",
    selfHostedOriginLabel: "URL de la instancia",
    selfHostedOriginPlaceholder: "https://fluxer.tudominio.com",
    selfHostedTokenLabel: "Token del bot",
    selfHostedTokenPlaceholder: "Pega el token del bot creado en tu instancia",
    selfHostedTokenKeepPlaceholder: "Dejar vacío para conservar el token actual",
    selfHostedConnect: "Guardar y conectar",
    selfHostedSaving: "Conectando…",
    selfHostedDelete: "Desconectar instancia",
    selfHostedDeleting: "Desconectando…",
    selfHostedStatusRunning: "Conectado ({bot})",
    selfHostedStatusPaused: "En pausa (Orax Plus caducado)",
    selfHostedStatusError: "Error de conexión",
    selfHostedPlusRequired: "Se requiere un plan Orax Plus activo en tu cuenta para conectar una instancia autoalojada.",
    selfHostedSavedTitle: "Instancia conectada",
    selfHostedSavedDesc: "Tu instancia de Fluxer autoalojada ya está conectada.",
    selfHostedDeletedTitle: "Instancia desconectada",
    selfHostedDeletedDesc: "Tu instancia de Fluxer autoalojada ha sido eliminada.",
    selfHostedErrorTitle: "Error de instancia",
    unassignedCardTitle: "Aplicar Orax Plus a un servidor",
    unassignedCardDesc:
      "Tu plan Orax Plus ya cubre toda tu instancia de Fluxer autoalojada. Cuando quieras, también puedes aplicarlo a un servidor de Fluxer específico a continuación.",
    unassignedSelectPlaceholder: "Seleccionar un servidor",
    unassignedApplyButton: "Aplicar al servidor",
    unassignedApplying: "Aplicando…",
    unassignedAppliedTitle: "Servidor vinculado",
    unassignedAppliedDesc: "Tu plan Orax Plus ahora también está aplicado al servidor seleccionado.",
  },

  groupSettings: {
    tabsAriaLabel: "Secciones de ajustes del grupo",
    tabOverview: "Resumen",
    tabGeneral: "General",
    tabModeration: "Moderación",
    tabFilters: "Filtros",
    tabExplore: "Explorar",
    tabAdvanced: "Avanzado",
    appearanceFormat: "Apariencia y formato",
    behaviorFeatures: "Comportamiento y funciones",
    rulesAndBlacklist: "Reglas y lista negra",
    mutedUsersDesc:
      "Consulta y quita el silencio a los usuarios silenciados actualmente en este grupo.",
    settingsTitle: "Ajustes",
    basicConfig: "Configuración básica",
    repliesStyle: "Estilo de respuestas",
    repliesModern: "Moderno (predeterminado)",
    repliesEmbed: "Embed",
    repliesQuote: "Cita (estilo antiguo de Discord)",
    repliesQuoteNoButton: "Cita sin botón de salto",
    repliesEmbedNoButton: "Embed sin botón de salto",
    emojiFallback: "Emojis inaccesibles",
    emojiFallbackSearch:
      "Reemplazar con un emoji del mismo nombre, si no mostrar la imagen (predeterminado)",
    emojiFallbackImage: "Mostrar siempre la imagen del emoji",
    allowEveryone: "Permitir @everyone y @here",
    allowEveryoneDesc:
      "Permitir que las personas mencionen a @everyone y @here en el interservidor.",
    syncMentions: "Sincronizar menciones de rol entre servidores",
    syncMentionsDesc:
      "Permitir que las menciones @Rol notifiquen a los roles coincidentes en los servidores vinculados (los nombres deben coincidir exactamente).",
    syncReactions: "Sincronizar reacciones",
    syncReactionsDesc:
      "Copiar las nuevas reacciones al mismo mensaje en los canales vinculados.",
    acceptCalls: "Aceptar llamadas entrantes (/call)",
    acceptCallsDesc:
      "Permitir que las solicitudes de llamada aleatoria (/call) de otros servidores se unan temporalmente a este grupo.",
    autoEvents: "Eventos automáticos de minijuegos",
    autoEventsDesc:
      "Iniciar automáticamente minijuegos multijugador (como el ahorcado) durante conversaciones activas.",
    autoEventsFrequency: "Frecuencia de eventos automáticos",
    autoEventsFrequencyDesc:
      "Controla con qué frecuencia pueden activarse los eventos automáticos de minijuegos.",
    autoEventsFrequencyLow: "Baja (cada 200 mensajes · 1h mín.)",
    autoEventsFrequencyMedium: "Media (cada 80 mensajes · 25 min mín.)",
    autoEventsFrequencyHigh: "Alta (cada 35 mensajes · 10 min mín.)",
    learnMore: "Más información",
    translation: "Traducción",
    translationDesc:
      "Traducir automáticamente los mensajes sincronizados. El idioma de destino se puede seleccionar en los ajustes de cada canal.",
    imageModeration: "Moderación de imágenes",
    imageModerationDesc:
      "Analizar automáticamente las imágenes antes de reenviarlas para bloquear contenido sensible o inapropiado.",
    moderationSecurity: "Moderación y seguridad",
    moderators: "Moderadores",
    moderatorsDesc:
      "Por defecto, Orax considera moderadores a todos los miembros con el permiso 'Gestionar mensajes'. Puedes anular este comportamiento añadiendo usuarios concretos de cualquier servidor del grupo a continuación.",
    addModerator: "Añadir un moderador",
    moderatorSearchPlaceholder: "Buscar un usuario por nombre…",
    moderatorsEmpty: "Todavía no se ha añadido ningún moderador.",
    moderatorsLoading: "Cargando moderadores…",
    moderatorAddedTitle: "Moderador añadido",
    moderatorAddedDesc: "El usuario ya puede ejecutar los comandos de moderación.",
    moderatorAddFailedTitle: "Error al añadir moderador",
    moderatorAddFailedDesc:
      "No se pudo añadir a este usuario como moderador. Inténtalo de nuevo.",
    moderatorAddAlreadyTitle: "Ya es moderador",
    moderatorAddAlreadyDesc: "Este usuario ya es moderador del grupo.",
    moderatorRemovedTitle: "Moderador eliminado",
    moderatorRemovedDesc:
      "El usuario ya no tiene permisos de moderador en este grupo.",
    moderatorRemoveFailedTitle: "Error al eliminar moderador",
    moderatorRemoveFailedDesc:
      "No se pudo eliminar a este moderador. Inténtalo de nuevo.",
    moderatorsLoadFailedTitle: "Error al cargar moderadores",
    moderatorsLoadFailedDesc:
      "No se pudo obtener la lista de moderadores. Inténtalo de nuevo.",
    usersLoadFailedTitle: "Error al cargar usuarios",
    usersLoadFailedDesc:
      "No se pudo obtener la lista de usuarios de este grupo. Inténtalo de nuevo.",
    usersEmpty: "Ningún usuario coincide con tu búsqueda.",
    usersLoading: "Buscando usuarios…",
    blacklist: "Lista negra",
    blacklistDesc:
      "Evitar que los mensajes que contengan ciertas palabras se envíen en el interservidor. Separados por comas. Usa * como comodín (p. ej. *palabra, palabra*, *palabra*).",
    blacklistPlaceholder:
      "Introduce palabras separadas por comas (p. ej. palabra, palabra*, *palabra*)…",
    interservRules: "Reglas del interservidor",
    interservRulesDesc:
      'Estas reglas se muestran a los usuarios con el comando "/rules".',
    interservRulesPlaceholder: "Escribe aquí las reglas del interservidor…",

    advancedTitle: "Ajustes avanzados",
    privacySync: "Privacidad y sincronización",
    userWarningMessage: "Mensaje de advertencia al usuario",
    customWarningMsg: "Mensaje de advertencia personalizado",
    customWarningMsgDesc:
      "Anula el texto de advertencia al usuario que se muestra en los canales sincronizados.",
    customWarningMsgPlaceholder:
      "p. ej., Los mensajes aquí pueden compartirse entre servidores.",
    disableDeleteSync: "Desactivar sincronización de eliminación de mensajes",
    messageFiltering: "Filtrado de mensajes",
    groupManagement: "Gestión del grupo",
    renameGroup: "Renombrar el grupo",
    newGroupNamePlaceholder: "Nuevo nombre del grupo",
    deleteGroup: "Eliminar el grupo",
    deleteGroupDesc:
      "Esta acción es irreversible. Todos los canales vinculados a tu grupo serán desvinculados.",
    viewMutedUsers: "Ver usuarios silenciados",
    mutedUsersTitle: "Usuarios silenciados",

    customUsernamesPattern: "Patrón de nombres de usuario personalizados:",
    customUsernamesDesc:
      "Puedes usar {username}, {nickname}, {serverName} y {role} para personalizar los nombres de usuario dinámicamente.",
    customUsernamesPlaceholder: "{username} [{serverName}]",
    customPictureLabel: "URL de imagen de usuario personalizada:",
    customPictureDesc:
      "Puedes usar {userAvatarUrl} para personalizar las fotos de perfil dinámicamente.",
    customPicturePlaceholder: "https://ejemplo.com/usuarios/{userAvatarUrl}",

    logMessagesLabel:
      "Registrar mensajes del interservidor en el siguiente canal:",
    noLog: "Sin registro (desactivado)",

    exploreListingTitle: "Ficha de Explorar",
    exploreBannerTitle: "Imagen de portada",
    explorePublishedLabel: "Publicado (visible en Explorar)",
    explorePublishedDescPrefix: "Haz que tu grupo aparezca en la ",
    explorePublishedDescLink: "página pública de Explorar",
    explorePublishedDescSuffix:
      " para que otras comunidades puedan descubrirlo y solicitar unirse.",
    exploreStatusPublished: "Publicado",
    exploreStatusUnpublished: "No publicado",
    exploreViewListing: "Ver en Explorar",
    exploreDescriptionLabel: "Descripción",
    exploreDescriptionPlaceholder: "Descripción sobre la temática de tu grupo.",
    exploreBannerLabel: "Imagen de portada (PNG, JPG, WEBP, GIF — máx. 5 MB)",
    exploreBannerSelected: "Seleccionada: {name}",
    exploreBannerDropzone: "Haz clic o arrastra y suelta una imagen para subirla",
    exploreBannerHint:
      "Proporción recomendada 16:9 — PNG, JPG, WEBP o GIF de hasta 5 MB",
    exploreBannerRemove: "Quitar imagen",
    exploreBannerUnsupported:
      "Formato no compatible. Sube una imagen PNG, JPG, WEBP o GIF.",
    exploreBannerTooLarge:
      "La imagen es demasiado grande. El tamaño máximo es de 5 MB.",
    exploreBannerReadError:
      "No se pudo leer el archivo de imagen. Inténtalo de nuevo.",
    exploreProposalsChannelLabel: "Canal de propuestas",
    exploreSelectChannel: "Seleccionar un canal",
    exploreProposalsChannelHint:
      "Este es el canal de {platform} donde los servidores que quieran unirse a tu grupo enviarán sus propuestas.",
    exploreSaveError:
      "No se pudieron guardar los ajustes de Explorar. Inténtalo de nuevo.",
  },

  filters: {
    title: "Filtros de mensajes",
    loading: "Cargando reglas de filtro…",
    desc: "Configura reglas para filtrar qué mensajes se reenvían en el interservidor. Los mensajes deben coincidir con al menos una regla de inclusión (si las hay) y con ninguna regla de exclusión.",
    noRules:
      "No hay reglas de filtro configuradas. Todos los mensajes serán reenviados.",
    keyword: "Palabra clave",
    media: "Multimedia",
    author: "Autor",
    include: "Incluir",
    exclude: "Excluir",
    enterKeywords: "Introduce palabras clave (separadas por comas)",
    selectAuthorType: "Seleccionar tipo de autor",
    selectMediaType: "Seleccionar tipo de multimedia",
    images: "Imágenes",
    videos: "Vídeos",
    attachments: "Archivos/Adjuntos",
    links: "Enlaces",
    embeds: "Incrustados",
    addRule: "+ Añadir regla de filtro",
    howItWorks: "Cómo funciona:",
    includeDesc:
      "Solo se reenviarán los mensajes que coincidan con estas reglas (si no hay reglas de inclusión, todos los mensajes pasan)",
    excludeDesc:
      "Los mensajes que coincidan con estas reglas nunca serán reenviados",
    keywordsDesc:
      "Palabras separadas por comas para coincidir en el contenido del mensaje. Admite comodines * (p. ej. *palabra, palabra*, *palabra*).",
    mediaDesc:
      "Filtrar basándose en los archivos adjuntos del mensaje y el tipo de contenido",
    authorDesc:
      "Filtrar basándose en el tipo de autor del mensaje (humano, webhook o bot)",
  },

  activityGraph: {
    title: "Gráfico de actividad (30 días)",
    messagesCount: "{count} mensajes enviados en los últimos 30 días.",
    seriesName: "Mensajes enviados en el interservidor",
  },

  channelSettings: {
    backButton: "Ajustes del canal",
    selectOption: "Selecciona una opción",
    channelConfig: "Configuración del canal",
    messageDirection: "Dirección de los mensajes",
    messageDirectionDesc:
      "Solo entrada: recibir mensajes del interservidor, pero no enviar mensajes desde este canal a otros. Solo salida: enviar mensajes desde este canal al interservidor, pero no recibir mensajes aquí.",
    directionAll: "Todos los mensajes (predeterminado)",
    directionIncoming: "Solo entrada",
    directionOutgoing: "Solo salida",
    translationLanguage: "Idioma de traducción",
    translationLanguageDesc:
      "La traducción automática está activada, por lo que todos los mensajes enviados a este canal se traducirán al idioma seleccionado. ¿Necesitas otro idioma? No dudes en contactar con soporte y lo añadiremos para ti.",
    overrideGroup: "Anular ajustes del grupo",
  },

  createGroup: {
    title: "Crear un nuevo grupo",
    quotaWithPlus: "{owned}/{limit} grupos propios con Orax Plus",
    quotaFree: "{owned}/{limit} grupos propios en el plan gratuito",
    limitWarning:
      "Este servidor ha alcanzado su límite actual de grupos. Activa Orax Plus desde el panel para crear más grupos.",
    groupNamePlaceholder: "Nombre del grupo",
    firstChannel: "Elige el primer canal que quieras conectar a «{name}».",
    skip: "Más tarde",
    retry: "Reintentar",
    channelLoadFailedTitle: "Error al cargar canales",
    channelLoadFailedDesc:
      "No se pudieron cargar los canales del servidor. Inténtalo de nuevo.",
    validationTitle: "Error de validación",
    enterGroupName: "Por favor, introduce un nombre de grupo",
    selectChannel: "Por favor, selecciona un canal",
    manageWebhooksError:
      'Debes dar el permiso "Gestionar webhooks" al bot',
    groupLimitError:
      "Este servidor ha alcanzado su límite de grupos ({owned}/{limit}).",
    unknownError: "Error desconocido; Código de error: {code}",
    customErrorSuffix: "; Error personalizado: {error}",
    creationFailedTitle: "Error al crear el grupo",
    creationFailedDesc: "No se pudo crear el grupo. Inténtalo de nuevo.",
    successTitle: "Éxito",
    successDesc: "¡Grupo creado con éxito!",
  },

  mutedUsers: {
    desc: "Gestiona los usuarios silenciados en este grupo. Usa el icono de papelera para dejar de silenciarlos.",
    loading: "Cargando usuarios silenciados…",
    empty: "Actualmente no hay usuarios silenciados.",
    unmutedTitle: "Usuario no silenciado",
    unmutedDesc: "El usuario ha sido eliminado de la lista de silenciados.",
    unmuteFailedTitle: "Error al dejar de silenciar al usuario",
    unmuteFailedDesc:
      "No se pudo eliminar a ese usuario de la lista de silenciados. Inténtalo de nuevo.",
    loadFailedTitle: "Error al cargar usuarios silenciados",
    loadFailedDesc:
      "No se pudo obtener la lista de usuarios silenciados. Inténtalo de nuevo.",
  },

  serviceLimits: {
    title: "Límites del servicio",
    desc: "Los servidores gratuitos pueden tener hasta 2 grupos y vincular hasta 5 canales por grupo. Orax Plus aumenta este servidor a 100 grupos y 50 canales por grupo, y desbloquea traducción automática, sincronización de mensajes más rápida y el comando '/resync'.",
    ownedGroupsProgress: "{owned}/{limit} grupos propios",
    channelsProgress: "{name} : {count}/{limit} canales conectados",
  },

  notifications: {
    loginFailedTitle: "Error de inicio de sesión",
    loginFailedDesc: "Respuesta de autenticación no válida. Redirigiendo…",
    loginFailedRetry:
      "No se pudo completar la autenticación. Inténtalo de nuevo.",
    loginFailedPlatformDesc:
      "No pudimos determinar con qué plataforma intentaste iniciar sesión.",
    dataLoadFailedTitle: "Error al cargar datos",
    dataLoadFailedGuilds:
      "No se pudieron cargar tus servidores de {platform}. Intenta actualizar la página.",
    dataLoadFailedProfile:
      "No se pudo cargar tu perfil de {platform}. Intenta actualizar la página.",
    serverDataErrorTitle: "Error de datos del servidor",
    serverDataErrorDesc:
      "No se pudo cargar la configuración del servidor. Algunas funciones pueden no funcionar correctamente.",
    checkoutCancelledTitle: "Pago cancelado",
    checkoutCancelledDesc: "Orax Plus no fue activado.",
  },

  vote: {
    topgg: "Votar en Top.gg",
    fluxerlist: "Votar o hacer bump en FluxerList",
  },

  time: {
    lessThanMinute: "menos de un minuto",
    oneDay: "{count} día",
    multipleDays: "{count} días",
    oneHour: "{count} hora",
    multipleHours: "{count} horas",
    oneMinute: "{count} minuto",
    multipleMinutes: "{count} minutos",
  },

  siteHeader: {
    brand: "Orax bot",
    pricing: "Precios",
    free: "Gratis",
    login: "Iniciar sesión",
    kofiAlt: "Invítame un café en ko-fi.com",
  },

  siteFooter: {
    tagline: "Sincroniza tus canales entre servidores de Discord y Fluxer.",
    language: "Idioma",
    product: "Producto",
    resources: "Recursos",
    community: "Comunidad",
    pricing: "Precios",
    dashboard: "Panel",
    addToDiscord: "Añadir a Discord",
    addToFluxer: "Añadir a Fluxer",
    docs: "Documentación",
    explore: "Explorar grupos",
    leaderboard: "Clasificación de la Batalla",
    autoTranslateGuide: "Guía de traducción automática",
    supportServer: "Servidor de soporte",
    github: "GitHub",
    tip: "Apoyar en Ko-fi",
    tos: "Términos de servicio",
    privacy: "Política de privacidad",
  },

  home: {
    metaTitle:
      "Orax — Sincroniza canales entre varios servidores de Discord",
    metaDescription:
      "Orax te permite sincronizar canales entre varios servidores de Discord para que tus comunidades puedan chatear, compartir eventos y colaborar sin salir de su propio servidor.",
    metaKeywords:
      "bot de Discord, sincronización de canales, chat entre servidores, integración de Discord, Orax, Interserv, puente entre servidores",
    ogImageAlt: "Logo de Orax",
    brand: "Orax",
    heroTitle: "Sincroniza tus canales entre varios servidores de Discord",
    heroTitlePrefix: "Sincroniza tus canales entre varios",
    heroTitlePlatformPrefix: "servidores de",
    heroTitleSuffix: "",
    platformDiscord: "Discord",
    platformFluxer: "Fluxer",
    platformTelegram: "Telegram",
    heroDescription:
      "Conecta tus comunidades para que puedan chatear, compartir eventos y colaborar — sin salir de su propio servidor",
    cta: "Añadir a Discord",
    scrollToFeatures: "Ver características",
    feature1Title: "Conecta múltiples canales entre sí",
    feature1Description:
      "Orax te permite sincronizar canales entre varios servidores diferentes, favoreciendo las conversaciones entre miembros de distintos servidores, eventos, etc., sin obligar a todos a unirse a un servidor específico para hablar.",
    feature2Title: "Como un chat real",
    feature2Description:
      "Todo funciona como en un canal normal: puedes enviar, modificar y eliminar mensajes, y todo se replicará en los demás servidores de Discord.",
    waveAlt: "Separador decorativo en forma de ola",
    syncChannelsAlt:
      "Canales Orax sincronizados mostrados uno al lado del otro en dos servidores de Discord",
    slashCommandAlt: "Ejemplo de comando slash",
    dashboard: "Panel",
    resourcesTitle: "Recursos y enlaces",
    cardDocsTitle: "Documentación →",
    cardDocsDescription:
      "Aprende a usar el bot con nuestra documentación",
    cardTipTitle: "Propina →",
    cardTipDescription: "Apoya mi trabajo con mi Ko-fi recién lanzado ✨",
    cardSupportTitle: "Servidor de soporte →",
    cardSupportDescription:
      "¿Alguna pregunta? ¿Un problema? ¿Una sugerencia? Contáctanos",
    cardExploreTitle: "Explorar →",
    cardExploreDescription: "Descubre los grupos públicos",
    switchLanguage: "Idioma",
  },

  pricing: {
    metaTitle: "Precios — Orax",
    metaDescription:
      "Orax es gratuito. Desbloquea Orax Plus para aumentar tus límites votando en Top.gg, suscribiéndote mensualmente o comprando un plan de por vida.",
    metaKeywords:
      "precios de Orax, Orax Plus, bot premium de Discord, bot gratuito de Discord, voto en Top.gg",
    ogImageAlt: "Logo de Orax",
    pageTitle: "Precios",
    pageSubtitle:
      "Orax es gratuito para todos. Desbloquea Orax Plus para aumentar los límites de tu servidor — vota gratis en Top.gg, suscríbete mensualmente o compra un plan de por vida.",
    tierFreeName: "Gratis",
    tierFreeDescription:
      "Todo lo que necesitas para empezar a conectar tus comunidades.",
    tierFreeFeature1: "Hasta 2 grupos interservidor por servidor",
    tierFreeFeature2: "Hasta 5 canales sincronizados por grupo",
    tierFreeFeature3: "Soporte de la comunidad",
    tierFreeCta: "Añadir a Discord",
    tierPlusBadge: "Más popular",
    tierPlusName: "Orax Plus",
    tierPlusDescription:
      "Para usuarios avanzados y comunidades grandes que necesitan más.",
    tierPlusFeature1: "Hasta 100 grupos interservidor por servidor",
    tierPlusFeature2: "Hasta 50 canales sincronizados por grupo",
    tierPlusFeature3: "Traducción automática",
    tierPlusFeature4: "Comando /resync",
    tierPlusFeature5: "Sincronización de mensajes más rápida",
    tierPlusFeature6: "Soporte prioritario por correo",
    tierPlusFeature7: "Moderación automática de imágenes",
    tierPlusCta: "Obtener Orax Plus",
    freeVoteNotePrefix: "u obténlo",
    freeVoteNoteStrong: "gratis",
    freeVoteNoteSuffix: "votando en Top.gg",
    fromPrice: "desde {price}",
    perMonth: "/ mes",
    waysSectionTitle: "Tres formas de obtener Orax Plus",
    waysVoteTitle: "Vota para desbloquear",
    waysVotePrice: "Gratis",
    waysVoteDescription:
      "Vota una vez por semana por Orax en Top.gg o Fluxerlist. La activación es automática y dura hasta que expire tu voto.",
    waysMonthlyTitle: "Suscripción mensual",
    waysMonthlyPrice: "{price} / mes",
    waysMonthlyDescription:
      "Una suscripción mensual recurrente facturada de forma segura a través de Stripe. Cancela cuando quieras.",
    waysLifetimeTitle: "De por vida",
    waysLifetimePrice: "{price} una sola vez",
    waysLifetimeDescription:
      "Paga una vez y conserva Orax Plus para siempre en este servidor. Sin cargos recurrentes.",
    waysNote:
      "Orax Plus se activa por servidor de Discord. Abre el panel, selecciona tu servidor y elige cómo quieres desbloquearlo.",
    faqTitle: "Preguntas frecuentes",
    faq1Question: "¿Orax es realmente gratis?",
    faq1Answer:
      "Sí. El plan gratuito te permite crear grupos interservidor y sincronizar canales sin coste. Orax Plus es totalmente opcional.",
    faq2Question: "¿Cómo funciona la votación?",
    faq2Answer:
      "Los servidores de Discord votan por Orax en Top.gg y los servidores de Fluxer votan en Fluxerlist. Orax Plus se activa automáticamente y permanece activo hasta que expire el voto — solo vuelve a votar para extenderlo.",
    faq3Question: "¿Puedo cancelar mi suscripción mensual?",
    faq3Answer:
      "Por supuesto. Puedes cancelar cuando quieras y mantendrás el acceso hasta el final de tu periodo de facturación.",
    faq4Question: "¿Puedo obtener un reembolso?",
    faq4Answer:
      "Sí. Si no estás satisfecho, puedes solicitar un reembolso completo dentro de los 15 días posteriores a tu compra contactando con soporte.",
    faq4SupportLink: "support@oraxbot.com",
    faq5Question: "¿Orax Plus es por servidor o por cuenta?",
    faq5Answer:
      "Orax Plus se activa por servidor de Discord. Cada servidor que quieras mejorar necesita su propio plan Orax Plus. ¿Necesitas moverlo? Puedes transferir tu Orax Plus a otro servidor en cualquier momento — solo contacta con soporte.",
    faq5SupportLink: "contacta con soporte",
    faqMore: "Más",
    ariaLabelPricing: "Precios",
    ariaLabelFreeTier: "Plan gratuito",
    ariaLabelPlusTier: "Plan Orax Plus",
    ariaLabelWays: "Formas de obtener Orax Plus",
    ariaLabelFaq: "Preguntas frecuentes",
  },

  explore: {
    metaTitle: "Explorar grupos públicos — Orax",
    metaDescription:
      "Descubre los grupos interservidor públicos creados por la comunidad de Orax y únete a los que coincidan con tus intereses.",
    metaKeywords:
      "grupos de Orax, grupos públicos de Discord, grupos interservidor, explorar grupos",
    ogImageAlt: "Logo de Orax",
    pageTitle: "Explorar grupos públicos",
    pageSubtitle:
      "Descubre los grupos interservidor creados por la comunidad y únete a los que coincidan con tus intereses.",
    publishGroup: "Publicar tu grupo",
    connecting: "Conectando{platform}…",
    servers: "{count} servidores",
    messagesThisMonth: "{count} mensajes este mes",
    members: "{count} miembros",
    unknownServer: "Servidor desconocido",
    noPublicGroups: "Aún no se han encontrado grupos públicos.",
    loadingMore: "Cargando más grupos…",
    reachedEnd: "Has llegado al final.",
    loadGroupsError: "Se produjo un error al cargar los grupos. Inténtalo de nuevo.",
    groupLinkCopied: "Enlace del grupo copiado al portapapeles.",
    failedToCopyLink: "No se pudo copiar el enlace. Inténtalo de nuevo.",
    voteRecorded: "Tu voto se ha registrado correctamente.",
    failedToSubmitVote: "No se pudo enviar el voto",
    failedToSubmitYourVote: "No se pudo enviar tu voto. Inténtalo de nuevo.",
    voteAuthenticationFailed: "Error de autenticación. Intenta votar de nuevo.",
    failedToAuthenticate: "Error de autenticación",
    authenticationFailed: "Error de autenticación. Inténtalo de nuevo.",
    serversTitle: "Servidores",
    loadingServers: "Cargando servidores…",
    failedToLoadServers: "No se pudieron cargar los servidores públicos de este grupo.",
    noServersListed: "Aún no hay servidores listados en este grupo.",
    join: "Unirse",
    noInvite: "Sin invitación",
    close: "Cerrar",
    vote: "Votar ({count})",
    voting: "Votando…",
    voteIn: "Votar en {time} ({count})",
    share: "Compartir",
    edit: "Editar",
    joinGroup: "Unirse al grupo",
    selectServer: "Selecciona un servidor",
    publishServerDescription:
      "Elige el servidor {platform} propietario del grupo que quieres publicar.",
    joinServerDescription:
      "Elige el servidor {platform} que se unirá a este grupo.",
    noServersFound:
      "No se encontraron servidores. Asegúrate de haber iniciado sesión con la cuenta correcta de {platform}.",
    back: "Volver",
    selectGroup: "Selecciona un grupo para publicar",
    selectGroupDescription:
      "Elige uno de tus grupos en este servidor para configurarlo en la página de exploración.",
    noOwnedGroups: "Este servidor aún no tiene ningún grupo.",
    selectChannel: "Selecciona un canal",
    selectChannelDescription: "Elige el canal que quieres conectar a este grupo.",
    noChannelsFound: "No se encontraron canales disponibles para este servidor.",
    searchGroups: "Buscar grupos…",
    searchChannels: "Buscar canales…",
    loadingGroups: "Cargando grupos…",
    loadingChannels: "Cargando canales…",
    noSearchResults: "Ningún resultado para esta búsqueda.",
    clearSearch: "Borrar búsqueda",
    writeProposal: "Escribe tu propuesta",
    proposalDescription:
      "Explica por qué este servidor quiere unirse a este grupo interservidor.",
    proposalPlaceholder: "Presenta tu servidor y describe tus objetivos.",
    sendProposal: "Enviar propuesta",
    sendingProposal: "Enviando propuesta…",
    proposalSent: "Tu propuesta se ha enviado correctamente.",
    failedToSendProposal: "No se pudo enviar la propuesta",
    failedToSendYourProposal:
      "No se pudo enviar tu propuesta. Comprueba tus opciones e inténtalo de nuevo.",
    selectServerChannelFirst: "Selecciona primero un servidor y un canal.",
    closePublishMenu: "Cerrar menú de publicación",
    closeJoinMenu: "Cerrar menú para unirse",
  },

  leaderboard: {
    metaTitle: "Clasificación de la Batalla de grupos — Orax",
    metaDescription:
      "Cada mes, los grupos interserver compiten por ser la comunidad más activa de Orax. Consulta la clasificación en directo.",
    metaKeywords:
      "clasificación Orax, batalla de grupos, grupos de Discord más activos, ranking interserver",
    ogImageAlt: "Logo de Orax",
    pageTitle: "Batalla de grupos",
    pageSubtitle:
      "Cada mes, los grupos interserver compiten por ser la comunidad más activa de Orax.",
    endsIn: "la temporada termina en",
    seasonEnded: "temporada terminada",
    countdown: {
      days: "Días",
      hours: "Horas",
      minutes: "Minutos",
      seconds: "Segundos",
      aria: "Tiempo restante de la temporada",
    },
    loading: "Cargando clasificación…",
    loadError: "Se produjo un error al cargar la clasificación. Inténtalo de nuevo.",
    empty: "Ningún grupo ha puntuado todavía esta temporada. ¡Sé el primero!",
    points: "{points} pts",
    authors: "{count} autores",
    bonus: "+{bonus} de bonus",
    boostTooltip: "Boost de voto activo: +{bonus} de puntos",
    moreServers: "{count} servidor(es) más",
    movedUp: "Ha subido",
    movedDown: "Ha bajado",
    howToTitle: "Cómo funciona",
    howToChat: "Cada mensaje de al menos 4 palabras da puntos a tu grupo (máx. 4 mensajes por persona por minuto: hacer spam no sirve).",
    howToDiversity: "Cuantas más personas distintas participan, mayor es el bonus de tu grupo.",
    howToVote: "Cada voto por Orax (Top.gg, Botillon) da +10% de puntos a tu grupo durante 12h. ¡Los votos se acumulan!",
    howToSeason: "Las puntuaciones se reinician el día 1 de cada mes (UTC).",
    useCommand: "Usa /battle en un canal vinculado para ver la posición de tu grupo e impulsarlo.",
    learnMore: "Más información",
  },

  join: {
    metaTitleNamed: "Únete a {name} en {site}",
    metaTitleGeneric: "Únete a un grupo interservidor en {site}",
    metaServerConnected: "{count} servidor conectado",
    metaServersConnected: "{count} servidores conectados",
    metaMessagesSynced: "{count} mensajes sincronizados",
    metaDescriptionNamed:
      "Has sido invitado a unirte al grupo interservidor {name}. Conecta un canal para empezar a chatear.",
    metaDescriptionNamedStats:
      "Has sido invitado a unirte al grupo interservidor {name} — {stats}. Conecta un canal para empezar a chatear.",
    metaDescriptionGeneric:
      "Conecta un canal para chatear entre servidores en Discord, Fluxer y Telegram.",
    metaAcceptInvite: "Aceptar invitación",
    imageAltNamed: "{name} en {site}",
    helpButton: "¿Qué es un grupo interservidor?",
    invitedTitle:
      "Has sido invitado a unirte al grupo interservidor {name}.",
    loginWith: "Iniciar sesión con {platform}",
    changeServer: "Cambiar de servidor",
    selectChannelTitle: "Selecciona un canal",
    channelDescriptionOnServerGroup:
      "Elige el canal de {server} que se unirá al grupo {group}.",
    channelDescriptionOnServerThis:
      "Elige el canal de {server} que se unirá a este grupo.",
    channelDescriptionGroup:
      "Elige el canal que se unirá al grupo {group}.",
    channelDescriptionThis: "Elige el canal que se unirá a este grupo.",
    loadingChannels: "Cargando canales…",
    searchChannels: "Buscar canales…",
    noChannelAvailable: "No hay ningún canal disponible en este servidor.",
    noChannelMatches: "Ningún canal coincide con tu búsqueda.",
    createChannel: "Crear un canal",
    createChannelFailed: "No se pudo crear el canal. Inténtalo de nuevo.",
    addBotButton: "Debes añadir Orax a tu servidor para continuar",
    expiredTitle: "El enlace de invitación ha caducado",
    selectServerSubtitle: "Selecciona un servidor para unirte al grupo.",
    loadingServers: "Cargando tus servidores…",
    searchServers: "Buscar servidores…",
    noServerAvailable:
      "No se encontró ningún servidor en el que tengas permisos de administrador.",
    noServerMatches: "Ningún servidor coincide con tu búsqueda.",
    clearSearch: "Borrar búsqueda",
    botInstalledBadge: "Orax añadido",
    channelLimitTitle: "Límite de canales alcanzado",
    channelLimitDescription:
      "Este grupo ya tiene {current}/{limit} canales vinculados. Elige una opción a continuación para continuar.",
    voteDescription:
      "Vota por Orax para unirte a este grupo de inmediato, incluso superando el límite.",
    plusTitleOwner: "Suscripción Orax Plus",
    plusTitleSponsor: "Patrocinar este grupo",
    plusDescriptionOwner:
      "Suscríbete a Orax Plus ({price}/mes) para aumentar el límite a {maxLimit} canales por grupo.",
    plusDescriptionSponsor:
      "Consigue Orax Plus para el servidor que posee este grupo ({monthly}/mes, o {lifetime} una vez). El límite sube a {maxLimit} canales y podrás unirte enseguida.",
    checkoutMonthlyOwner: "Suscribirse {price}/mes",
    checkoutLifetimeOwner: "De por vida {price}",
    checkoutMonthlySponsor: "Patrocinar {price}/mes",
    checkoutLifetimeSponsor: "Patrocinar de por vida {price}",
    thankYouTitle: "¡Gracias!",
    thankYouDescription:
      "Orax Plus se está activando en el servidor que posee este grupo. Vuelve a seleccionar tu canal en unos segundos para unirte.",
    checkoutCancelledTitle: "Pago cancelado",
    checkoutCancelledDescription:
      "No se realizó ningún pago. Puedes intentarlo de nuevo cuando quieras.",
    errorTitle: "Error",
    errorGeneric: "Se ha producido un error",
    successTitle: "Éxito",
    successDescription: "¡Te has unido al grupo correctamente!",
  },

  login: {
    metaTitle: "Panel de Orax — Elige tu plataforma",
    metaDescription:
      "Inicia sesión en el panel de Orax con Discord o Fluxer para gestionar tus grupos interservidor.",
    metaKeywords:
      "inicio de sesión Orax, inicio de sesión Discord, inicio de sesión Fluxer, panel",
    ogImageAlt: "Logo de Orax",
    pageTitle: "Bienvenido a Orax",
    pageSubtitle: "Elige una plataforma para acceder a tu panel",
    subtitleContinue: "Elige una plataforma para continuar",
    subtitleExplore: "Elige una plataforma para continuar en Explorar",
    subtitlePublish:
      "Elige la plataforma del servidor que posee el grupo que quieres publicar",
    subtitleJoin:
      "Elige la plataforma del servidor que quieres conectar a este grupo",
    subtitleVote: "Elige una plataforma para votar por este grupo",
    newHere: "¿Nuevo aquí?",
    learnMore: "Más información sobre Orax",
    loginWith: "Iniciar sesión con {platform}",
    loading: "Cargando…",
    exchanging: "Completando inicio de sesión…",
  },
};

export default es;
