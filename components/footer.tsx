import Link from "next/link";
import Image from "next/image";
import { Youtube, Instagram, Facebook } from "lucide-react";

const socialLinks = [
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "https://www.instagram.com/newdayministries_church", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/images/newday-logo.png"
                alt="NewDay Ministries"
                width={64}
                height={64}
                className="w-14 h-14"
              />
              <span className="font-serif text-xl font-semibold">NewDay Ministries</span>
            </div>
            <p className="text-background/70 leading-relaxed max-w-md mb-6">
              A multicultural church where the past is forgotten and the future is embraced.
              Real people. Real faith. Real growth.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                  <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {[
                { href: "#about", label: "About Us" },
                { href: "#life", label: "Life at NewDay" },
                { href: "#connect", label: "Connect" },
                { href: "#events", label: "Events" },
                { href: "#location", label: "Location" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block text-background/70 hover:text-background transition-colors text-sm"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-background/70 text-sm">
              <p>
                Unit 5, 17 Argall Avenue
                <br />
                Leyton, London E10 7QE
              </p>
              <p>Sundays · 11:00am</p>
              <p>
                <a
                  href="mailto:info@newdayministries.org"
                  className="hover:text-background transition-colors"
                >
                  info@newdayministries.org
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} NewDay Ministries. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-background/50 hover:text-background text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-background/50 hover:text-background text-sm transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
