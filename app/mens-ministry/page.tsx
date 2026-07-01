import { MinistryPageLayout } from "@/components/ministry-page-layout";

export const metadata = {
  title: "Men's Ministry | NewDay Ministries",
  description:
    "Equipping men to lead with integrity, grow spiritually, and build meaningful connections at NewDay Ministries.",
};

export default function MensMinistrPage() {
  return (
    <MinistryPageLayout
      tag="Men's Ministry"
      title={"Men's\nMinistry"}
      subtitle="Equipping men to lead with integrity"
      description="Our Men's Ministry exists to equip, encourage, and connect the men of NewDay. We believe that when men grow in their faith and character, families, communities, and churches are strengthened. Whatever season of life you're in, there's a place for you here."
      heroImage="/images/congregation.png"
      heroImageAlt="NewDay Men's Ministry"
      accentColor="primary"
      sections={[
        {
          title: "Our heart",
          body: "We want to see men who are grounded in faith, rooted in purpose, and walking confidently in who God has called them to be — as fathers, husbands, sons, and leaders.",
        },
        {
          title: "What we do",
          body: "Regular gatherings, honest conversations, practical teaching, and real brotherhood. A space where men can be real, be challenged, and be built up together.",
        },
        {
          title: "When do we meet?",
          body: "Details coming soon. In the meantime, come along to one of our Sunday services and speak to a member of the team — we'd love to connect you with the men's ministry.",
        },
        {
          title: "Get involved",
          body: "Whether you're new to faith or have been walking with God for years, there's a role for you. Come as you are — growth happens in community.",
        },
      ]}
      ctaText="Plan Your Visit"
      ctaHref="/#visit"
    />
  );
}
