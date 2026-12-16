import Guide from "../components/pages/Guide";

export default function MirrorChannel() {
  return (
    <Guide
      id="mirror"
      title="Mirror a Discord Channel with Two-Way Message Sync"
      description="Mirror new Discord messages between servers with Orax. See how edits, deletions, replies and reactions stay in sync, and test both directions."
      intro="A forwarded announcement can go stale. If the event time changes, a manually copied post still shows the old time. With Orax, editing the original updates the mirrored message in the other linked channels. Replies can travel back to the author, too."
      example={[
        ["Studio · #schedule", "Ada: The workshop starts at 18:00 UTC."],
        ["Studio · #schedule · edited", "Ada: The workshop starts at 19:00 UTC."],
        ["Campus · #workshops · synced copy", "Ada: The workshop starts at 19:00 UTC."],
      ]}
      heading="Check that both copies stay in sync"
      steps={[
        "Invite Orax to both servers and create a group in the dashboard. Choose a test channel on the first server, then use /link-channel on the second server with the group link.",
        "Post a new message in the first channel. Look for the same text and author in the second channel, then reply there.",
        "Edit the original time. Check the existing copy for the correction rather than looking for a second announcement.",
        "React to the copy and check the original. Finally, delete the original test message and verify that the mirrored copy disappears.",
      ]}
      faq={[
        ["Is channel mirroring a Discord backup?", "No. This setup synchronizes new activity, including deletions. It is not an independent archive or a way to restore old messages."],
        ["Does Orax copy roles and channel permissions?", "No. You choose the audience on each server. Review who can read the destination before linking a private channel."],
        ["Why does a message look like a regular post?", "Orax uses Discord webhooks to display the sender’s name and avatar instead of putting every message inside an embed."],
      ]}
      docs="features/edit-delete-sync"
      related={["relay", "setup", "chat"]}
    />
  );
}
