import Guide from "../../components/pages/Guide";

export default function LinkServers() {
  return (
    <Guide
      id="setup"
      title="How to Link Two Discord Servers with a Shared Channel"
      description="Connect one text channel on each Discord server with Orax. Follow the setup steps, check webhook permissions and test a reply from the second server."
      intro="You need an administrator on each server, two text channels and one Orax group. The group is the connection: if each admin creates a separate group, messages won’t cross between the servers, even if both channels have the same name."
      example={[
        ["Server A · #partners", "Emma: Can you see this from Server B?"],
        ["Server B · #shared", "Sam ↳ Emma: Yes, replying from #shared."],
      ]}
      heading="Link the channels with one group invitation"
      steps={[
        "Invite Orax separately to Server A and Server B. Choose a test channel in each and allow Orax to view it, send messages and manage webhooks.",
        "Open the Orax dashboard, choose Server A and create a group named Partners. Select #partners as its first channel.",
        "Open the group details and copy its join link. This is different from a Discord server invitation. You can also find it with /channel-infos in #partners.",
        "Send the same link privately to the administrator of Server B. They run /link-channel on their server, select #shared and paste your link.",
        "Post a new message in #partners. Ask someone to reply from #shared. Once the reply arrives, tell members which community will see their posts.",
      ]}
      faq={[
        ["Why are messages missing?", "Run /channel-infos in both channels and compare the groups. If the groups match, check channel permission overrides for Orax and run /debug-channel in the affected channel."],
        ["Can I undo the connection?", "Yes. An administrator can run /unlink-channel and choose the channel to disconnect. This removes that channel from all its Orax groups."],
      ]}
      docs="getting-started/link-channel"
      related={["mirror", "relay", "staff", "fr"]}
    />
  );
}
