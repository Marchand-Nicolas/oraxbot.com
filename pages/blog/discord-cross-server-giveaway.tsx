import Guide from "../../components/pages/Guide";

export default function Giveaway() {
  return (
    <Guide
      id="giveaway"
      title="How to Run One Discord Giveaway Across Servers"
      description="Use Orax to host one cross-server Discord giveaway. Connect event channels, set a prize and duration, and let members enter the same draw from either server."
      intro="Two clubs have one game key to give away. Running a separate giveaway in each server would produce two results for one prize. Instead, use one linked group and run /giveaway once. Members enter from their local Discord channel."
      example={[
        ["Club A · #events", "Host: One game key, one winner. Entries close Friday at 18:00 UTC."],
        ["Club B · #prizes", "Lee: Do I need to join Club A?"],
        ["Club A · #events · reply", "Host: No, use Participate in #prizes."],
      ]}
      heading="Set up a shared prize draw"
      steps={[
        "Agree on eligibility, closing time, prize delivery and a backup plan if the winner cannot accept. Publish those rules in both communities.",
        "Add Orax to each server. Use /link-channel with the same group link for the event channels. Check the list of connected communities before posting the prize.",
        "As an administrator or group moderator, run /giveaway in one linked channel. Choose the prize, a duration from 10 seconds to 30 days and between 1 and 20 winners.",
        "Ask a partner moderator to confirm the giveaway appears with the Participate button. Do not start a second draw on the partner server.",
        "When time runs out, Orax picks the winners and posts the result. Follow your announced delivery process and confirm the prize was claimed.",
      ]}
      faq={[
        ["Can I require a Discord role?", "Yes. Before using a role requirement across servers, check eligibility with a partner member. Identically named roles on different servers are distinct Discord roles."],
        ["Can I choose another winner if the prize is unclaimed?", "The host can reroll after the giveaway ends. Announce a claim deadline and the reroll policy before people enter."],
      ]}
      docs="features/giveaways"
      related={["setup", "chat", "staff"]}
    />
  );
}
