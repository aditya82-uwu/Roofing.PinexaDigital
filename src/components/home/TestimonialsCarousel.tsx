"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export default function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy">
      <img
        src="https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?auto=format&fit=crop&w=1200&q=80"
        alt="Roofing crew reviewing plans on site"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="relative flex min-h-100 flex-col justify-center px-8 py-14 sm:px-14">
        <Quote size={36} className="mb-5 text-brand-500" aria-hidden />
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-lg italic leading-8 text-slate-100 sm:text-xl"
          >
            &ldquo;{current.quote}&rdquo;
          </motion.p>
        </AnimatePresence>
        <div className="mt-7">
          <p className="text-sm font-bold text-paper">{current.name}</p>
          <p className="text-xs text-slate-400">{current.role}</p>
        </div>

        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
          aria-label="Next testimonial"
          className="absolute bottom-8 right-8 flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-paper transition-colors hover:bg-brand-500 sm:bottom-14 sm:right-14"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
