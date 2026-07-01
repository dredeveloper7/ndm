"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

interface MinistrySection {
  title: string;
  body: string;
}

interface MinistryPageLayoutProps {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  accentColor?: "accent" | "primary";
  sections: MinistrySection[];
  ctaText: string;
  ctaHref: string;
}

export function MinistryPageLayout({
  tag,
  title,
  subtitle,
  description,
  heroImage,
  heroImageAlt,
  accentColor = "accent",
  sections,
  ctaText,
  ctaHref,
}: MinistryPageLayoutProps) {
  const panelBg = accentColor === "accent" ? "bg-accent" : "bg-primary";
  const panelText = accentColor === "accent" ? "text-accent-foreground" : "text-primary-foreground";
  const panelSubText =
    accentColor === "accent" ? "text-accent-foreground/60" : "text-primary-foreground/60";

  return (
    <main className="min-h-screen">
      <Header />

      {/* Split diagonal hero */}
      <section className="relative h-[55vh] min-h-[420px] overflow-hidden mt-20">
        {/* Background photo */}
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          className="object-cover object-center"
          priority
        />

        {/* Left colored diagonal panel */}
        <div
          className={`absolute inset-y-0 left-0 z-10 ${panelBg} flex items-center`}
          style={{ width: "52%", clipPath: "polygon(0 0, 88% 0, 68% 100%, 0 100%)" }}
        >
          <motion.div
            className="px-10 md:px-16 pr-28 md:pr-36"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <p className={`text-xs uppercase tracking-widest font-medium mb-4 ${panelSubText}`}>
              NewDay Ministries
            </p>
            <h1
            className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight whitespace-pre-line ${panelText}`}
          >
            {title}
            </h1>
          </motion.div>
        </div>

        {/* Back link */}
        <div className="absolute bottom-6 left-6 z-20">
          <Link
            href="/#connect"
            className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to NewDay
          </Link>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">{tag}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              {subtitle}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{description}</p>
          </motion.div>
        </div>
      </section>

      {/* Content sections */}
      {sections.length > 0 && (
        <section className="py-8 pb-24 bg-background">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="grid md:grid-cols-2 gap-8">
              {sections.map((section, i) => (
                <motion.div
                  key={i}
                  className="bg-secondary rounded-2xl p-8 border border-border"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {section.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{section.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">
              Ready to get involved?
            </h2>
            <p className="text-background/70 mb-8 text-lg">
              We&apos;d love to have you. Come along to a Sunday service and introduce yourself —
              there&apos;s always a warm welcome at NewDay.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90 border-0 px-8"
              >
                <Link href={ctaHref}>
                  {ctaText}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-background/30 text-background hover:bg-background/10 hover:text-background bg-transparent px-8"
              >
                <Link href="mailto:info@newdayministries.org">Get in Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
