"use client";

import { Users, Flame, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll";

const groups = [
  {
    icon: Flame,
    tag: "Youth",
    title: "Youth Ministry",
    description:
      "A dedicated space for young people to grow in faith, find their identity, and step into everything God has planned for them.",
    href: "/youth",
    color: "bg-accent/15 text-accent-foreground",
  },
  {
    icon: Users,
    tag: "Men",
    title: "Men's Ministry",
    description:
      "Equipping men to lead with integrity, grow spiritually, and build meaningful connections with other men of faith in the community.",
    href: "/mens-ministry",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Heart,
    tag: "Women",
    title: "Women's Ministry",
    description:
      "A community where women are empowered, encouraged, and equipped to flourish — through events, prayer, and genuine friendship.",
    href: "/womens-ministry",
    color: "bg-accent/15 text-accent-foreground",
  },
];

export function ConnectSection() {
  return (
    <section id="connect" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <AnimateOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Community
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            More ways to connect
          </h2>
          <p className="text-muted-foreground text-lg">
            Whatever your season, there&apos;s a community for you. Get connected and start building
            meaningful relationships that will last.
          </p>
        </AnimateOnScroll>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12"
          staggerDelay={0.12}
        >
          {groups.map((group, index) => (
            <StaggerItem key={index}>
              <div className="group bg-card rounded-2xl border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-300 h-full flex flex-col overflow-hidden">
                <div className="p-8 flex-1 flex flex-col">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${group.color}`}
                  >
                    <group.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-2">
                    {group.tag}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {group.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {group.description}
                  </p>
                </div>
                <div className="px-8 pb-8">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
                  >
                    <Link href={group.href}>Find Out More</Link>
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimateOnScroll delay={0.3} className="text-center">
          <Button size="lg" asChild>
            <Link href="#visit">Get Connected</Link>
          </Button>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
