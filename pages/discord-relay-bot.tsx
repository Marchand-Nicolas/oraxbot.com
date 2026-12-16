import Guide from "../components/pages/Guide";

export default function RelayBot() {
  return (
    <Guide
      id="relay"
      title="Discord Relay Bot for Automatic Message Forwarding"
      description="Forward Discord messages automatically between selected channels. Set up a two-way relay with Orax or limit who can post in an announcement feed."
      intro="Choose the direction before you connect anything. A relay for a live Q&A should let both audiences speak. A release feed usually needs one publishing team and several read-only destinations. Orax groups relay in both directions, so Discord channel permissions matter."
      example={[
        ["Project · #releases", "Jules: Version 2.1 is live. Restart to update."],
        ["Partners · #updates", "Jules: Version 2.1 is live. Restart to update."],
        ["Testers · #changelog", "Jules: Version 2.1 is live. Restart to update."],
      ]}
      heading="Set up an announcement relay"
      steps={[
        "Create a dedicated group for this feed in the Orax dashboard. Keep unrelated conversations in a different group.",
        "Restrict posting in the source channel to publishers. In receiving channels, let readers view messages but disable sending messages and creating or posting in threads for their roles.",
        "Invite Orax to each server and allow it to manage webhooks in the chosen channels. Have each partner admin connect their receiving channel with /link-channel and the group link.",
        "Publish a test update. Check it as a regular reader, not as an administrator. Review role overrides if readers can still send a message back.",
      ]}
      faq={[
        ["Is this a strictly one-way bridge?", "No. This example restricts ordinary readers through Discord permissions. Anyone still able to post in a linked destination may send a message back to the group."],
        ["Do I need to copy a webhook URL?", "No. Orax creates the webhook when the channel is linked. If linking fails, check Manage Webhooks on that specific channel."],
        ["How do we stop forwarding to one partner?", "An administrator can run /unlink-channel for that channel. This removes it from all its Orax groups, so check its other connections first."],
      ]}
      docs="getting-started/link-channel"
      related={["mirror", "chat", "setup"]}
    />
  );
}
