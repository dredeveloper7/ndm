"use client";

import Image from "next/image";
import { Heart, Sparkles, Users, HandHeart } from "lucide-react";
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll";

const features = [
  {
    icon: Heart,
    title: "A place to belong",
    description: "We're a vibrant, multicultural community where everyone is welcome. Whether you're exploring faith or deepening it, you'll find space to grow."
  },
  {
    icon: Sparkles,
    title: "Experience God",
    description: "Each week, we gather to worship, learn, and be encouraged. Lives are changed, hope is restored, and people leave stronger than they came."
  },
  {
    icon: Users,
    title: "Led with purpose",
    description: "NewDay is led by Dr. Simon Wallace, with a heart to see people grow, thrive, and walk confidently in their faith."
  },
  {
    icon: HandHeart,
    title: "You're invited",
    description: "No matter your background or story, there's a place for you here."
  }
];

export function LifeSection() {
  return (
    <section id="life" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <AnimateOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
            Life at NewDay
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            A community built on faith and love
          </h2>
        </AnimateOnScroll>

        {/* Features Grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto" staggerDelay={0.15}>
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <div className="group bg-card p-8 rounded-2xl border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <feature.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Community Image */}
        <AnimateOnScroll delay={0.2} className="mt-20">
          <div className="relative rounded-3xl overflow-hidden aspect-[21/9] max-w-6xl mx-auto">
            <Image 
              src="/images/community.jpg"
              alt="NewDay Community gathering together"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
