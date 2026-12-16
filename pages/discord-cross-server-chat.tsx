import Guide from "../components/pages/Guide";

export default function CrossServerChat() {
  return (
    <Guide
      id="chat"
      title="Discord Cross-Server Chat Bot for Shared Channels"
      description="Let members of different Discord servers talk in one shared chat. Orax carries messages, replies and reactions between the channels you choose."
      intro="Two gaming clubs want to fill the last seats in a tournament. Instead of asking everyone to join a third server, each club opens a local channel. Orax links those channels in a group. Members see the author’s name and avatar and can reply from their own server."
      example={[
        ["North Club · #tournament", "Mia: We need one more player for Friday. Anyone free?"],
        ["South Club · #team-finder", "Leo ↳ Mia: I can join after 7. Save me a spot!"],
        ["North Club · #tournament · reply", "Leo: I can join after 7. Save me a spot!"],
      ]}
      heading="Start a shared chat with a partner community"
      steps={[
        "Agree on the topic and who will moderate it. Pick a channel name that tells members their messages will leave the server.",
        "Invite Orax to both servers. Create one group in the Orax dashboard and share its join link privately with the partner admin.",
        "Have the partner administrator run /link-channel with their local channel and your group link. Give Orax Manage Webhooks in both channels.",
        "Pin a short introduction naming the partner communities. Ask someone on each server to reply to it before opening the chat to everyone.",
      ]}
      faq={[
        ["Do members have to join every server?", "No. They only need access to the linked channel in their own community. Linking a chat does not grant access to other channels."],
        ["Can we add a third community?", "Yes. Link its channel to the existing group. For a separate conversation with just one partner, use a different group."],
      ]}
      docs="features/message-sync"
      related={["setup", "mirror", "staff", "giveaway", "unifier"]}
    />
  );
}
