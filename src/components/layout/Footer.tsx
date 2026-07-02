"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ChevronRight, Send, Globe, X, Link2, Camera } from "lucide-react";
import Container from "@/components/ui/Container";
import { SITE } from "@/lib/site-content";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Projects" },
  { href: "/contact", label: "Contact Us" },
];

const serviceLinks = [
  "Roof Replacement",
  "Roof Repair",
  "Roof Maintenance",
  "Gutter Installation",
  "Commercial Roofing",
];

const socialLinks = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: X,     href: "#", label: "X" },
  { icon: Link2, href: "#", label: "LinkedIn" },
  { icon: Camera, href: "#", label: "Instagram" },
];

function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex items-center rounded-full border border-brand-600/60 bg-white/5 pl-5 pr-1.5 py-1.5">
      <input
        type="email"
        required
        placeholder={submitted ? "Thanks — you're subscribed!" : "Email"}
        className="min-w-0 flex-1 bg-transparent text-sm text-paper placeholder:text-slate-400 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-paper transition-colors hover:bg-brand-500"
      >
        <Send size={15} />
      </button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy">
      {/* Main footer content */}
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-12">
          {/* Brand column */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <span className="font-display text-2xl font-bold">
                <span className="text-brand-600">A</span>
                <span className="text-paper">pex Roofing</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-300">
              {SITE.tagline} Licensed, insured, and serving {SITE.city} homeowners with dependable roofing since 2005.
            </p>

            {/* Social links */}
            <div className="mt-6 flex gap-2.5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-paper transition-colors hover:bg-brand-500"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="border-b-2 border-brand-600 pb-3 text-sm font-bold uppercase tracking-wide text-paper">
              Quick Links
            </p>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-paper"
                  >
                    <ChevronRight
                      size={13}
                      className="text-brand-500 transition-transform group-hover:translate-x-1"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="border-b-2 border-brand-600 pb-3 text-sm font-bold uppercase tracking-wide text-paper">
              Our Services
            </p>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((svc) => (
                <li key={svc}>
                  <Link
                    href="/services"
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-paper"
                  >
                    <ChevronRight
                      size={13}
                      className="text-brand-500 transition-transform group-hover:translate-x-1"
                    />
                    {svc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="border-b-2 border-brand-600 pb-3 text-sm font-bold uppercase tracking-wide text-paper">
              Newsletter
            </p>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Roofing tips and seasonal maintenance reminders — no spam, unsubscribe any time.
            </p>
            <NewsletterForm />

            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-500" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone size={15} className="mt-0.5 shrink-0 text-brand-500" />
                <a href={`tel:${SITE.phone}`} className="hover:text-paper">{SITE.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <Mail size={15} className="mt-0.5 shrink-0 text-brand-500" />
                <a href={`mailto:${SITE.email}`} className="hover:text-paper">{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row">
          <p>Copyright © {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</p>
          <p className="flex items-center gap-3">
            <a href="#" className="font-semibold text-slate-300 hover:text-paper">Terms &amp; Conditions</a>
            <span aria-hidden className="text-white/20">|</span>
            <a href="#" className="font-semibold text-slate-300 hover:text-paper">Privacy Policy</a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
