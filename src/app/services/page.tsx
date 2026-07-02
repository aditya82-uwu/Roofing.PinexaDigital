import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { services } from "@/lib/site-content";
import {
  Home as HomeIcon,
  Wrench,
  CloudRain,
  ClipboardCheck,
  Droplets,
  Building2,
  ArrowRight,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

export const metadata: Metadata = { title: "Our Services" };

const serviceIconMap: Record<string, React.ElementType> = {
  home: HomeIcon,
  wrench: Wrench,
  "cloud-rain": CloudRain,
  "clipboard-check": ClipboardCheck,
  droplets: Droplets,
  building: Building2,
};

const serviceImages: Record<string, string> = {
  "Roof Replacement":
    "https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?auto=format&fit=crop&w=800&q=80",
  "Roof Repair":
    "https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?auto=format&fit=crop&w=800&q=80",
  "Storm & Hail Damage":
    "https://images.unsplash.com/photo-1673645652590-9d21295bf4ac?auto=format&fit=crop&w=800&q=80",
  "Roof Inspection":
    "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?auto=format&fit=crop&w=800&q=80",
  "Gutter Installation":
    "https://images.unsplash.com/photo-1635424824800-692767998d07?auto=format&fit=crop&w=800&q=80",
  "Commercial Roofing":
    "https://images.unsplash.com/photo-1587061633437-187ac80e8e7a?auto=format&fit=crop&w=800&q=80",
};

const serviceHighlights: Record<string, string[]> = {
  "Roof Replacement": [
    "Full tear-off and deck inspection",
    "Premium architectural shingle options",
    "25-year workmanship warranty",
    "Same-week scheduling available",
  ],
  "Roof Repair": [
    "Leak diagnosis and flashing repair",
    "Missing or wind-damaged shingle replacement",
    "Most repairs completed in one visit",
    "Transparent, itemized pricing",
  ],
  "Storm & Hail Damage": [
    "Free storm damage inspection",
    "Direct insurance adjuster coordination",
    "Emergency tarping within 24 hours",
    "Full documentation for your claim",
  ],
  "Roof Inspection": [
    "21-point structural & material check",
    "Photo-documented report",
    "Ideal before storm season or a home sale",
    "No-obligation written estimate",
  ],
  "Gutter Installation": [
    "Seamless aluminum gutters, custom-fit",
    "Downspout placement for proper drainage",
    "Gutter guard options available",
    "Protects siding and foundation",
  ],
  "Commercial Roofing": [
    "Flat & low-slope roofing systems",
    "TPO, EPDM, and modified bitumen options",
    "Scheduled maintenance programs",
    "Minimal disruption to operations",
  ],
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-linear-to-br from-brand-50 via-white to-brand-50/30 py-20 sm:py-28">
        <Container className="text-center">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              What We Offer
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-tight text-navy sm:text-5xl">
              Roofing services built{" "}
              <span className="text-brand-600">to handle anything</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate sm:text-lg">
              From emergency storm repairs to full commercial systems, we
              cover the full spectrum of roofing under one licensed, insured crew.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact">
                <CalendarDays size={16} />
                Get a Free Quote
              </Button>
              <Button href="/contact" variant="secondary">
                Contact Us
                <ArrowRight size={16} />
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ── Services Detail Grid ── */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="space-y-14">
            {services.map((service, i) => {
              const Icon = serviceIconMap[service.icon] ?? HomeIcon;
              const img = serviceImages[service.name];
              const highlights = serviceHighlights[service.name] ?? [];
              const isEven = i % 2 === 0;

              return (
                <FadeIn key={service.name} delay={0.05}>
                  <div
                    className={`grid items-center gap-10 overflow-hidden rounded-3xl border border-slate/10 bg-white shadow-sm lg:grid-cols-2 ${
                      isEven ? "" : "lg:*:first:order-2"
                    }`}
                  >
                    {/* Image */}
                    <div className="overflow-hidden">
                      {img ? (
                        <img
                          src={img}
                          alt={service.name}
                          className="h-72 w-full object-cover lg:h-full lg:min-h-80"
                        />
                      ) : (
                        <div className="flex h-72 items-center justify-center bg-brand-50 lg:h-full lg:min-h-80">
                          <Icon size={48} className="text-brand-200" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:p-10">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>
                      <h2 className="mt-5 font-display text-2xl font-semibold uppercase text-navy">
                        {service.name}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-slate">
                        {service.description}
                      </p>
                      <ul className="mt-6 space-y-2.5">
                        {highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-slate">
                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-500" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <Button href="/contact">
                          Book This Service
                          <ArrowRight size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="bg-linear-to-br from-brand-700 via-brand-600 to-brand-600 py-16">
        <Container className="text-center">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold uppercase text-paper sm:text-4xl">
              Not sure which service you need?
            </h2>
            <p className="mt-3 text-base text-brand-100/80">
              Our team will help you figure out the right fix. Call us or
              send a message — we&apos;ll get back to you the same day.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                href="/contact"
                className="bg-white text-brand-700 hover:bg-brand-50 hover:text-brand-800"
              >
                <CalendarDays size={16} />
                Get a Free Quote
              </Button>
              <Button
                href="/contact"
                className="border border-white/30 bg-transparent text-paper hover:bg-white/10"
              >
                Send Us a Message
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
