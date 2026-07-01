"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimateOnScroll } from "./animate-on-scroll";

export function CTASection() {
  return (
    <section id="visit" className="relative py-32 md:py-40 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/community.jpg"
          alt="NewDay community"
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Video background — place cta.mp4 in public/videos/ to activate */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/community.jpg"
        className="absolute inset-0 w-full h-full object-cover object-center z-[1]"
      >
        <source src="/videos/cta.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[2] bg-black/70" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateOnScroll>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">
              Your New Day Starts Here
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-tight">
              Ready to take the next step?
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <p className="text-white/75 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              We&apos;d love to meet you. Whether you have questions about faith, want to find
              community, or simply need a fresh start — you&apos;re welcome here.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="text-base px-8 bg-accent text-accent-foreground hover:bg-accent/90 border-0"
              >
                <Link href="#location">
                  Plan Your Visit
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-base px-8 bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60"
              >
                <Link href="mailto:info@newdayministries.org">Contact Us</Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
