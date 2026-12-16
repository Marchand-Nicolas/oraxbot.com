import Guide from "../../components/pages/Guide";

export default function StaffChat() {
  return (
    <Guide
      id="staff"
      title="How to Set Up a Shared Discord Staff Chat Across Servers"
      description="Connect private Discord staff channels with Orax. Separate moderator chat from public rooms, check access on each server and plan staff handovers."
      intro="A moderator on the evening shift needs to hand an event over to another team. A shared staff channel gives both teams a place to coordinate without granting either team access to every internal channel. Every connected server controls its own audience."
      example={[
        ["West · #staff-handover", "Noah: Registration closes at 20:00 UTC. Can someone cover the last hour?"],
        ["East · #event-staff", "Lin: I can take over at 19:00. I’ll post the final count here."],
      ]}
      heading="Check access before sharing staff messages"
      steps={[
        "Have each administrator create a dedicated private text channel. Deny View Channel to @everyone and allow only the relevant staff roles and Orax. Review category and individual overrides.",
        "Create a separate Orax group for staff. Do not publish it on Explore or reuse a public chat’s group link. Send the invitation privately to partner administrators.",
        "Allow Orax to manage webhooks. Use /link-channel on each server and confirm the selected channel and group before posting.",
        "Test with a harmless handover message. Confirm that partner staff receive it, that it never reaches a public room and that a regular member cannot see either staff channel.",
        "Assign an owner on each server to review access when roles change. Keep sensitive reports and personal information in the appropriate local moderation system.",
      ]}
      faq={[
        ["Does a staff role carry over to another Discord server?", "No. Each server manages its own roles. A private channel on your side does not make the destination private."],
        ["What happens when a partner leaves?", "Disconnect their channel before repurposing it. Review remaining group connections and local permissions. Do not assume unlinking removes messages already delivered."],
      ]}
      docs="configuration/moderators"
      related={["setup", "chat", "relay"]}
    />
  );
}
