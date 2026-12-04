"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  ChevronDown,
  Crown,
  Info,
  Mail,
  MessagesSquare,
  Newspaper,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Target,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { LinkedInIcon } from "@/components/common/Icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CONTACT, FAQS } from "./leadGenData";

/* Save as: components/services/LinkedInLeadGeneration.tsx
   Plain, readable typography on purpose (no decorative italic font). */

const ease = [0.22, 1, 0.36, 1] as const;
const r = (href: string) => href as Route;

/* ---------------------------------------------------------------------
   Small helpers
   --------------------------------------------------------------------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduced ? 0 : 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        <span className="h-px w-8 bg-gold" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-body! text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">{intro}</p>
      )}
    </Reveal>
  );
}

const cardBase =
  "group rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_50px_-20px_rgba(82,33,102,0.3)]";

const iconTile =
  "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-primary-dark group-hover:text-white";

/* ---------------------------------------------------------------------
   Content (text is from your page document)
   --------------------------------------------------------------------- */
const HERO_STATS = [
  { value: "0", label: "Ads or bots" },
  { value: "100%", label: "Personalised outreach" },
  { value: "Weekly", label: "Pipeline tracking" },
];

const FUNNEL = [
  { title: "Ideal customer list", text: "Roles, industries and company sizes you want to reach" },
  { title: "Personalised connection", text: "A short note that shows we read their profile" },
  { title: "Conversation", text: "Helpful follow-ups that earn a reply, not a pitch" },
  { title: "Booked call", text: "Qualified conversations handed to you" },
];

const TRUST = [
  { k: "No ads", v: "Organic lead generation only" },
  { k: "Human-written", v: "Every message, personalised" },
  { k: "Weekly", v: "Tracking of replies and meetings" },
  { k: "Monthly", v: "Deep-dive and next steps" },
];

const WHO = [
  {
    icon: Rocket,
    title: "B2B founders",
    text: "Fill the pipeline before the sales team exists. Founder-led outreach still converts best when it is done well.",
  },
  {
    icon: Crown,
    title: "CEOs and CXOs",
    text: "Reach other decision-makers on your behalf with a brand that makes them want to reply.",
  },
  {
    icon: Briefcase,
    title: "Consultants and agencies",
    text: "Fintech, SaaS, real estate and consulting firms that win work through relationships and referrals.",
  },
];

const INCLUDED = [
  { icon: Target, title: "ICP building", text: "We define your ideal customer profile by role, industry, company size and trigger events." },
  { icon: UserCheck, title: "Profile as a landing page", text: "Your headline, About and Featured section rewritten so prospects who click through understand and trust you." },
  { icon: Send, title: "Personalised outreach", text: "Connection notes and follow-ups written for each prospect, sent by a person, not software." },
  { icon: Newspaper, title: "Authority content", text: "Posts that warm up your audience so outreach lands on a profile they already recognise." },
  { icon: MessagesSquare, title: "Conversation management", text: "We handle replies, nurture interested prospects and pass qualified conversations to you." },
  { icon: BarChart3, title: "Reporting", text: "Weekly tracking and a monthly deep-dive covering acceptance, replies and meetings booked." },
];

const METHOD_POINTS = [
  "No scraping bots, fake profiles or mass-blast tools",
  "Sensible daily limits to protect your account",
  "Every message references the prospect's real context",
  "Honest follow-ups, never pressure tactics",
];

const COMPLIANCE = [
  { tag: "Rules", title: "LinkedIn-compliant", text: "We follow platform limits and avoid automation shortcuts" },
  { tag: "People", title: "Human-written", text: "Messages are drafted and sent by our team, never by bots" },
  { tag: "Trust", title: "Brand-first", text: "Your profile and content back up every outreach message" },
];

const PROCESS = [
  { title: "Kickoff and ICP", text: "We learn your offer, your best past customers and who you want to reach, then agree on targets." },
  { title: "Profile and content warm-up", text: "Your profile is optimized and authority posts begin, so prospects see credibility when they click." },
  { title: "Prospect list build", text: "A focused list of decision-makers matched to your ICP, reviewed with you before outreach starts." },
  { title: "Outreach and conversations", text: "Personalised notes and follow-ups go out, and we manage replies until a meeting is ready." },
  { title: "Report and refine", text: "Weekly tracking and a monthly deep-dive show what is working so we can double down." },
];

