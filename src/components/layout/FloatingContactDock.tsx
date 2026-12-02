"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PHONE_E164 = "+917702141838";
const WHATSAPP_URL =
  "https://wa.me/917702141838?text=Hi%20UVOKA%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20LinkedIn%20branding%20services.";

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.141.328-.297.5-.141.172-.313.391-.438.516-.141.156-.297.313-.125.609.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.094 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438Z" />
    </svg>
  );
}

/**
 * Persistent bottom-right floating oval dock providing instant WhatsApp and phone call access across all public pages.
 */
export function FloatingContactDock() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <motion.aside
      aria-label="Quick contact actions"
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40"
    >
      <div className="flex flex-col items-center gap-2.5 rounded-full bg-[var(--color-white)]/95 backdrop-blur-xl border border-[var(--color-primary)]/15 p-2 shadow-[0_14px_40px_rgba(56,32,68,0.20)]">
        {/* WhatsApp Action Button */}
        <div className="relative group">
          {!reduced && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-emerald-500/40"
              animate={{ scale: [1, 1.38], opacity: [0.65, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with UVOKA on WhatsApp"
            whileHover={reduced ? undefined : { scale: 1.08 }}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#1dab62] text-[var(--color-white)] shadow-md hover:bg-emerald-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <WhatsAppIcon className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
          </motion.a>
          <span
            role="tooltip"
            className="pointer-events-none hidden sm:flex items-center whitespace-nowrap absolute right-full top-1/2 -translate-y-1/2 mr-3 rounded-full bg-[var(--color-primary-dark)] px-3 py-1.5 text-xs font-medium text-[var(--color-white)] shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
          >
            Chat on WhatsApp
          </span>
        </div>

        {/* Subtle Horizontal Divider inside Oval */}
        <span
          aria-hidden="true"
          className="h-px w-6 bg-[var(--color-primary)]/15"
        />

        {/* Direct Call Action Button */}
        <div className="relative group">
          {!reduced && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[var(--color-primary)]/35"
              animate={{ scale: [1, 1.38], opacity: [0.65, 0] }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          )}
          <motion.a
            href={`tel:${PHONE_E164}`}
            aria-label="Call UVOKA at +91 7702141838"
            whileHover={reduced ? undefined : { scale: 1.08 }}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-white)] shadow-md hover:bg-[var(--color-primary-dark)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <PhoneCall className="h-5 w-5" />
          </motion.a>
          <span
            role="tooltip"
            className="pointer-events-none hidden sm:flex items-center whitespace-nowrap absolute right-full top-1/2 -translate-y-1/2 mr-3 rounded-full bg-[var(--color-primary-dark)] px-3 py-1.5 text-xs font-medium text-[var(--color-white)] shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
          >
            Call +91 7702141838
          </span>
        </div>
      </div>
    </motion.aside>
  );
}
