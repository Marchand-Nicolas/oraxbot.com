import Guide from "../../components/pages/Guide";

export default function UnifierAlternative() {
  return (
    <Guide
      id="unifier"
      title="Unifier Alternative for Discord: Move a Chat to Orax"
      description="Rebuild a Discord bridge from Unifier in Orax. Map rooms to groups, test a pair of channels and switch communities over without running duplicate relays."
      intro={<>The <a href="https://github.com/UnifierHQ/unifier">Unifier repository</a> is archived. If you used Unifier to connect Discord rooms, the equivalent building block in Orax is a group. Plan a fresh setup rather than assuming your room history, moderator list or filters will transfer.</>}
      example={[
        ["Community A · #bridge-test", "Kai: Testing the new lounge. Is the staff channel quiet?"],
        ["Community B · #bridge-test", "Jo: Yes. This only arrived in the lounge."],
      ]}
      heading="Migrate one room at a time"
      steps={[
        "List each room, its channels, the people allowed to read it and the rules moderators enforce. Separate public rooms from private ones before inviting partners.",
        "Create one Orax group per conversation in the dashboard. For example, Lounge and Staff need separate groups and different join links.",
        "Invite Orax to two pilot servers. Link fresh test channels with /link-channel. Recreate your moderation rules and check replies, edits and deletions with a partner admin.",
        "Announce a switch time. Disconnect the previous relay before linking production channels to Orax. Verify a single test post arrives once in each expected channel.",
        "Ask each partner to confirm access before moving the next room. Keep your room map until every community has signed off.",
      ]}
      faq={[
        ["Is Orax a drop-in replacement for Unifier?", "No. This guide covers shared Discord conversations. Check any plugins, custom integrations and platform requirements separately before retiring your current setup."],
        ["What if the pilot fails?", "Keep the existing room live during testing. Unlink the dedicated test channels and resolve permission or routing problems before scheduling a switch."],
      ]}
      docs="getting-started"
      related={["setup", "staff", "mirror"]}
    />
  );
}
