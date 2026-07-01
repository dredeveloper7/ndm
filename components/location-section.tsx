"use client";

import { MapPin, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll";

export function LocationSection() {
  return (
    <section id="location" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div>
            <AnimateOnScroll direction="left">
              <p className="text-primary-foreground/80 text-sm font-medium tracking-widest uppercase mb-4">
                Where to Find Us
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-balance">
                Come and visit us
              </h2>
            </AnimateOnScroll>
            
            <StaggerContainer className="space-y-8" staggerDelay={0.15}>
              <StaggerItem direction="left">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Location</h3>
                    <p className="text-primary-foreground/80 leading-relaxed">
                      Unit 5, 17 Argall Avenue<br />
                      Leyton<br />
                      London<br />
                      E10 7QE
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem direction="left">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Service Times</h3>
                    <p className="text-primary-foreground/80">
                      Sundays at 11:00am
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem direction="left">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Get in Touch</h3>
                    <p className="text-primary-foreground/80">
                      info@newdayministries.org
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>

            <AnimateOnScroll delay={0.5} direction="left">
              <div className="mt-10">
                <Button variant="secondary" size="lg">
                  Get Directions
                </Button>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Map */}
          <AnimateOnScroll direction="right" delay={0.2}>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-primary-foreground/10 flex items-center justify-center">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.8441461835693!2d-0.024686123714675714!3d51.56846050843566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761d45b42f70b3%3A0x9d1b3e2b2e7e4c8a!2sArgall%20Ave%2C%20Leyton%2C%20London!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-3xl"
                  title="NewDay Ministries Location"
                />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
