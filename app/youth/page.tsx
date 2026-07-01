import { MinistryPageLayout } from "@/components/ministry-page-layout";

export const metadata = {
  title: "Youth Ministry | NewDay Ministries",
  description:
    "A dedicated space for young people to grow in faith, find community, and step into their God-given purpose at NewDay Ministries.",
};

export default function YouthPage() {
  return (
    <MinistryPageLayout
      tag="Youth Ministry"
      title={"Youth\nMinistry"}
      subtitle="A generation stepping into purpose"
      description="Our Youth Ministry is a dedicated space for young people to grow in their faith, build real friendships, and discover everything God has planned for their lives. Whether you're in secondary school or navigating early adulthood, there's a place for you here."
      heroImage="/images/congregation.png"
      heroImageAlt="NewDay Youth Ministry"
      accentColor="accent"
      sections={[
        {
          title: "Who is it for?",
          body: "Our youth ministry is open to all young people. We believe every young person deserves a community where they feel seen, known, and valued — whatever their background or story.",
        },
        {
          title: "What to expect",
          body: "Engaging sessions, real conversations about faith and life, worship, and a whole lot of fun. We create a safe and welcoming environment where young people can ask honest questions.",
        },
        {
          title: "When do we meet?",
          body: "Details coming soon. In the meantime, come along to one of our Sunday services and speak to a member of the team — we'd love to connect you.",
        },
        {
          title: "Get involved",
          body: "Whether you're a young person looking for community or a leader with a heart for the next generation, we'd love to hear from you. Reach out and let's talk.",
        },
      ]}
      ctaText="Plan Your Visit"
      ctaHref="/#visit"
    />
  );
}
