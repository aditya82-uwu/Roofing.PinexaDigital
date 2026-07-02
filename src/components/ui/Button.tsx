import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  /** Show the circular arrow badge at the trailing edge, matching the reference pill+circle CTA pattern. */
  circle?: boolean;
  className?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  circle = false,
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        /* base — min 44px touch target per Apple HIG / WCAG */
        "inline-flex min-h-11 items-center gap-2.5 rounded-full pl-6 pr-2.5 py-2.5 text-sm font-bold transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        !circle && "pr-6",
        variant === "primary"
          ? "bg-brand-600 text-paper shadow-md shadow-brand-600/25 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          : variant === "secondary"
          ? "border border-navy/15 bg-white text-navy shadow-sm hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 hover:shadow-md"
          : variant === "dark"
          ? "bg-navy text-paper shadow-md shadow-navy/25 hover:bg-black"
          : "text-brand-700 hover:bg-brand-50 hover:text-brand-800",
        className,
      )}
    >
      {children}
      {circle && (
        <span
          aria-hidden
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
            variant === "secondary" || variant === "ghost" ? "bg-brand-600 text-paper" : "bg-white text-brand-600",
          )}
        >
          <ArrowUpRight size={15} strokeWidth={2.5} />
        </span>
      )}
    </Link>
  );
}
