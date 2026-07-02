import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { SITE, crew } from "@/lib/site-content";
import {
  ShieldCheck,
  Award,
  Users,
  Star,
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

export const metadata: Metadata = { title: "About Us" };

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    body: "Every crew follows strict OSHA-compliant safety protocols on every roof, every time — no shortcuts.",
  },
  {
    icon: Award,
    title: "Craftsmanship That Lasts",
    body: "Factory-certified installers hold every job to manufacturer standards, backed by a 25-year workmanship warranty.",
  },
  {
    icon: Users,
    title: "Straight Talk, No Pressure",
    body: "We give honest assessments and clear pricing upfront — no scare tactics, no surprise change orders.",
  },
  {
    icon: Star,
    title: "Continuous Training",
    body: "We invest in ongoing manufacturer certifications and modern equipment to keep raising our standard of work.",
  },
];

const milestones = [
  { year: "2005", event: "Apex Roofing Co. founded by Mike Delgado with a single crew truck" },
  { year: "2011", event: "Became a GAF Certified Contractor for premium shingle warranties" },
  { year: "2015", event: "Launched dedicated storm & insurance claims department" },
  { year: "2019", event: "Achieved BBB A+ accreditation and 1,000th roof milestone" },
  { year: "2024", event: "Opened commercial roofing division for flat and low-slope systems" },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-linear-to-br from-brand-50 via-white to-brand-50/30 py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn direction="left">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              About Us
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-tight text-navy sm:text-5xl">
              A crew that shows up{" "}
              <span className="text-brand-600">and stands behind it</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate">
              {SITE.name} was founded on a simple idea: homeowners deserve a
              roofer who answers the phone, shows up on schedule, and stands
              behind the work long after the last shingle is nailed down.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate">
              Today we serve homeowners and businesses across {SITE.city},
              from single repairs to full commercial roofing systems, with
              the same no-nonsense approach we started with nearly 20 years ago.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">
                <ArrowRight size={16} />
                Get a Free Quote
              </Button>
              <Button href="/services" variant="secondary">
                Our Services
              </Button>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="relative overflow-hidden rounded-4xl shadow-2xl shadow-navy/10">
              <img
                src="https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?auto=format&fit=crop&w=1200&q=80"
                alt="Apex Roofing crew working on a residential roof"
                className="h-96 w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-navy/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-200">
                  Our Mission
                </p>
                <p className="mt-1 text-sm font-semibold text-paper">
                  Protecting homes and businesses with roofs built to outlast the warranty.
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ── Stats strip ── */}
      <section className="border-y border-slate/10 bg-white py-10">
        <Container>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: "2005", label: "Year Founded" },
              { value: "3,400+", label: "Roofs Installed" },
              { value: "19 Yrs", label: "In Business" },
              { value: "98%", label: "Customer Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-navy">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Our Values ── */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <FadeIn className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Our Values
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-navy sm:text-4xl">
              What guides every crew on every roof
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <FadeIn key={v.title} delay={i * 0.08}>
                  <div className="rounded-2xl border border-slate/10 bg-white p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-navy">{v.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate">{v.body}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Timeline ── */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeIn direction="left">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Our History
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-navy sm:text-4xl">
              Nearly two decades on {SITE.city} rooftops
            </h2>
            <p className="mt-4 text-base leading-8 text-slate">
              From a single crew truck to a full-service roofing company, our
              growth has always been driven by one goal: dependable roofs for
              {" "}{SITE.city} families and businesses.
            </p>
            <div className="mt-8 overflow-hidden rounded-4xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?auto=format&fit=crop&w=800&q=80"
                alt="Roofer with a hammer working on a rooftop"
                className="h-56 w-full object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.1}>
            <div className="relative space-y-0 pl-6">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-slate/15" />
              {milestones.map((m) => (
                <div key={m.year} className="relative pb-8 last:pb-0">
                  <div className="absolute -left-5.25 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-paper shadow-md">
                    <CheckCircle2 size={13} />
                  </div>
                  <p className="pl-5 text-xs font-bold uppercase tracking-widest text-brand-600">
                    {m.year}
                  </p>
                  <p className="mt-1 pl-5 text-sm leading-7 text-navy font-medium">{m.event}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ── Team ── */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <FadeIn className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Meet the Crew
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-navy sm:text-4xl">
              The people behind every roof
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {crew.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-2xl border border-slate/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
                      {member.specialty}
                    </span>
                    <p className="mt-3 text-lg font-bold text-navy">{member.name}</p>
                    <p className="mt-1 text-sm text-slate">{member.role}</p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-slate">
                      <Clock size={12} className="text-brand-500" />
                      <span>{member.experience} experience</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="bg-linear-to-br from-brand-700 via-brand-600 to-brand-600 py-16">
        <Container className="text-center">
          <FadeIn>
            <h2 className="font-display text-3xl font-semibold uppercase text-paper sm:text-4xl">
              Ready to get your roof done right?
            </h2>
            <p className="mt-3 text-brand-100/80">
              Free inspections. Same-week appointments. Licensed & insured.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                href="/contact"
                className="bg-white text-brand-700 hover:bg-brand-50 hover:text-brand-800"
              >
                Get a Free Quote
              </Button>
              <Button
                href="/services"
                className="border border-white/30 bg-transparent text-paper hover:bg-white/10"
              >
                Explore Services
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
