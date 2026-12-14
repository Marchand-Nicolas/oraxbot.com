import type { BlogArticle } from "./types";

const fr: BlogArticle = {
  metaTitle: "Traduction automatique gratuite sur Discord avec Orax",
  metaDescription:
    "Configurez la traduction automatique des messages sur votre serveur Discord gratuitement avec Orax et un vote Top.gg par semaine.",
  metaKeywords:
    "traduction automatique Discord, bot de traduction Discord gratuit, Orax auto translate, vote Top.gg, serveur Discord multilingue",
  ogImageAlt: "Traduction automatique Orax",
  breadcrumbHome: "Accueil",
  breadcrumbGuide: "Guide",
  publishedOn: "Publié le {date}",
  readingTime: "{minutes} min de lecture",
  heroTitle: "Comment activer la traduction automatique gratuite sur Discord",
  heroSubtitle:
    "Synchronisez vos salons en plusieurs langues en temps réel avec Orax, débloqué gratuitement via un vote hebdomadaire sur Top.gg.",
  introP1:
    "Gérer un serveur Discord multilingue oblige souvent à séparer sa communauté ou à payer un bot de traduction. Avec Orax, chaque message envoyé dans un salon est traduit automatiquement et publié dans tous les salons liés en moins d'une seconde.",
  introP2Before:
    "La traduction automatique fait partie d'Orax Plus, que vous pouvez débloquer gratuitement en votant pour Orax sur Top.gg une fois par semaine. Si vous préférez ne pas voter, jetez un œil à la ",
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
  setupTitle: "Configuration étape par étape",
  step1Title: "1. Inviter Orax sur votre serveur",
  step1Body:
    "Vous devez avoir la permission Gérer le serveur. Ouvrez le lien ci-dessous, choisissez votre serveur et vérifiez qu'Orax peut lire et envoyer des messages dans les salons à traduire.",
  step1Cta: "Ajouter Orax à Discord",
  step1Note:
    "Conseil : inutile de donner la permission Administrateur. Autoriser uniquement les salons synchronisés suffit.",
  step2Title: "2. Créer un groupe et lier vos salons",
  step2Body:
    "Connectez-vous au tableau de bord Orax avec Discord, choisissez votre serveur et créez un groupe. Ajoutez ensuite un salon par langue, par exemple :",
  step2Ex1: "#general-fr (français)",
  step2Ex2: "#general-en (anglais)",
  step2Ex3: "#general-es (espagnol)",
  step2After:
    "Ces salons peuvent être dans le même serveur ou répartis sur plusieurs serveurs.",
  step3Title: "3. Débloquer Orax Plus gratuitement sur Top.gg",
  step3BodyBefore: "Rendez-vous sur ",
  step3TopggLink: "la page Top.gg d'Orax",
  step3BodyAfter:
    ", connectez-vous avec Discord et cliquez sur Voter. En une à deux minutes, Orax Plus s'active sur votre serveur pour environ une semaine, sans carte ni abonnement. Il suffit de revoter pour prolonger.",
  step4Title: "4. Activer la traduction et choisir la langue de chaque salon",
  step4Li1:
    "Dans les paramètres du groupe sur le tableau de bord (ou avec /manage-group sur Discord), activez Traduction.",
  step4Li2:
    "Cliquez sur chaque salon lié, ouvrez ses paramètres et sélectionnez sa Langue de traduction.",
  step4Li3:
    "Enregistrez puis envoyez un message de test. Un salon sans langue définie reçoit les messages sans traduction.",
  protectedTitle: "Ce qui est préservé",
  protectedP1:
    "Seul le texte est traduit. Orax conserve la syntaxe Discord intacte pour ne rien casser :",
  protectedLi1: "Mentions d'utilisateurs et de rôles (@membre, @rôle)",
  protectedLi2: "Émojis personnalisés (<:nom:id>)",
  protectedLi3: "URLs et liens",
  protectedLi4: "Code en ligne et blocs de code",
  protectedNote:
    "Épingler un court message dans chaque salon aide les nouveaux membres à savoir que la discussion est traduite automatiquement. Un langage simple se traduit aussi mieux que l'argot ou les expressions trop idiomatiques.",
  faqTitle: "Questions fréquentes",
  faq1Q: "La traduction automatique est-elle vraiment gratuite avec Orax ?",
  faq1A:
    "Oui. Voter pour Orax sur Top.gg débloque Orax Plus sur votre serveur pendant environ une semaine, traduction automatique incluse. En votant chaque semaine, cela reste gratuit sans limite de temps.",
  faq2Q: "Les membres doivent-ils installer quelque chose ?",
  faq2A:
    "Non. Tout passe par Orax côté serveur. Les membres lisent et écrivent normalement dans leur salon.",
  faq3Q: "Est-ce que ça fonctionne sur un seul serveur ou sur plusieurs ?",
  faq3A:
    "Les deux. Vous pouvez regrouper tous vos salons de langue dans un même serveur Discord ou relier plusieurs serveurs dans un seul groupe.",
  faq4Q: "Que se passe-t-il si j'arrête de voter sur Top.gg ?",
  faq4A:
    "À la fin de la période Orax Plus, la traduction automatique se met en pause mais la synchronisation des messages continue normalement. Un nouveau vote la réactive aussitôt.",
  ctaTitle: "Prêt à le mettre en place ?",
  ctaSubtitle:
    "Invitez Orax sur votre serveur et activez la traduction automatique avec un vote Top.gg.",
  ctaPrimary: "Ajouter Orax à Discord",
  ctaSecondary: "Voter sur Top.gg",
  backToHome: "Retour à l'accueil",
};

export default fr;
