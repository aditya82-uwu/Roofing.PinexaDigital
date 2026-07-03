import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import HeroSection from "@/components/home/HeroSection";
import TrustVideoCTA from "@/components/home/TrustVideoCTA";
import {
  SITE,
  featureStrip,
  aboutPoints,
  homeServicesGrid,
  whyChoosePointsGrid,
  brandLogos,
  projects,
  trustPoints,
  testimonials,
  blogPosts,
} from "@/lib/site-content";
import {
  Home as HomeIcon,
  Wrench,
  RefreshCw,
  ShieldCheck,
  Droplets,
  PaintBucket,
  Sun,
  HardHat,
  ClipboardCheck,
  Target,
  ArrowRight,
  Check,
  Star,
  Quote,
  CalendarDays,
  Link as LinkIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: `${SITE.name} — Roofing Contractor in ${SITE.city}`,
  description: SITE.tagline,
};

const featureIconMap: Record<string, React.ElementType> = {
  home: HomeIcon,
  "hard-hat": HardHat,
  "clipboard-check": ClipboardCheck,
};

const serviceIconMap: Record<string, React.ElementType> = {
  home: HomeIcon,
  wrench: Wrench,
  refresh: RefreshCw,
  "shield-check": ShieldCheck,
  droplets: Droplets,
  bucket: PaintBucket,
  sun: Sun,
};

const whyChooseIconMap: Record<string, React.ElementType> = {
  home: HomeIcon,
  "shield-check": ShieldCheck,
  target: Target,
  "hard-hat": HardHat,
};