const RESULTS = [
  { big: "Weekly", title: "Pipeline tracking", text: "Acceptance rate, reply rate and meetings booked" },
  { big: "Monthly", title: "Deep-dive report", text: "What worked, what to change and what comes next" },
  { big: "0", title: "Ads and bots", text: "Every conversation is earned organically" },
];

const PROOF = [
  { value: "Top 6%", label: "LinkedIn India (Favikon)" },
  { value: "Top 6%", label: "LinkedIn UAE (Favikon)" },
  { value: "Top 13%", label: "LinkedIn India (Favikon)" },
  { value: "Top 16%", label: "LinkedIn India (Favikon)" },
];

/* EDIT: point these at your real service pages */
const RELATED = [
  { title: "LinkedIn personal branding services", text: "Build a presence that leads, influences and lasts.", href: "/services/linkedin-personal-branding" },
  { title: "LinkedIn profile optimization services", text: "Headline, About, banner and Featured, rewritten in 24 hours.", href: "/services/linkedin-profile-optimization" },
  { title: "LinkedIn ghostwriting services", text: "Posts in your voice, approved in 15–20 minutes a week.", href: "/services/linkedin-ghostwriting" },
  { title: "LinkedIn company page branding", text: "A company page that supports your founder brand.", href: "/services/linkedin-company-page-branding" },
];

/* =====================================================================
   PAGE
   ===================================================================== */
