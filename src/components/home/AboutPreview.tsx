"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutPreview() {
  const reduced = useReducedMotion();

  return (
    <section id="about-section" className="section-padding-lg bg-[var(--color-white)] relative overflow-hidden">
      {/* Background ambient decorative orb */}
      <div
        className="absolute top-1/2 -right-24 w-[32rem] h-[32rem] rounded-full bg-[var(--color-primary)]/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container>
        <SectionHeading
          eyebrow="Our Story"
          title="About UVOKA"
          italicPhrase="UVOKA"
          subtitle="UVOKA was born from the belief that credibility deserves visibility—and the right brand can open doors no résumé ever will."
          align="left"
          className="mb-8 lg:mb-4"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column (6 cols): Editorial Company Story */}
          <motion.div
            initial={{ opacity: 0, x: reduced ? 0 : -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Founded by an alumnus of the Indian School of Business, UVOKA is a leading LinkedIn Personal branding agency helping executives, professionals and founders build unforgettable brands on LinkedIn. Our clientele ranges from C-level executives from Big4 companies to MBB Consultants to professionals like CAs and Lawyers, VCs and founders across industries like Fintech, risk management, real estate and B2B SaaS.


            </p>

            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            Our team of LinkedIn experts, content creators, and digital strategists work together to transform your professional presence into a powerful business asset. We've generated over 50 million organic views for our clients and helped them secure speaking engagements, publications and career opportunities.

            </p>
                        <p className="text-sm font-editorial text-[var(--color-text-secondary)] leading-relaxed">

"Let's craft a brand that speaks before you do."
</p>
        

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Button
                  href="/about"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="shadow-md"
                >
                 Reach Out To Us
                </Button>
              </MagneticButton>
              <Button href="/founder" variant="outline" size="md">
                Meet the Founder
              </Button>
            </div>
          </motion.div>

          {/* Right Column (6 cols): Full-Height Video Screen */}
          <motion.div
            initial={{ opacity: 0, x: reduced ? 0 : 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0.01 : 0.9, delay: reduced ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:h-full rounded-3xl bg-[var(--color-primary-dark)] flex items-center justify-center overflow-hidden group/video shadow-xl cursor-pointer">
              {/* Play Button */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-white text-[var(--color-primary)] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/video:scale-110">
                <Play className="w-6 h-6 fill-current ml-1" />
              </div>
            </div>

            {/* Parallax Container 2: Verified Awards Row */}
            {/* <div className="rounded-2xl border border-[var(--color-border)] bg-white/90 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[var(--color-gold)]" />
                  <span className="text-xs font-heading font-bold text-[var(--color-charcoal)] uppercase tracking-wider">
                    Industry Milestones & Recognition
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[var(--color-primary)] font-bold">
                  2023–2026
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AWARDS.slice(0, 2).map((awd, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[var(--color-ivory)]/40 border border-[var(--color-border)] flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 text-[var(--color-gold)] shadow-xs">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-[var(--color-charcoal)] line-clamp-1">
                        {awd.title}
                      </h5>
                      <span className="text-[10px] text-[var(--color-text-muted)] font-mono">
                        {awd.organization} • {awd.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