export default function Home() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <HeroSection />

      {/* ════════ FEATURE STRIP ════════ */}
      <section aria-label="Why homeowners choose us" className="border-b border-line bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 sm:grid-cols-3">
            {featureStrip.map((f, i) => {
              const Icon = featureIconMap[f.icon] ?? HomeIcon;
              return (
                <FadeIn key={f.title} delay={i * 0.08} className={i > 0 ? "sm:border-l sm:border-line sm:pl-8" : ""}>
                  <Icon size={34} strokeWidth={1.6} className="text-brand-500" />
                  <h3 className="mt-4 text-lg font-bold text-navy">
                    <Link href={f.href} className="hover:text-brand-600">{f.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate">{f.text}</p>
                  <Link href={f.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700">
                    Read More <ArrowRight size={13} />
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ════════ ABOUT ════════ */}
      <section aria-labelledby="about-heading" className="overflow-x-hidden bg-white py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <FadeIn direction="left">
              <div className="relative">
                <p aria-hidden className="pointer-events-none absolute left-0 top-8 -z-10 select-none font-display text-6xl font-extrabold uppercase text-navy/4 sm:text-8xl lg:text-9xl">
                  Roofing
                </p>
                <div className="overflow-hidden rounded-4xl">
                  <img
                    src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80"
                    alt="Roofer installing new shingles on a residential roof"
                    className="h-125 w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 flex flex-col items-center rounded-2xl bg-brand-600 px-7 py-6 text-center shadow-xl shadow-brand-600/30">
                  <p className="font-display text-4xl font-extrabold text-paper">98%</p>
                  <p className="mt-1 max-w-24 text-xs font-semibold leading-tight text-brand-50">Satisfied customers</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.1} className="lg:pl-6">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">About {SITE.name.replace(" Co.", "")}</p>
              <h2 id="about-heading" className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">
                Experienced &amp; quality roofing services provider
              </h2>
              <p className="mt-5 text-base leading-8 text-slate">
                {SITE.name} has spent nearly two decades protecting {SITE.city}
                {" "}homes and businesses with dependable roofing — from single
                repairs to full commercial systems, done by a crew that shows up
                on schedule and stands behind the work.
              </p>

              <ul className="mt-8 space-y-5">
                {aboutPoints.map((p) => (
                  <li key={p.title} className="flex items-start gap-4 border-t border-line pt-5 first:border-t-0 first:pt-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-brand-600">
                      <Check size={18} strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="font-bold text-navy">{p.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate">{p.subtext}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href="/about" circle>Discover more</Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ════════ SERVICES ════════ */}
      <section aria-labelledby="services-heading" className="bg-blush py-20 sm:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <FadeIn>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Our services</p>
              <h2 id="services-heading" className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">
                We&apos;re providing quality roofing services
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-base leading-8 text-slate">
                From single repairs to full replacements, our licensed crews
                cover residential and commercial roofs across {SITE.city}.
              </p>
            </FadeIn>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeServicesGrid.slice(0, 3).map((service, i) => {
              const Icon = serviceIconMap[service.icon] ?? HomeIcon;
              return (
                <FadeIn key={service.name} delay={i * 0.08}>
                  <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                    <img
                      src={projects[i % projects.length].image}
                      alt={service.name}
                      className="h-56 w-full object-cover"
                    />
                    <div className="p-7">
                      <div className="-mt-14 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-paper shadow-lg shadow-brand-600/25">
                        <Icon size={24} strokeWidth={1.8} />
                      </div>
                      <h3 className="text-lg font-bold text-navy">
                        <Link href="/services" className="hover:text-brand-600">{service.name}</Link>
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate">{service.description}</p>
                      <Link href="/services" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700">
                        Read More <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.2} className="mt-10 text-center">
            <Button href="/services" variant="secondary" circle>View All Services</Button>
          </FadeIn>
        </Container>
      </section>

      {/* ════════ WHY CHOOSE US ════════ */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-navy py-20 sm:py-28">
        <img
          src="https://images.unsplash.com/photo-1635424709961-f3a150459ad4?auto=format&fit=crop&w=1600&q=80"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <FadeIn direction="left">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-500">Why choose us</p>
              <h2 id="why-heading" className="mt-3 font-display text-4xl font-extrabold text-paper sm:text-5xl">
                Few reasons to choose our company
              </h2>
              <p className="mt-5 max-w-md text-base leading-8 text-slate-300">
                Straightforward pricing, factory-certified crews, and a
                workmanship warranty that actually means something.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {whyChoosePointsGrid.map((p) => {
                  const Icon = whyChooseIconMap[p.icon] ?? HomeIcon;
                  return (
                    <div key={p.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                      <Icon size={26} strokeWidth={1.6} className="shrink-0 text-brand-500" />
                      <p className="text-sm font-bold text-paper">{p.title}</p>
                    </div>
                  );
                })}
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              <div className="relative mx-auto max-w-sm">
                <div className="overflow-hidden rounded-4xl">
                  <img
                    src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=80"
                    alt="Mike Delgado, founder of Apex Roofing"
                    className="h-125 w-full object-cover"
                  />
                </div>
                <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 px-5 py-3 backdrop-blur-sm">
                  <p className="font-display text-lg font-bold text-navy">Mike Delgado</p>
                  <p className="text-xs text-slate">Founder, {SITE.name.replace(" Co.", "")}</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ════════ BRAND STRIP ════════ */}
      <section aria-label="Manufacturer certifications" className="border-b border-line bg-white py-10">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {brandLogos.map((name) => (
              <span key={name} className="font-display text-xl font-extrabold uppercase tracking-wide text-navy/25">
                {name}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* ════════ PROJECTS ════════ */}
      <section aria-labelledby="projects-heading" className="bg-white py-20 sm:py-28">
        <Container>
          <FadeIn className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Latest Projects</p>
            <h2 id="projects-heading" className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">
              Explore our latest projects<br />for your inspiration
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, i) => (
              <FadeIn key={project.title} delay={i * 0.07}>
                <div className="group relative overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <p className="text-base font-bold leading-tight text-paper">{project.title}</p>
                    <Link
                      href="/gallery"
                      aria-label={`View ${project.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-paper transition-transform hover:scale-105"
                    >
                      <LinkIcon size={15} />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ════════ TRUST / VIDEO CTA ════════ */}
      <TrustVideoCTA points={trustPoints} />

      {/* ════════ TESTIMONIALS ════════ */}
      <section aria-labelledby="testimonials-heading" className="bg-blush py-20 sm:py-28">
        <Container>
          <FadeIn className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Testimonials</p>
            <h2 id="testimonials-heading" className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">
              What they&apos;re talking about us
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-bold text-navy">{t.name}</p>
                      <p className="text-xs text-slate">{t.role}</p>
                    </div>
                  </div>
                  <Quote size={26} className="mt-5 text-brand-200" aria-hidden />
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate">{t.quote}</p>
                  <div className="mt-5 flex gap-1 border-t border-line pt-5" aria-label={`${t.rating} out of 5 stars`}>
                    {[...Array(t.rating)].map((_, s) => (
                      <Star key={s} size={14} className="fill-brand-500 text-brand-500" />
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ════════ BLOG ════════ */}
      <section aria-labelledby="blog-heading" className="bg-white py-20 sm:py-28">
        <Container>
          <FadeIn className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">News &amp; Updates</p>
            <h2 id="blog-heading" className="mt-3 font-display text-4xl font-extrabold text-navy sm:text-5xl">
              Stay updated with {SITE.name.replace(" Co.", "")}<br />news &amp; articles
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.title} delay={i * 0.08}>
                <article className="rounded-3xl bg-white shadow-sm">
                  <img src={post.image} alt={post.title} className="h-56 w-full rounded-t-3xl object-cover" />
                  <div className="p-7">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate">
                      <CalendarDays size={13} className="text-brand-500" />
                      {post.date}
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-navy leading-snug">
                      <Link href="/gallery" className="hover:text-brand-600">{post.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate">{post.excerpt}</p>
                    <Link href="/gallery" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700">
                      Read More <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* ════════ CTA BANNER ════════ */}
      <section aria-labelledby="cta-heading" className="bg-navy py-14">
        <Container>
          <FadeIn className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold uppercase tracking-widest text-brand-500">Quality roofing provider</p>
              <h2 id="cta-heading" className="mt-2 font-display text-3xl font-extrabold text-paper sm:text-4xl">
                Need roofing services?
              </h2>
            </div>
            <Button href="/contact" circle>Get Free Quote</Button>
          </FadeIn>
        </Container>
      </section>

    </>
  );
}
