import type { BlogArticle } from "./types";

const es: BlogArticle = {
  metaTitle: "Traducción automática gratis en Discord con Orax",
  metaDescription:
    "Configura la traducción automática de mensajes en tu servidor de Discord gratis con Orax y un voto semanal en Top.gg.",
  metaKeywords:
    "traducción automática Discord, bot de traducción Discord gratis, Orax auto translate, voto Top.gg, servidor Discord multilingüe",
  ogImageAlt: "Traducción automática de Orax",
  breadcrumbHome: "Inicio",
  breadcrumbGuide: "Guía",
  publishedOn: "Publicado el {date}",
  readingTime: "{minutes} min de lectura",
  heroTitle: "Cómo activar la traducción automática gratis en Discord",
  heroSubtitle:
    "Sincroniza canales en varios idiomas en tiempo real con Orax, desbloqueado gratis durante 7 días con un voto en Top.gg.",
  introP1:
    "Llevar un servidor de Discord multilingüe suele obligar a dividir la comunidad o a pagar un bot de traducción. Con Orax, cada mensaje (y embed) enviado en un canal se traduce automáticamente y se publica en todos los canales enlazados.",
  introP2Before:
    "Auto Translate forma parte de Orax Plus, que puedes desbloquear gratis durante 7 días votando en Top.gg desde el panel de Orax. Si prefieres no votar, puedes ver los planes en la ",
  pricingLinkAnchor: "página de precios",
  introP2After: ".",
  tocTitle: "En esta página",
  tocHowItWorks: "Cómo funciona",
  tocSetup: "Configuración paso a paso",
  tocProtected: "Qué se mantiene intacto",
  tocFaq: "Preguntas frecuentes",
  howTitle: "Cómo funciona",
  howP1:
    "Orax conecta canales dentro de un grupo interservidor (en un solo servidor de Discord o entre varios). Cada canal tiene su propio idioma: cuando alguien escribe en #general-es, Orax traduce el mensaje al idioma de #general-en, #general-fr o cualquier otro canal del grupo.",
  howLi1:
    "Funciona dentro de un único servidor de Discord o entre varios servidores.",
  howLi2:
    "Un idioma por canal. Si el canal de origen no tiene idioma asignado, Orax lo detecta automáticamente.",
  howLi3:
    "Los miembros no tienen que instalar nada: todo ocurre en el servidor.",
  setupTitle: "Configuración paso a paso",
  step1Title: "1. Invita a Orax a tu servidor",
  step1Body:
    "Necesitas el permiso Gestionar servidor para añadir el bot. Invita a Orax a tu servidor y asegúrate de que tenga Ver canal, Enviar mensajes y Gestionar webhooks en los canales que quieras traducir.",
  step1Cta: "Añadir Orax a Discord",
  step1Note:
    "Consejo: no hace falta dar permiso de Administrador. Basta con darle esos permisos solo en los canales que sincroniza.",
  step2Title: "2. Crea un grupo y enlaza tus canales",
  step2Body:
    "Inicia sesión en el panel de Orax con Discord, selecciona tu servidor y crea un grupo (o usa /create-interserv-group en Discord). Después enlaza un canal por idioma, por ejemplo:",
  step2Ex1: "#general-es (español)",
  step2Ex2: "#general-en (inglés)",
  step2Ex3: "#general-fr (francés)",
  step2After:
    "Para enlazar cada canal, abre el enlace de invitación del grupo desde el panel o ejecuta /link-channel en cada canal de Discord. Pueden estar en el mismo servidor o repartidos en varios.",
  step3Title: "3. Desbloquea Orax Plus gratis",
  step3BodyBefore: "Desde el ",
  step3DashboardLink: "panel de Orax",
  step3BodyAfter:
    ", abre el servidor propietario del grupo e inicia el voto en Top.gg desde ahí (en la página del servidor o al activar Traducción). Empezar desde el panel le indica a Orax en qué servidor activar los 7 días de Orax Plus, sin tarjeta ni suscripción.",
  step4Title: "4. Activa la traducción y elige el idioma de cada canal",
  step4Li1:
    "En los ajustes del grupo desde el panel, activa Traducción.",
  step4Li2:
    "En la sección Canales vinculados, abre el icono de ajustes de cada canal y elige su Idioma de traducción.",
  step4Li3:
    "Guarda y envía un mensaje de prueba. Los canales sin idioma asignado reciben los mensajes sin traducir.",
  protectedTitle: "Qué se mantiene intacto",
  protectedP1:
    "Solo se traduce el texto (incluidos los embeds). Orax conserva la sintaxis de Discord para que los mensajes no se rompan:",
  protectedLi1: "Menciones de usuarios, roles y canales (@usuario, @rol, #canal)",
  protectedLi2: "Emojis personalizados (estáticos y animados)",
  protectedLi3: "URLs y enlaces",
  protectedLi4: "Código en línea y bloques de código",
  protectedNote:
    "Fijar una nota breve en cada canal ayuda a que los nuevos miembros sepan desde el primer momento que los mensajes se traducen automáticamente.",
  faqTitle: "Preguntas frecuentes",
  faq1Q: "¿La traducción automática es realmente gratis con Orax?",
  faq1A:
    "Sí. Iniciar un voto en Top.gg desde el panel de Orax desbloquea Orax Plus en tu servidor durante 7 días, incluyendo Auto Translate. Si votas cada semana, sigue siendo gratis de forma indefinida.",
  faq5Q: "¿Cambiar el idioma de Discord también traduce los mensajes?",
  faq5A:
    "No. Ese ajuste cambia el idioma de los menús. Para traducir la conversación, elige español como idioma del canal de destino en Orax. Por ejemplo, «See you tomorrow» en #general-en aparece como «Hasta mañana» en #general-es.",
  faq2Q: "¿Se pueden traducir los mensajes de Discord sin instalar una extensión?",
  faq2A:
    "No. Todo ocurre en el servidor a través de Orax. Los miembros leen y escriben en su canal habitual.",
  faq3Q: "¿Funciona en un solo servidor y también entre varios?",
  faq3A:
    "Sí. Puedes tener todos los canales de idioma en un único servidor de Discord o conectar canales de distintos servidores en el mismo grupo. Solo el servidor propietario del grupo necesita Orax Plus.",
  faq4Q: "¿Qué pasa si dejo de votar en Top.gg?",
  faq4A:
    "Cuando terminen los 7 días de Orax Plus, la traducción automática se detiene al instante. Si Traducción sigue activada sin Orax Plus, Orax envía avisos y acaba pausando la sincronización hasta que vuelvas a votar o desactives Traducción en el panel. Los idiomas de tus canales se conservan, así que volver a votar la reactiva enseguida.",
  ctaTitle: "¿Listo para configurarlo?",
  ctaSubtitle:
    "Invita a Orax a tu servidor y abre el panel para crear tu grupo y activar Auto Translate.",
  ctaPrimary: "Añadir Orax a Discord",
  ctaSecondary: "Abrir el panel",
  backToHome: "Volver al inicio",
};

export default es;