export function LinkedInLeadGeneration() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  // the funnel in the hero lights up one step at a time
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % FUNNEL.length), 2400);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <main className="font-body">
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[var(--color-ivory)] to-[#f2eff5] pb-16 pt-28 md:pt-32 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full bg-primary-muted/20 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/15 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(82,33,102,0.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_50%,transparent_100%)]" />

        <Container className="relative">
          {/* breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-text-secondary">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={r("/")} className="hover:text-primary">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={r("/services")} className="hover:text-primary">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-charcoal">LinkedIn Lead Generation</li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_0.9fr] lg:gap-7">
            {/* text */}
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-primary/20  bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-sm" style={{ fontSize: "14px" }}>
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  LinkedIn Lead Generation Agency
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-6 font-body! text-4xl font-extrabold leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-[3.4rem]">
                  LinkedIn Lead Generation Agency for{" "}
                  <span className="relative inline-block text-primary">
                    B2B Founders
                    <span aria-hidden="true" className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-gold/70" />
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                  UVOKA&apos;s LinkedIn lead generation services combine a strong profile, authority content and
                  personalised outreach to start real conversations with your ideal customers. No ads, no bots,
                  no spray-and-pray messages.
                </p>
              </Reveal>
              <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/contact" variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                  Book a call
                </Button>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  See how it works
                </a>
              </Reveal>

              <Reveal delay={0.32}>
                <dl className="mt-10 grid max-w-lg grid-cols-3 rounded-[10px] border border-primary/15 bg-white/80 py-4 shadow-sm backdrop-blur">
                  {HERO_STATS.map((s, i) => (
                  <div key={s.label} className={`px-4 ${i > 0 ? "border-l border-primary/15" : ""} text-center` }>
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="font-body text-2xl font-extrabold text-primary sm:text-3xl">{s.value}</dd>
                      <p className="mt-1 text-[7px] font-semibold  tracking-[0.08em] text-text-secondary">{s.label}</p>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex items-center gap-2 text-sm text-text-secondary">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
                  Outreach written and sent by people, within LinkedIn&apos;s rules
                </p>
              </Reveal>
            </div>

            {/* funnel card */}
            <Reveal delay={0.2}>
              <div className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white/95 shadow-[0_40px_90px_-30px_rgba(82,33,102,0.4)] backdrop-blur-xl">
                {/* Dark upper title section */}
                <div className="flex flex-nowrap items-center justify-between gap-2 bg-gradient-to-r from-[var(--color-primary-dark)] to-[var(--color-bg-dark)] px-6 py-4 sm:px-8">
                  <h3 className="whitespace-nowrap font-body! text-sm! font-bold text-white! sm:text-base!">
                    Your outreach funnel
                  </h3>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Illustrative
                  </span>
                </div>

                {/* Light funnel steps body */}
                <div className="p-6 sm:p-8">
                  <ol className="relative space-y-3">
                    <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-primary/15" />
                    {FUNNEL.map((f, i) => {
                      const on = i === step;
                      return (
                        <li
                          key={f.title}
                          className={`relative flex items-start gap-4 rounded-[10px] border p-4 transition-all duration-500 ${
                            on
                              ? "border-primary/20 bg-primary/[0.06] shadow-[0_14px_36px_-18px_rgba(82,33,102,0.4)]"
                              : "border-transparent"
                          }`}
                        >
                          <span
                            className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-body text-sm font-bold text-white transition-all duration-500 ${
                              on ? "scale-110 bg-gradient-to-br from-primary to-primary-dark" : "bg-primary-muted"
                            }`}
                          >
                            0{i + 1}
                          </span>
                          <div>
                            <h4 className="font-body! text-base! font-bold! leading-snug text-[var(--color-charcoal)]!">
                              {f.title}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                              {f.text}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>

          {/* trust strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {TRUST.map((t, i) => (
              <Reveal key={t.k} delay={i * 0.06}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-[var(--color-border)] bg-white/80 p-4 backdrop-blur">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block font-body text-sm font-bold text-charcoal">{t.k}</span>
                    <span className="block text-xs leading-snug text-text-secondary">{t.v}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================ WHO IT'S FOR ============================ */}
      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHead
            eyebrow="Who it's for"
            title="LinkedIn lead generation for teams that sell high-value work"
            intro="Outreach works best when the buyer is on LinkedIn and each deal is worth the effort of a real conversation."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WHO.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={w.title} delay={i * 0.1}>
                  <div className={`${cardBase} h-full`}>
                    <span className={iconTile}><Icon className="h-6 w-6" /></span>
                    <h3 className="mt-5 font-body! text-xl font-bold text-charcoal">{w.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">{w.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ============================ WHAT'S INCLUDED ============================ */}
      <section className="bg-[var(--color-ivory)]/60 py-16 md:py-24">
        <Container>
          <SectionHead
            eyebrow="What's included"
            title="What our LinkedIn lead generation services include"
            intro="A complete system, from who you target to how results are reported."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((it, i) => {
              const Icon = it.icon;
              return (
                <Reveal key={it.title} delay={(i % 3) * 0.08}>
                  <div className={`${cardBase} h-full`}>
                    <div className="flex items-center justify-between">
                      <span className={iconTile}><Icon className="h-6 w-6" /></span>
                      <span className="font-body text-sm font-semibold text-gold">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 font-body! text-lg font-bold text-charcoal">{it.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">{it.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-10">
            <Button href="/contact" variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Book a call
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ============================ OUR METHOD ============================ */}
      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHead
                eyebrow="Our outreach method"
                title="Outreach that earns replies and protects your account"
                intro="Many LinkedIn lead generation agencies rely on automation tools that risk restrictions and read like spam. We do the opposite: fewer, better messages written for the person receiving them."
              />
              <Reveal delay={0.1}>
                <p className="mt-5 text-base leading-relaxed text-text-secondary">
                  Your account and your reputation stay safe because outreach follows LinkedIn&apos;s rules and stays human.
                </p>
                <ul className="mt-6 space-y-3">
                  {METHOD_POINTS.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] text-charcoal">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-dark via-primary to-bg-dark p-8 text-white shadow-[0_40px_90px_-30px_rgba(56,32,68,0.7)] sm:p-10">
                <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary-muted/30 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-gold">
                      <ShieldCheck className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-body! text-xl font-bold !text-white">Compliance, built in</h3>
                      <p className="text-sm !text-white/70">How we keep outreach safe and credible.</p>
                    </div>
                  </div>
                  <ul className="mt-7 space-y-5">
                    {COMPLIANCE.map((c) => (
                      <li key={c.title} className="flex gap-4 rounded-[10px] border border-white/15 bg-white/[0.07] p-4 backdrop-blur">
                        <span className="w-16 shrink-0 pt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">{c.tag}</span>
                        <span>
                          <span className="block font-body text-base font-bold !text-white">{c.title}</span>
                          <span className="mt-0.5 block text-sm leading-relaxed !text-white/75">{c.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============================ PROCESS ============================ */}
      <section id="how-it-works" className="scroll-mt-24 bg-[var(--color-ivory)]/60 py-16 md:py-24">
        <Container>
          <SectionHead
            center
            eyebrow="Our process"
            title="How our LinkedIn lead generation process works"
            intro="From kickoff to booked conversations in five steps."
          />
          <div role="list" className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:gap-6">
            <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-primary/20 lg:block" />
            {PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div role="listitem" className="relative flex gap-5 lg:block lg:text-center">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark font-body text-lg font-bold text-white shadow-[0_10px_24px_-8px_rgba(82,33,102,0.6)] lg:mx-auto">
                    {i + 1}
                  </span>
                  <div className="lg:mt-5">
                    <h3 className="font-body! text-lg font-bold text-charcoal">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button href="/contact" variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Book a call
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ============================ RESULTS ============================ */}
      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHead
            center
            eyebrow="Expected results"
            title="Results we measure and report"
            intro="We do not promise a fixed number of leads. Targets are agreed at kickoff, based on your ICP, offer and market."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {RESULTS.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-[var(--color-border)] bg-gradient-to-b from-white to-[var(--color-ivory)]/70 p-8 text-center shadow-sm">
                  <p className="bg-gradient-to-br from-primary to-primary-muted bg-clip-text font-body text-5xl font-extrabold text-transparent">
                    {x.big}
                  </p>
                  <h3 className="mt-3 font-body! text-lg font-bold text-charcoal">{x.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">{x.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Button href="/contact" variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Book a call
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ============================ PROOF ============================ */}
      <section className="bg-[var(--color-ivory)]/60 py-16 md:py-24">
        <Container>
          <SectionHead center eyebrow="Proof" title="Credibility that makes outreach work" />
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {PROOF.map((p, i) => (
              <Reveal key={`${p.value}-${i}`} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-[var(--color-border)] bg-white p-6 text-center shadow-sm">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gold/25 text-primary-dark">
                    <Award className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-body text-3xl font-extrabold text-primary">{p.value}</p>
                  <p className="mt-1 text-sm text-text-secondary">{p.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              href={r("/case-studies")}
              className="inline-flex items-center gap-2 border-b border-gold/70 pb-0.5 text-sm font-semibold text-primary transition-colors hover:border-primary"
            >
              Read client results <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* ============================ RELATED SERVICES ============================ */}
      <section className="bg-white py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="Related services" title="Pair it with these services" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <Link href={r(s.href)} className={`${cardBase} flex h-full flex-col`}>
                  <h3 className="font-body! text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-text-secondary">{s.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <p className="flex items-start gap-3 rounded-2xl border border-gold/50 bg-[var(--color-ivory)] p-5 text-[15px] leading-relaxed text-charcoal">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              Lead generation is available as part of our Complete Domination package or as a focused engagement.
              Book a call for a quote based on your target market.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="bg-[var(--color-ivory)]/60 py-16 md:py-24">
        <Container>
          <SectionHead center eyebrow="FAQ" title="Questions about LinkedIn lead generation" />
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="group rounded-2xl border border-[var(--color-border)] bg-white shadow-sm open:border-primary/30 open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-body text-base font-semibold text-charcoal marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-text-secondary">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================ FINAL CTA ============================ */}
      <section className="bg-white pb-20 pt-4 md:pb-28">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-primary-dark via-primary to-bg-dark px-6 py-14 text-center text-white shadow-[0_40px_90px_-30px_rgba(56,32,68,0.7)] sm:px-12 md:py-20">
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-muted/30 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
              <div aria-hidden="true" className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />

              <div className="relative mx-auto max-w-2xl">
                <h2 className="font-body! text-3xl font-bold leading-tight !text-white sm:text-4xl">
                  Ready to turn LinkedIn into a pipeline?
                </h2>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Button
                    href="/contact"
                    variant="gold"
                    size="lg"
                    icon={<ArrowRight className="h-4 w-4" />}
                  >
                    Book a call
                  </Button>
                  <Link
                    href={r("/services")}
                    className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    See packages
                  </Link>
                </div>

                <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm !text-white/85">
                  <li>
                    <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                      <LinkedInIcon className="h-4 w-4" /> LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-gold">
                      <Mail className="h-4 w-4" /> {CONTACT.email}
                    </a>
                  </li>
                  <li>
                    <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:text-gold">
                      <Phone className="h-4 w-4" /> {CONTACT.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}