"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fallback image */}
      <div className="absolute inset-0">
        <Image
          src="/images/congregation.png"
          alt="NewDay Ministries congregation worshipping together"
          fill
          className="object-cover object-top"
          priority
          loading="eager"
        />
      </div>

      {/* Video background — place hero.mp4 in public/videos/ to activate */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/congregation.png"
        className="absolute inset-0 w-full h-full object-cover object-top z-[1]"
      >
        {/* Temp preview using Tab Church video — replace with your own before going live */}
        <source src="https://thetab.org.uk/wp-content/uploads/2025/05/homehero_3.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/75 via-black/55 to-black/80" />

      {/* Instagram link — top right */}
      <motion.a
        href="https://www.instagram.com/newdayministries_church"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="absolute top-24 right-6 z-20 flex items-center gap-2 text-white/70 hover:text-white transition-colors group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <Instagram className="w-5 h-5" />
        <span className="text-xs tracking-widest uppercase hidden sm:block">@newdayministries_church</span>
      </motion.a>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-28 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <Image
              src="/images/newday-logo.png"
              alt="NewDay Ministries"
              width={180}
              height={180}
              className="w-36 h-36 md:w-44 md:h-44 drop-shadow-2xl"
              priority
            />
          </motion.div>

          <motion.h1
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            NewDay Ministries
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl text-white/90 font-bold mb-10 font-serif"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
          >
            Where the past is forgotten and the future is embraced.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <Button
              size="lg"
              asChild
              className="text-base px-8 bg-accent text-accent-foreground hover:bg-accent/90 border-0"
            >
              <Link href="#visit">
                Plan Your Visit
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Service info strip */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-14 pt-8 border-t border-white/15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="text-center">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Sunday Service</p>
              <p className="text-white font-semibold text-lg">11:00am</p>
            </div>
            <div className="hidden sm:block w-px h-10 bg-white/15" />
            <div className="text-center">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Location</p>
              <p className="text-white font-semibold text-base leading-snug">
                Unit 5, 17 Argall Avenue<br />Leyton, London E10 7QE
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
