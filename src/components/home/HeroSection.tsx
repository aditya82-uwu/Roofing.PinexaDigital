"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1600&q=80",
    subtitle: "Commercial & Residential",
    title: "Reliable Roofing & Fixing Services",
    text: "We provide a variety of roofing and maintenance services for all types of homes and businesses.",
  },
  {
    image: "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?auto=format&fit=crop&w=1600&q=80",
    subtitle: "Storm & Hail Damage",
    title: "Fast, Honest Emergency Repairs",
    text: "Free storm damage inspections and direct insurance claim support to get your roof restored fast.",
  },
  {
    image: "https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?auto=format&fit=crop&w=1600&q=80",
    subtitle: "Licensed & Insured",
    title: "Craftsmanship That Lasts Decades",
    text: "Factory-certified installers backed by a 25-year workmanship warranty on every roof we touch.",
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative h-140 overflow-hidden sm:h-160 lg:h-180">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img src={slide.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy/55" />
        </motion.div>
      </AnimatePresence>

      <Container className="relative flex h-full items-center">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-brand-500">{slide.subtitle}</p>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.15] text-paper sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-200">{slide.text}</p>
              <Link
                href="/about"
                className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-600 pl-7 pr-2.5 py-2.5 text-sm font-bold text-paper shadow-lg shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-500"
              >
                Discover more
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-600">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-brand-500" : "w-2 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
    </section>
  );
}
