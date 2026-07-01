import { MinistryPageLayout } from "@/components/ministry-page-layout";

export const metadata = {
  title: "Women's Ministry | NewDay Ministries",
  description:
    "A community where women are empowered, encouraged, and equipped to flourish at NewDay Ministries.",
};

export default function WomensMinistrPage() {
  return (
    <MinistryPageLayout
      tag="Women's Ministry"
      title={"Women's\nMinistry"}
      subtitle="Empowered, encouraged, and equipped to flourish"
      description="Our Women's Ministry is a vibrant community where women come together to grow in faith, build genuine friendships, and step into everything God has for them. Through events, prayer, and real-life conversations, we walk this journey together."
      heroImage="/images/community.jpg"
      heroImageAlt="NewDay Women's Ministry"
      accentColor="accent"
      sections={[
        {
          title: "Our heart",
          body: "We believe every woman has a God-given identity and purpose. Our heart is to create a space where women feel celebrated, supported, and inspired to step into all that God has placed within them.",
        },
        {
          title: "What we do",
          body: "Social events, conferences, prayer meetings, and intentional community. A place to laugh, grow, pray, and be real — surrounded by women who genuinely care.",
        },
        {
          title: "When do we meet?",
          body: "Details coming soon. In the meantime, come along to one of our Sunday services and speak to a member of the team — we'd love to connect you.",
        },
        {
          title: "Get involved",
          body: "Whether you're looking for community, want to serve, or simply want to grow — you're welcome. Come as you are and discover what God has in store.",
        },
      ]}
      ctaText="Plan Your Visit"
      ctaHref="/#visit"
    />
  );
}
