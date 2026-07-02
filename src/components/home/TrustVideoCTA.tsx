"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Check } from "lucide-react";
import Container from "@/components/ui/Container";

export default function TrustVideoCTA({ points }: { points: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <section aria-labelledby="trust-heading" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <img
        src="https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?auto=format&fit=crop&w=1600&q=80"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Play company video"
              className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-600 text-paper shadow-lg shadow-brand-600/40"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-600/50" aria-hidden />
              <Play size={22} className="relative ml-1" fill="currentColor" />
            </button>
            <h2 id="trust-heading" className="font-display text-3xl font-extrabold text-paper sm:text-4xl">
              Hundreds of customers trust our company
            </h2>
          </div>

          <ul className="space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600/20 text-brand-500">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <p className="text-sm font-semibold text-slate-200">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex aspect-video w-full max-w-3xl items-center justify-center rounded-2xl bg-navy"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-paper hover:bg-white/20"
              >
                <X size={18} />
              </button>
              <p className="px-8 text-center text-sm text-slate-400">
                Company walkthrough video coming soon — check back after launch.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
