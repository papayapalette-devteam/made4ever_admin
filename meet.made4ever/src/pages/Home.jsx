import React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Clock,
  Wallet,
  Scale,
  HeartCrack,
  Compass,
  CheckCircle2,
  Sparkles,
  Users,
  Video,
  CalendarDays,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Mail,
  Globe,
  IndianRupee,
} from "lucide-react";
import {
  HERO_DATA,
  PROBLEMS,
  SOLUTION_DATA,
  JOURNEY_STEPS,
  WEBINAR_FORMAT_STATS,
  WHY_CHOOSE,
  VISION_POINTS,
  PRICING_DATA,
} from "../data/siteContent";
import MagneticButton from "../components/MagneticButton";
import CurtainReveal from "../components/CurtainReveal";
import FlipCard from "../components/FlipCard";
import WebinarSlider from "../components/WebinarSlider";
import FaqAccordion from "../components/FaqAccordion";

const PROBLEM_ICONS = [
  AlertCircle,
  Clock,
  Wallet,
  Scale,
  HeartCrack,
  Compass,
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section className="relative pattern-mandala border-b border-[var(--border-subtle)] bg-gradient-to-b from-[var(--bg-soft)]/70 via-[var(--bg-page)] to-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-4 py-1.5 text-xs font-semibold text-[var(--color-primary)] shadow-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                <span>{HERO_DATA.badge}</span>
              </motion.div>

              <CurtainReveal direction="left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--text-heading)]">
                  {HERO_DATA.title}
                </h1>
              </CurtainReveal>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display text-2xl sm:text-3xl italic font-semibold text-[var(--color-primary)]"
              >
                {HERO_DATA.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="text-base sm:text-lg leading-relaxed text-[var(--text-body)]"
              >
                {HERO_DATA.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-warm)] px-4 py-2.5 text-sm font-semibold text-[var(--text-heading)] border border-[var(--border-subtle)]"
              >
                <HeartHandshake className="h-4 w-4 text-[var(--color-primary)]" />
                <span>{HERO_DATA.tagline}</span>
              </motion.div>

              {/* Magnetic CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton to="/signup">
                  {HERO_DATA.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton to="/how-it-works" variant="outline">
                  {HERO_DATA.secondaryCta}
                </MagneticButton>
              </div>
            </div>

            {/* Right Visual Showcase with Split Curtain Reveal */}
            <div className="lg:col-span-6 relative">
              <CurtainReveal
                direction="split"
                className="rounded-[2rem] border border-[var(--border-strong)] bg-white p-3 shadow-[var(--shadow-elevated)]"
              >
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <motion.img
                    src={HERO_DATA.heroImage}
                    alt="Indian families connecting on Meet.Made4Ever online matchmaking webinar"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-[360px] sm:h-[460px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-semibold">
                        Live Group & 1-to-1 Webinars
                      </span>
                      <p className="mt-1.5 text-sm font-medium text-white/95">
                        50 Families • 25 Bride-Side & 25 Groom-Side
                      </p>
                    </div>
                    <span className="rounded-xl bg-white/95 px-3.5 py-2 text-xs font-bold text-[var(--color-primary)] shadow">
                      ₹1,500 / Family
                    </span>
                  </div>
                </div>
              </CurtainReveal>

              {/* Floating Couple Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.5 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
                className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -left-6 rounded-2xl border border-[var(--border-subtle)] bg-white/95 p-3.5 shadow-[var(--shadow-elevated)] backdrop-blur-md"
              >
                <div className="h-14 w-14 overflow-hidden rounded-xl shrink-0">
                  <img
                    src={HERO_DATA.coupleImage}
                    alt="Matched couple"
                    className="h-full w-full object-cover img-scale"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-secondary)]">
                    Target Readiness
                  </p>
                  <p className="font-display text-2xl font-bold text-[var(--text-heading)] leading-none">
                    80–85%
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Better-prepared meetings
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          1. THE PROBLEM (3D FLIP CARDS)
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <span className="inline-block rounded-full bg-[var(--bg-soft)] px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)]">
              1. The Problem
            </span>
            <CurtainReveal direction="left">
              <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)]">
                Why Does Finding the Right Match Have to Be So Difficult?
              </h2>
            </CurtainReveal>
            <p className="text-base sm:text-lg text-[var(--text-body)] leading-relaxed">
              Marriage is one of the most important decisions in life. Yet,
              finding the right partner has become a stressful and expensive
              journey for millions of Indian families. The traditional
              matchmaking process often creates more disappointment than
              meaningful connections.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROBLEMS.map((item, idx) => (
              <FlipCard
                key={item.title}
                index={idx}
                icon={PROBLEM_ICONS[idx % PROBLEM_ICONS.length]}
                badge={`Challenge 0${idx + 1}`}
                title={item.title}
                frontText={item.description}
                backTitle="Why Webinars Fix This"
                backText={item.detail}
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center font-display text-2xl sm:text-3xl italic font-semibold text-[var(--color-primary)]"
          >
            Isn't it time to change the way India finds life partners?
          </motion.p>
        </div>
      </section>

      {/* =====================================================
          2. OUR SOLUTION (CURTAIN REVEAL + TARGET METRIC)
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-soft)]/55 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <CurtainReveal
                direction="right"
                className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-3 shadow-[var(--shadow-elevated)]"
              >
                <div className="overflow-hidden rounded-[1.5rem]">
                  <motion.img
                    src={SOLUTION_DATA.image}
                    alt="Indian family connecting from home via online webinar"
                    initial={{ scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    whileHover={{ scale: 1.06 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-[360px] sm:h-[440px] w-full object-cover"
                  />
                </div>
              </CurtainReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
                2. {SOLUTION_DATA.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)] leading-tight">
                {SOLUTION_DATA.title}
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-body)]">
                {SOLUTION_DATA.description}
              </p>
              <p className="text-base font-medium text-[var(--text-heading)]">
                {SOLUTION_DATA.subDescription}
              </p>

              <ul className="space-y-3 pt-1">
                {SOLUTION_DATA.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-primary)] mt-0.5" />
                    <span className="text-sm sm:text-base text-[var(--text-body)]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              {/* 80-85% Target Callout */}
              <div className="rounded-2xl border border-[var(--border-strong)] bg-white p-5 shadow-[var(--shadow-card)]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="shrink-0 rounded-2xl bg-[var(--bg-soft)] px-5 py-3 text-center">
                    <span className="font-display text-4xl font-bold text-[var(--color-primary)]">
                      {SOLUTION_DATA.targetStat}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-[var(--text-heading)]">
                      {SOLUTION_DATA.targetTitle}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {SOLUTION_DATA.targetNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          3. WEBINAR CATEGORIES (ANIMATED SLIDER)
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-[var(--bg-soft)] px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)]">
                3. Webinar Categories
              </span>
              <CurtainReveal direction="left">
                <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)]">
                  The Right Community. The Right People. The Right Connection.
                </h2>
              </CurtainReveal>
              <p className="text-base text-[var(--text-body)]">
                Every family has different preferences, expectations, and
                requirements. That's why Meet.Made4Ever organizes dedicated
                group and 1-to-1 matchmaking webinars across specialized
                categories.
              </p>
            </div>
            <MagneticButton to="/webinars" variant="outline">
              View All Categories & 1-to-1
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <WebinarSlider />
        </div>
      </section>

      {/* =====================================================
          4. HOW DOES IT WORK? (5 SIMPLE STEPS)
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-warm)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3 mb-14">
            <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
              4. How Does It Work?
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)]">
              Your Matchmaking Journey in 5 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {JOURNEY_STEPS.map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="relative flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-full bg-[var(--color-primary)] px-3.5 py-1 text-xs font-bold text-white">
                      {s.step}
                    </span>
                    <span className="font-display text-3xl font-bold text-[var(--color-secondary)]/45">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-heading)] leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          5. OUR WEBINAR FORMAT
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3 mb-12">
            <span className="inline-block rounded-full bg-[var(--bg-soft)] px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)]">
              5. Our Webinar Format
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)]">
              Meaningful Connections. Organized Sessions.
            </h2>
            <p className="text-base text-[var(--text-body)]">
              Each webinar is designed to create a focused matchmaking
              environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEBINAR_FORMAT_STATS.map((stat, idx) => {
              const Icon = [Users, IndianRupee, Video, CalendarDays][idx % 4];
              return (
                <CurtainReveal
                  key={stat.label}
                  delay={idx * 0.08}
                  className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-7 text-center shadow-[var(--shadow-card)]"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-soft)] text-[var(--color-primary)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="font-display text-4xl sm:text-5xl font-bold text-[var(--color-primary)]">
                    {stat.value}
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-[var(--text-heading)]">
                    {stat.label}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    {stat.subtext}
                  </p>
                </CurtainReveal>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            Webinar capacity, interaction format, and scheduling will be
            communicated before registration.
          </p>
        </div>
      </section>

      {/* =====================================================
          6. WHY CHOOSE MEET.MADE4EVER?
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-soft)]/50 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
                6. Why Choose Meet.Made4Ever?
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)] leading-tight">
                A Smarter Matchmaking Experience for Modern Indian Families
              </h2>
              <CurtainReveal
                direction="split"
                className="rounded-[1.75rem] border border-[var(--border-subtle)] bg-white p-2.5 shadow-[var(--shadow-elevated)]"
              >
                <div className="overflow-hidden rounded-[1.25rem]">
                  <motion.img
                    src="/images/traditional-modern.jpg"
                    alt="Families interacting warmly on video conference"
                    initial={{ scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    whileHover={{ scale: 1.06 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-72 sm:h-80 w-full object-cover"
                  />
                </div>
              </CurtainReveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm ${
                    idx === WHY_CHOOSE.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-[var(--color-primary)] shrink-0" />
                    <h3 className="text-xl font-bold text-[var(--text-heading)]">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          7. OUR VISION + 8. PRICING
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Vision Card */}
            <div className="lg:col-span-7 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-8 sm:p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
                  7. Our Vision
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
                  From Traditional Matchmaking to Digital Family Connections
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-body)]">
                  For generations, Indian marriages have been built through family
                  networks, relatives, friends, and trusted community
                  connections. We believe technology should strengthen this
                  traditional system, not replace its values.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {VISION_POINTS.map((vp) => (
                    <div
                      key={vp}
                      className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[var(--text-heading)] border border-[var(--border-subtle)]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-secondary)] shrink-0" />
                      <span>{vp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-[var(--border-strong)] pt-4 font-display text-xl italic font-semibold text-[var(--color-primary)]">
                Our mission is simple: Make finding the right life partner
                easier, smarter, and more meaningful.
              </p>
            </div>

            {/* Pricing Card */}
            <div className="lg:col-span-5 rounded-[2rem] border-2 border-[var(--color-primary)] bg-white p-8 sm:p-10 shadow-[var(--shadow-elevated)] flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-[var(--bg-soft)] px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)]">
                  8. Simple & Transparent Pricing
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
                  {PRICING_DATA.title}
                </h2>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-5xl sm:text-6xl font-bold text-[var(--color-primary)]">
                    {PRICING_DATA.price}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-muted)]">
                    {PRICING_DATA.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {PRICING_DATA.included.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-[var(--text-body)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3">
                <MagneticButton to="/signup" className="w-full">
                  User Signup
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <p className="text-center text-xs text-[var(--text-muted)]">
                  {PRICING_DATA.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          9. FREQUENTLY ASKED QUESTIONS
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-soft)]/45 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
              9. Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)]">
              Everything Families Ask Before Joining
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* =====================================================
          10. FINAL CALL TO ACTION
      ===================================================== */}
      <section className="py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CurtainReveal
            direction="split"
            className="rounded-[2.25rem] border border-[var(--border-strong)] bg-gradient-to-br from-[var(--bg-soft)] via-white to-[var(--bg-gold-soft)] p-8 sm:p-14 shadow-[var(--shadow-elevated)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block rounded-full bg-[var(--color-primary)] px-4 py-1 text-xs font-bold tracking-widest uppercase text-white">
                  Join Meet.Made4Ever
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)] leading-tight">
                  Your Search for the Right Life Partner Starts Here.
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[var(--text-body)]">
                  Don't spend months arranging meetings that may never lead
                  anywhere. Meet families online. Discover compatibility. Build
                  meaningful connections. Let your next meeting be a
                  better-informed one.
                </p>
                <p className="font-display text-2xl italic font-semibold text-[var(--color-primary)]">
                  Meet Online. Match Better. Marry Happier.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton to="/signup">
                    User Signup
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[var(--text-heading)]">
                    <a
                      href="https://meet.made4ever.in"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)]"
                    >
                      <Globe className="h-4 w-4 text-[var(--color-primary)]" />
                      www.meet.made4ever.in
                    </a>
                    <a
                      href="mailto:meet@made4ever.in"
                      className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)]"
                    >
                      <Mail className="h-4 w-4 text-[var(--color-primary)]" />
                      meet@made4ever.in
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-white p-2 shadow-md">
                  <div className="overflow-hidden rounded-[1.35rem]">
                    <motion.img
                      src="/images/couple-match.jpg"
                      alt="Happy couple celebrating match on Meet.Made4Ever"
                      initial={{ scale: 1.08 }}
                      whileInView={{ scale: 1 }}
                      whileHover={{ scale: 1.06 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className="h-72 sm:h-80 w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </CurtainReveal>
        </div>
      </section>
    </div>
  );
}
