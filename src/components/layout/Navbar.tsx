"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, Mail, Phone, Globe, Link2, Camera } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/site-content";

const links = [
  { href: "/",         label: "Home"     },
  { href: "/services", label: "Services" },
  { href: "/about",    label: "About"    },
  { href: "/gallery",  label: "Gallery"  },
  { href: "/contact",  label: "Contact"  },
];

const socialLinks = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: X,     href: "#", label: "X" },
  { icon: Link2, href: "#", label: "LinkedIn" },
  { icon: Camera, href: "#", label: "Instagram" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /* close mobile menu on route change */
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header role="banner" className="sticky top-0 z-50 bg-navy">
      {/* Skip-to-main link for keyboard / screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-xl focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-paper"
      >
        Skip to main content
      </a>

      {/* Utility bar */}
      <div className="hidden border-b border-white/10 lg:block">
        <Container className="flex h-11 items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin size={13} className="text-brand-500" />
              {SITE.address}
            </span>
            <span className="flex items-center gap-2">
              <Mail size={13} className="text-brand-500" />
              {SITE.email}
            </span>
            <span className="flex items-center gap-2">
              <Phone size={13} className="text-brand-500" />
              {SITE.phone}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-paper transition-colors hover:bg-brand-500"
              >
                <Icon size={12} />
              </a>
            ))}
          </div>
        </Container>
      </div>

      {/* Main nav */}
      <Container className="flex h-20 items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${SITE.name} — home`}>
          <span className="font-display text-2xl font-bold">
            <span className="text-brand-600">A</span>
            <span className="text-paper">pex Roofing</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-bold transition-colors hover:text-brand-500 ${
                  active ? "text-brand-500" : "text-paper"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right action */}
        <div className="hidden md:block">
          <Button href="/contact" circle>
            Get Started
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-lg p-2 text-paper transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-navy md:hidden">
          <Container className="py-4">
            <nav aria-label="Mobile navigation" className="space-y-1">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-bold transition-colors hover:bg-white/10 ${
                      active ? "text-brand-500" : "text-paper"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
              <a
                href={`tel:${SITE.phone}`}
                className="flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-paper"
              >
                <Phone size={15} className="text-brand-500" />
                {SITE.phone}
              </a>
              <Button href="/contact" circle className="w-full justify-center">
                Get Started
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
