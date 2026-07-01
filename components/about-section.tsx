"use client";

import Image from "next/image";
import { AnimateOnScroll } from "./animate-on-scroll";

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Image */}
          <AnimateOnScroll direction="left" className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <Image 
                src="/images/pastor.jpeg"
                alt="Dr. Simon Wallace - Lead Pastor"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/10 rounded-full -z-10" />
          </AnimateOnScroll>

          {/* Content */}
          <AnimateOnScroll direction="right" delay={0.15}>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
              About NewDay
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Led with purpose, growing together
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                NewDay Ministries is a vibrant, multicultural church in the heart of Leyton, London. 
                We believe that everyone deserves a fresh start—a new day—where the past is forgotten 
                and the future is embraced with hope and faith.
              </p>
              <p>
                Under the leadership of Dr. Simon Wallace, our community has grown into a place where 
                real people encounter real faith and experience real growth. Whether you&apos;re taking 
                your first steps in faith or looking to deepen your walk with God, NewDay is here 
                for you.
              </p>
              <p>
                We&apos;re not just a church—we&apos;re a family. A place where you can worship freely, 
                learn practically, and belong completely.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-border">
              <p className="font-serif text-xl text-foreground font-medium">Dr. Simon Wallace</p>
              <p className="text-muted-foreground">Lead Pastor</p>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
