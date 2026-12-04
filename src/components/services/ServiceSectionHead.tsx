"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export interface ServiceSectionHeadProps {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  className?: string;
}

/**
 * Compact, DM Sans section heading tailored for service detail pages with smaller, balanced typography.
 */
export function ServiceSectionHead({
  eyebrow,
  title,
  intro,
  center = false,
  className,
}: ServiceSectionHeadProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn(center ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}
      initial={{ opacity: 0, y: reduced ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduced ? 0 : 0.6, ease }}
    >
      <p
        className={cn(
          "inline-flex items-center gap-2 font-body! text-[11px]! font-semibold uppercase tracking-[0.16em] text-[var(--color-primary)]!",
          center && "justify-center"
        )}
      >
        <span aria-hidden="true" className="h-px w-6 bg-[var(--color-primary)]/40" />
        {eyebrow}
      </p>

      <h2 className="mt-2.5 font-body! text-2xl! font-bold! leading-[1.2] tracking-tight text-[var(--color-charcoal)]! sm:text-[1.75rem]! lg:text-[2.5rem]!">
        {title}
      </h2>

      {intro && (
        <p className="mt-3 font-body! text-sm! leading-relaxed text-[var(--color-text-secondary)]! sm:text-[15px]!">
          {intro}
        </p>
      )}
    </motion.div>
  );
}
