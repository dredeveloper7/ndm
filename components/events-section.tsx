"use client";

import { BookOpen, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll";

const events = [
  {
    icon: BookOpen,
    title: "Bible Study",
    description: "Join us online as we study God's Word together.",
    schedule: "First and third Wednesday of each month",
    time: "7:30pm"
  },
  {
    icon: Calendar,
    title: "Prayer Meeting",
    description: "Join us for an evening of prayer and seeking God together.",
    schedule: "First Thursday of each month",
    time: "7:30pm"
  }
];

export function EventsSection() {
  return (
    <section id="events" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <AnimateOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            What&apos;s On
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Join us throughout the week
          </h2>
          <p className="text-muted-foreground text-lg">
            Stay connected with what&apos;s happening at NewDay. View upcoming events, 
            special services, and key dates.
          </p>
        </AnimateOnScroll>

        {/* Events Grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12" staggerDelay={0.2}>
          {events.map((event, index) => (
            <StaggerItem key={index}>
              <div className="bg-card rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow h-full">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                  <event.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                  {event.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {event.description}
                </p>
                <div className="space-y-3 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span className="text-foreground">{event.schedule}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="text-foreground">{event.time}</span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <AnimateOnScroll delay={0.3} className="text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="#events">View All Events</Link>
          </Button>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
