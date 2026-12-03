import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Database,
  FileText,
  Lock,
  UserCheck,
  RefreshCw,
  Mail,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "Privacy Policy | UVOKA",
  description:
    "At UVOKA, we value your privacy and are committed to protecting your personal information.",
  alternates: { canonical: "https://www.uvoka.in/privacy-policy" },
};

const glassCardClass =
  "rounded-2xl border border-white/15 bg-[var(--color-primary)]/25 p-6 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08]";

export default function PrivacyPolicyPage() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[var(--color-primary-dark)] via-[var(--color-bg-dark)] to-[var(--color-bg-dark)] py-16 md:py-24 text-white">
      {/* Subtle purple ambient glow orbs */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-[30rem] w-[30rem] rounded-full bg-[var(--color-primary)]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-24 h-[26rem] w-[26rem] rounded-full bg-[var(--color-primary-muted)]/20 blur-3xl"
        aria-hidden="true"
      />

      <Container size="narrow" className="relative z-10 space-y-10">
        {/* Glassmorphic Header Card */}
        <header className="rounded-3xl border border-white/15 bg-[var(--color-primary)]/30 p-8 sm:p-10 text-center backdrop-blur-xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90">
            <ShieldCheck className="h-3.5 w-3.5 text-white" />
            <span>Legal &amp; Governance</span>
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white! sm:text-5xl md:text-6xl">
            Privacy Policy
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/80! sm:text-lg">
            At UVOKA, we value your privacy and are committed to protecting your personal
            information.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="space-y-6">
          {/* Information We Collect */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <Database className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Information We Collect
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-white/80! sm:text-base">
              We collect information that you provide directly to us when you:
            </p>
            <ul className="space-y-2.5 pl-1 text-sm text-white/80 sm:text-base">
              {[
                "Contact us through our website",
                "Subscribe to our newsletter",
                "Request our services",
                "Interact with our social media accounts",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary-muted)] ring-2 ring-white/40"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* How We Use Your Information */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <FileText className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                How We Use Your Information
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-white/80! sm:text-base">
              We use the information we collect to:
            </p>
            <ul className="space-y-2.5 pl-1 text-sm text-white/80 sm:text-base">
              {[
                "Provide and improve our services",
                "Respond to your inquiries and requests",
                "Send you updates and marketing communications",
                "Analyze usage patterns to enhance user experience",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary-muted)] ring-2 ring-white/40"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Data Security */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <Lock className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Data Security
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/80! sm:text-base">
              We implement appropriate security measures to protect your personal information
              from unauthorized access, alteration, disclosure, or destruction. However, no
              method of transmission over the Internet or electronic storage is 100% secure,
              so we cannot guarantee absolute security.
            </p>
          </article>

          {/* Your Rights */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <UserCheck className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Your Rights
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-white/80! sm:text-base">
              You have certain rights regarding your personal information:
            </p>
            <ul className="space-y-2.5 pl-1 text-sm text-white/80 sm:text-base">
              {[
                "Access and receive a copy of your data",
                "Rectify inaccurate or incomplete information",
                "Request deletion of your personal data",
                "Object to or restrict processing of your data",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary-muted)] ring-2 ring-white/40"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Updates to This Policy */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <RefreshCw className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Updates to This Policy
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/80! sm:text-base">
              We may update this Privacy Policy from time to time to reflect changes in our
              practices or for legal, operational, or regulatory reasons. We will notify you of
              any material changes by posting the updated policy on our website.
            </p>
          </article>

          {/* Contact Us */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Contact Us
              </h3>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-white/80! sm:text-base">
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a
                href="mailto:srihita@uvoka.co.in"
                className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                srihita@uvoka.co.in
              </a>{" "}
              or call us at{" "}
              <a
                href="tel:+917702141838"
                className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                7702141838
              </a>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:srihita@uvoka.co.in"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white transition-all hover:bg-white/20 hover:border-white/35"
              >
                <Mail className="h-4 w-4" />
                <span>srihita@uvoka.co.in</span>
              </a>
              <a
                href="tel:+917702141838"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white transition-all hover:bg-white/20 hover:border-white/35"
              >
                <Phone className="h-4 w-4" />
                <span>7702141838</span>
              </a>
            </div>
          </article>
        </div>

        {/* Back to Home */}
        <div className="flex justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[var(--color-primary-muted)] hover:border-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
