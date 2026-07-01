"use client";

import { MapPin, BookOpen, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll";

const services = [
  {
    icon: MapPin,
    label: "In Person",
    title: "Join Us Every Sunday",
    description:
      "There's a place for you at NewDay! Join us for our in-person service every Sunday morning at our Leyton location.",
    detail: "Sundays · 11:00am",
    subDetail: "Unit 5, 17 Argall Avenue, Leyton",
    highlight: true,
    href: "#location",
    cta: "Get Directions",
  },
  {
    icon: BookOpen,
    label: "Midweek",
    title: "Bible Study",
    description:
      "Dig deeper into God's Word with us online. A welcoming space to learn, ask questions, and grow in your faith together.",
    detail: "1st & 3rd Wednesday",
    subDetail: "7:30pm · Online",
    highlight: false,
    href: "#events",
    cta: "See Schedule",
  },
  {
    icon: HandHeart,
    label: "Prayer",
    title: "Prayer Meeting",
    description:
      "Join us for an evening of prayer and seeking God together. One of the most powerful things we do as a church family.",
    detail: "1st Thursday of each month",
    subDetail: "7:30pm",
    highlight: false,
    href: "#events",
    cta: "See Schedule",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <AnimateOnScroll className="text-center mb-14">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Join Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-background text-balance">
            There&apos;s a place for you at NewDay
          </h2>
        </AnimateOnScroll>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          staggerDelay={0.15}
        >
          {services.map((service, index) => (
            <StaggerItem key={index}>
              <div
                className={`relative rounded-2xl p-8 h-full flex flex-col gap-4 border transition-all duration-300 hover:scale-[1.02] ${
                  service.highlight
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-background/5 border-background/10 hover:bg-background/10"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    service.highlight ? "bg-accent-foreground/10" : "bg-background/10"
                  }`}
                >
                  <service.icon
                    className={`w-6 h-6 ${
                      service.highlight ? "text-accent-foreground" : "text-background"
                    }`}
                  />
                </div>

                <div className="flex-1">
                  <p
                    className={`text-xs uppercase tracking-widest font-medium mb-1 ${
                      service.highlight ? "text-accent-foreground/70" : "text-background/60"
                    }`}
                  >
                    {service.label}
                  </p>
                  <h3
                    className={`font-serif text-2xl font-semibold mb-3 ${
                      service.highlight ? "text-accent-foreground" : "text-background"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      service.highlight ? "text-accent-foreground/80" : "text-background/70"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t space-y-1 ${
                    service.highlight ? "border-accent-foreground/20" : "border-background/10"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold ${
                      service.highlight ? "text-accent-foreground" : "text-background"
                    }`}
                  >
                    {service.detail}
                  </p>
                  <p
                    className={`text-xs ${
                      service.highlight ? "text-accent-foreground/70" : "text-background/60"
                    }`}
                  >
                    {service.subDetail}
                  </p>
                </div>

                <Button
                  variant={service.highlight ? "secondary" : "outline"}
                  size="sm"
                  asChild
                  className={
                    service.highlight
                      ? "w-full"
                      : "w-full border-background/20 text-background hover:bg-background/10 hover:text-background bg-transparent"
                  }
                >
                  <Link href={service.href}>{service.cta}</Link>
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
