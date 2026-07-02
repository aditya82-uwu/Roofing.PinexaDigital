import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { galleryImages } from "@/lib/site-content";
import { ArrowRight, CalendarDays } from "lucide-react";

export const metadata: Metadata = { title: "Project Gallery" };

const extraImages = [
  {
    caption: "Crew at Work",
    url: "https://images.unsplash.com/photo-1635424709870-cdc6e64f0e20?auto=format&fit=crop&w=800&q=80",
    wide: true,
  },
  {
    caption: "Mike Delgado, Founder",
    url: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80",
    wide: false,
  },
  {
    caption: "Jordan Ellis, Lead Estimator",
    url: "https://images.unsplash.com/photo-1543357644-160b53c087e8?auto=format&fit=crop&w=800&q=80",
    wide: false,
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-linear-to-br from-brand-50 via-white to-brand-50/30 py-20 sm:py-28">
        <Container className="text-center">
          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
              Recent Projects
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-tight text-navy sm:text-5xl">
              Roofs we&apos;ve{" "}
              <span className="text-brand-600">built and repaired</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-slate">
              A look at recent tear-offs, storm repairs, and installations
              from our crews across {"the metro"}.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* ── Main gallery grid ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img, i) => (
              <FadeIn key={img.caption} delay={i * 0.07}>
                <div className="group overflow-hidden rounded-2xl shadow-sm">
                  <div className="relative overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-sm font-semibold text-paper">{img.caption}</p>
                    </div>
                  </div>
                  <div className="border border-t-0 border-slate/10 rounded-b-2xl bg-white px-4 py-3">
                    <p className="text-sm font-medium text-navy">{img.caption}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Wide + portrait mix */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {extraImages.map((img, i) => (
              <FadeIn
                key={img.caption}
                delay={i * 0.08}
                className={img.wide ? "sm:col-span-2" : ""}
              >
                <div className="group overflow-hidden rounded-2xl shadow-sm">
                  <div className="relative overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-sm font-semibold text-paper">{img.caption}</p>
                    </div>
                  </div>
                  <div className="border border-t-0 border-slate/10 rounded-b-2xl bg-white px-4 py-3">
                    <p className="text-sm font-medium text-navy">{img.caption}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Get an estimate CTA ── */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-navy p-10 shadow-xl lg:grid-cols-[1fr_auto]">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-300">
                  Like What You See?
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold uppercase text-paper sm:text-3xl">
                  Get a free, no-obligation estimate for your roof.
                </h2>
                <p className="mt-2 text-sm text-brand-100/70">
                  Same-week appointments available. Licensed & insured crews.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  href="/contact"
                  className="bg-white text-navy hover:bg-brand-50 hover:text-brand-700"
                >
                  <CalendarDays size={16} />
                  Get a Free Quote
                </Button>
                <Button
                  href="/about"
                  className="border border-white/20 bg-transparent text-paper hover:bg-white/10"
                >
                  About Our Crew
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
