import { Metadata } from "next";
import Link from "next/link";
import {
  Scale,
  CheckCircle2,
  Briefcase,
  ShieldCheck,
  AlertCircle,
  UserCheck,
  Ban,
  Mail,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "Terms of Service | UVOKA",
  description: "Please read these terms carefully before using our services.",
  alternates: { canonical: "https://www.uvoka.in/terms" },
};

const glassCardClass =
  "rounded-2xl border border-white/15 bg-[var(--color-primary)]/25 p-6 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08]";

export default function TermsPage() {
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
            <Scale className="h-3.5 w-3.5 text-white" />
            <span>Legal &amp; Governance</span>
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white! sm:text-5xl md:text-6xl">
            Terms of Service
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/80! sm:text-lg">
            Please read these terms carefully before using our services.
          </p>
        </header>

        {/* Terms Sections */}
        <div className="space-y-6">
          {/* Agreement to Terms */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Agreement to Terms
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/80! sm:text-base">
              By accessing or using our services, you agree to be bound by these Terms of
              Service. If you do not agree to these terms, please do not use our services. These
              terms apply to all visitors, users, and others who access or use our services.
            </p>
          </article>

          {/* Services */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Services
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-white/80! sm:text-base">
              UVOKA provides LinkedIn branding and marketing services including but not limited
              to:
            </p>
            <ul className="space-y-2.5 pl-1 text-sm text-white/80 sm:text-base">
              {[
                "Personal branding strategy and execution",
                "Company branding and positioning",
                "Lead generation campaigns",
                "Content creation and management",
                "Profile optimization and enhancement",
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

          {/* Intellectual Property */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Intellectual Property
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/80! sm:text-base">
              The service and all content, features, and functionality are owned by UVOKA and are
              protected by copyright, trademark, and other intellectual property laws. Our
              trademarks and trade dress may not be used in connection with any product or
              service without the prior written consent of UVOKA.
            </p>
          </article>

          {/* Limitations of Liability */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <AlertCircle className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Limitations of Liability
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/80! sm:text-base">
              In no event shall UVOKA, nor its directors, employees, partners, agents, suppliers,
              or affiliates, be liable for any indirect, incidental, special, consequential or
              punitive damages, including without limitation, loss of profits, data, use,
              goodwill, or other intangible losses, resulting from your access to or use of or
              inability to access or use the service.
            </p>
          </article>

          {/* User Responsibilities */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <UserCheck className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                User Responsibilities
              </h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-white/80! sm:text-base">
              When using our services, you agree to:
            </p>
            <ul className="space-y-2.5 pl-1 text-sm text-white/80 sm:text-base">
              {[
                "Provide accurate and complete information",
                "Maintain the security of your account",
                "Not use the service for any illegal purposes",
                "Comply with all applicable laws and regulations",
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

          {/* Termination */}
          <article className={glassCardClass}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <Ban className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-xl font-bold text-white! sm:text-2xl">
                Termination
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/80! sm:text-base">
              We may terminate or suspend your access to our services immediately, without prior
              notice or liability, for any reason whatsoever, including without limitation if you
              breach the Terms. Upon termination, your right to use the service will immediately
              cease.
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
              If you have any questions about these Terms, please contact us at{" "}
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
