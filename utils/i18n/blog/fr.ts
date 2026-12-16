import type { BlogArticle } from "./types";

const fr: BlogArticle = {
  metaTitle: "Traduction automatique sur Discord sans extension | Orax",
  metaDescription:
    "Traduisez les messages Discord entre salons sans extension. Configurez une langue par salon et débloquez Orax Plus gratuitement 7 jours avec un vote Top.gg.",
  metaKeywords:
    "traduction automatique Discord, bot de traduction Discord gratuit, Orax auto translate, vote Top.gg, serveur Discord multilingue",
  ogImageAlt: "Traduction automatique Orax",
  breadcrumbHome: "Accueil",
  breadcrumbGuide: "Guide",
  publishedOn: "Publié le {date}",
  readingTime: "{minutes} min de lecture",
  heroTitle: "Comment activer la traduction automatique gratuite sur Discord",
  heroSubtitle:
    "Synchronisez vos salons en plusieurs langues en temps réel avec Orax, débloqué gratuitement pendant 7 jours par simple vote.",
  introP1:
    "Gérer un serveur Discord multilingue oblige souvent à séparer sa communauté ou à payer un bot de traduction. Avec Orax, chaque message (et embed) envoyé dans un salon est traduit automatiquement et publié dans tous les salons liés.",
  introP2Before:
    "La traduction automatique fait partie d'Orax Plus, que vous pouvez débloquer gratuitement pour 7 jours en votant depuis le tableau de bord Orax. Si vous préférez ne pas voter, jetez un œil à la ",
  pricingLinkAnchor: "page des tarifs",
  introP2After: ".",
  tocTitle: "Sommaire",
  tocHowItWorks: "Comment ça fonctionne",
  tocSetup: "Configuration étape par étape",
  tocProtected: "Ce qui est préservé",
  tocFaq: "Questions fréquentes",
  howTitle: "Comment ça fonctionne",
  howP1:
    "Orax relie vos salons dans un groupe interserveur (au sein d'un seul serveur Discord ou entre plusieurs serveurs). Chaque salon a sa propre langue : quand un membre écrit dans #general-fr, Orax traduit le message dans la langue cible de #general-en, #general-es et de tous les autres salons du groupe.",
  howLi1:
    "Fonctionne dans un seul serveur Discord comme sur un réseau de plusieurs serveurs.",
  howLi2:
    "Une langue par salon. Si le salon d'origine n'a pas de langue définie, Orax la détecte automatiquement.",
  howLi3:
    "Rien à installer côté membres, tout se passe sur le serveur.",
  setupTitle: "Comment activer la traduction automatique sur Discord",
  step1Title: "1. Inviter Orax sur votre serveur",
  step1Body:
    "Vous devez avoir la permission Gérer le serveur pour ajouter le bot. Invitez Orax sur votre serveur et vérifiez qu'il dispose des permissions Voir le salon, Envoyer des messages et Gérer les webhooks dans les salons à traduire.",
  step1Cta: "Ajouter Orax à Discord",
  step1Note:
    "Conseil : inutile de donner la permission Administrateur. Accorder ces permissions uniquement sur les salons synchronisés suffit.",
  step2Title: "2. Créer un groupe et lier vos salons",
  step2Body:
    "Connectez-vous au tableau de bord Orax avec Discord, choisissez votre serveur et créez un groupe (ou utilisez /create-interserv-group sur Discord). Liez ensuite un salon par langue, par exemple :",
  step2Ex1: "#general-fr (français)",
  step2Ex2: "#general-en (anglais)",
  step2Ex3: "#general-es (espagnol)",
  step2After:
    "Pour lier chaque salon, utilisez le lien d'invitation du groupe affiché sur le tableau de bord ou exécutez /link-channel dans chaque salon sur Discord. Ils peuvent être dans le même serveur ou répartis sur plusieurs serveurs.",
  step3Title: "3. Débloquer Orax Plus gratuitement",
  step3BodyBefore: "Depuis le ",
  step3DashboardLink: "tableau de bord Orax",
  step3BodyAfter:
    ", ouvrez le serveur propriétaire du groupe et lancez le vote depuis là (sur la page du serveur ou en cliquant sur Traduction). Passer par le tableau de bord permet à Orax de savoir sur quel serveur activer les 7 jours d'Orax Plus, sans carte ni abonnement.",
  step4Title: "4. Activer la traduction et choisir la langue de chaque salon",
  step4Li1:
    "Dans les paramètres du groupe sur le tableau de bord, activez Traduction.",
  step4Li2:
    "Dans la section Canaux liés, cliquez sur l'icône de paramètres de chaque salon et sélectionnez sa Langue de traduction.",
  step4Li3:
    "Enregistrez puis envoyez un message de test. Un salon sans langue définie reçoit les messages sans traduction.",
  protectedTitle: "Ce qui est préservé",
  protectedP1:
    "Seul le texte (y compris dans les embeds) est traduit. Orax conserve la syntaxe Discord intacte pour ne rien casser :",
  protectedLi1: "Mentions d'utilisateurs, de rôles et de salons (@membre, @rôle, #salon)",
  protectedLi2: "Émojis personnalisés (statiques et animés)",
  protectedLi3: "URLs et liens",
  protectedLi4: "Code en ligne et blocs de code",
  protectedNote:
    "Épingler un court message dans chaque salon aide les nouveaux membres à savoir tout de suite que la discussion est traduite automatiquement.",
  faqTitle: "Questions fréquentes",
  faq1Q: "La traduction automatique est-elle vraiment gratuite avec Orax ?",
  faq1A:
    "Oui. Lancer un vote depuis le tableau de bord Orax débloque Orax Plus sur votre serveur pendant 7 jours, traduction automatique incluse. En votant chaque semaine, cela reste gratuit sans limite de temps.",
  faq2Q: "Comment traduire les messages Discord sans extension ?",
  faq2A:
    "Un administrateur ajoute Orax au serveur et choisit une langue pour chaque salon lié. Les membres utilisent ensuite leur application Discord habituelle, sur ordinateur ou sur mobile, sans rien installer de plus.",
  faq5Q: "Mettre Discord en français traduit-il aussi les messages ?",
  faq5A:
    "Non. Ce réglage change la langue des menus. Pour traduire les conversations, choisissez le français comme langue du salon de destination dans Orax. Par exemple, « See you tomorrow » dans #general-en devient « À demain » dans #general-fr.",
  faq3Q: "Est-ce que ça fonctionne sur un seul serveur ou sur plusieurs ?",
  faq3A:
    "Les deux. Vous pouvez regrouper tous vos salons de langue dans un même serveur Discord ou relier plusieurs serveurs dans un seul groupe. Seul le serveur propriétaire du groupe a besoin d'Orax Plus.",
  faq4Q: "Que se passe-t-il si j'arrête de voter ?",
  faq4A:
    "À la fin des 7 jours d'Orax Plus, la traduction automatique s'arrête immédiatement. Si l'option Traduction reste activée sans Orax Plus, Orax envoie des rappels puis met la synchronisation en pause jusqu'à ce que vous votiez à nouveau ou désactiviez Traduction sur le tableau de bord. Vos réglages de langue sont conservés : un nouveau vote relance aussitôt la traduction.",
  ctaTitle: "Prêt à le mettre en place ?",
  ctaSubtitle:
    "Invitez Orax sur votre serveur, puis ouvrez le tableau de bord pour créer votre groupe et activer la traduction automatique.",
  ctaPrimary: "Ajouter Orax à Discord",
  ctaSecondary: "Ouvrir le tableau de bord",
  backToHome: "Retour à l'accueil",
};

export default fr;
