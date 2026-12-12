import React from "react";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { PRICING_DATA } from "../data/siteContent";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";
import FaqAccordion from "../components/FaqAccordion";

export default function Pricing() {
  return (
    <div>
      <section className="pattern-mandala border-b border-[var(--border-subtle)] bg-[var(--bg-soft)]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
            Simple & Transparent Pricing
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              One Webinar. Multiple Opportunities. Better Connections.
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[var(--text-body)]">
            Save weeks of coordination and repeated travel expenses with one
            clear, family-friendly webinar registration.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Standard Registration Card */}
          <div className="lg:col-span-7 rounded-[2rem] border-2 border-[var(--color-primary)] bg-white p-8 sm:p-10 shadow-[var(--shadow-elevated)] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-soft)] px-4 py-1 text-xs font-bold text-[var(--color-primary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                <span>Recommended Family Pass</span>
              </div>
              <h2 className="mt-4 text-3xl font-bold text-[var(--text-heading)]">
                {PRICING_DATA.title}
              </h2>
              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="font-display text-6xl font-bold text-[var(--color-primary)]">
                  {PRICING_DATA.price}
                </span>
                <span className="text-sm font-semibold text-[var(--text-muted)]">
                  {PRICING_DATA.period}
                </span>
              </div>

              <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                What's Included
              </h3>
              <ul className="mt-3 space-y-3">
                {PRICING_DATA.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-body)]">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <MagneticButton to="/signup" className="w-full">
                User Signup <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <p className="text-xs text-center text-[var(--text-muted)]">
                {PRICING_DATA.note}
              </p>
            </div>
          </div>

          {/* Value Breakdown */}
          <div className="lg:col-span-5 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-8 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                Why Families Save With Online Webinars
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                A single traditional outstation or hospitality meeting can easily
                cost thousands of rupees and entire weekends without knowing
                compatibility beforehand.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="rounded-xl bg-white p-4 border border-[var(--border-subtle)]">
                  <strong className="block text-[var(--text-heading)]">
                    Standard Session Capacity
                  </strong>
                  <span className="text-[var(--text-muted)]">
                    50 families (25 bride-side + 25 groom-side) — larger special
                    events up to 250 families.
                  </span>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[var(--border-subtle)]">
                  <strong className="block text-[var(--text-heading)]">
                    Weekly Category Schedule
                  </strong>
                  <span className="text-[var(--text-muted)]">
                    11 community & lifestyle categories scheduled every week.
                  </span>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[var(--border-subtle)]">
                  <strong className="block text-[var(--text-heading)]">
                    No Hidden Travel Burden
                  </strong>
                  <span className="text-[var(--text-muted)]">
                    Connect from home before deciding on any offline family visit.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--bg-soft)]/45 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--text-heading)] mb-10">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
