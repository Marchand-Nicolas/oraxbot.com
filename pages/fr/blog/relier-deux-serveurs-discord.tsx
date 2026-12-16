import Guide from "../../../components/pages/Guide";

export default function RelierServeurs() {
  return (
    <Guide
      id="fr"
      title="Comment relier deux serveurs Discord avec un salon partagé"
      description="Partagez un salon entre deux serveurs Discord avec Orax. Créez un groupe, reliez les salons et vérifiez que les messages circulent dans les deux sens."
      intro="Pour discuter avec une communauté partenaire, vos membres peuvent rester sur leur serveur. Il vous faut un administrateur sur chaque serveur, deux salons textuels et un seul groupe Orax. C’est le groupe qui relie les salons, même si leurs noms sont différents."
      example={[
        ["Serveur A · #partenaires", "Emma : Vous voyez mon message sur le serveur B ?"],
        ["Serveur B · #commun", "Sam ↳ Emma : Oui, je te réponds depuis #commun."],
      ]}
      heading="Créer un salon commun en cinq étapes"
      steps={[
        "Invitez Orax sur chacun des serveurs. Dans les deux salons de test, autorisez le bot à voir le salon, à envoyer des messages et à gérer les webhooks.",
        "Dans le tableau de bord Orax, sélectionnez le serveur A et créez un groupe nommé Partenaires. Choisissez #partenaires comme premier salon.",
        "Dans les détails du groupe, copiez le lien du groupe, pas le lien d’invitation au serveur Discord. Vous pouvez aussi le retrouver avec /channel-infos dans #partenaires.",
        "Envoyez ce même lien en privé à l’administrateur du serveur B. Il doit utiliser /link-channel avec le salon #commun et votre lien, sans créer de deuxième groupe.",
        "Envoyez un nouveau message dans #partenaires et demandez une réponse depuis #commun. Avant d’ouvrir les salons, précisez à vos membres quelle communauté lira leurs messages.",
      ]}
      faq={[
        ["Pourquoi les messages ne passent-ils pas ?", "Lancez /channel-infos dans chaque salon et vérifiez que le groupe est le même. Si c’est le cas, contrôlez les permissions propres au salon et lancez /debug-channel dans le salon concerné."],
        ["Comment arrêter le partage ?", "Un administrateur peut utiliser /unlink-channel et sélectionner le salon concerné. Attention, cette commande retire le salon de tous ses groupes Orax."],
      ]}
      docs="getting-started/link-channel"
      related={["setup"]}
    />
  );
}
