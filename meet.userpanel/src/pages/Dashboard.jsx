import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  Video,
  HeartHandshake,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { PANEL_TIPS } from "../data/panelData";
import { getProfileCompletion } from "../utils/profileCompletion";
import CurtainReveal from "../components/CurtainReveal";
import FlipCard from "../components/FlipCard";
import WebinarSlider from "../components/WebinarSlider";
import MagneticButton from "../components/MagneticButton";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("meet_user") || "{}");
  const completion = getProfileCompletion(user);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <CurtainReveal
        direction="split"
        className="rounded-[2rem] border border-[var(--border-strong)] bg-gradient-to-br from-[var(--bg-soft)] via-white to-[var(--bg-gold-soft)] p-7 sm:p-10 shadow-[var(--shadow-elevated)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[var(--color-primary)] border border-[var(--border-subtle)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
              Meet.Made4Ever User Dashboard
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[var(--text-heading)]">
              Namaste, {user?.PersonalDetails?.Name || user?.fullName || "Member"}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
              {user?.isProfileCompleted
                ? "Your matrimonial profile is complete! Explore upcoming group and 1-to-1 webinars below."
                : "Complete your matrimonial profile so our matchmaking team can include your family in the right webinar sessions."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <MagneticButton to="/complete-profile">
              {user?.isProfileCompleted ? "Edit Profile" : "Complete Profile"}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/webinars" variant="outline">
              Explore Webinars
            </MagneticButton>
          </div>
        </div>
      </CurtainReveal>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Profile Status
            </span>
            {user?.isProfileCompleted ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-[var(--color-primary)]" />
            )}
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[var(--text-heading)]">
            {completion}%
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Webinar Format
            </span>
            <Video className="h-5 w-5 text-[var(--color-primary)]" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[var(--text-heading)] truncate">
            {user?.WebinarPreferences?.WebinarFormat || "Group + 1-to-1"}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Match Count
            </span>
            <HeartHandshake className="h-5 w-5 text-[var(--color-secondary)]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[var(--text-heading)]">
            {user?.MatchCount ?? 0}
          </p>
        </motion.div>
      </div>

      {/* Flip Cards */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
          Quick Guide for Families
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PANEL_TIPS.map((tip, idx) => (
            <FlipCard
              key={tip.title}
              index={idx}
              icon={[CheckCircle2, Video, HeartHandshake][idx]}
              badge={`Step 0${idx + 1}`}
              title={tip.title}
              frontText={tip.frontText}
              backTitle={tip.backTitle}
              backText={tip.backText}
            />
          ))}
        </div>
      </div>

      {/* Webinar Slider */}
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
          Upcoming Group & 1-to-1 Webinars
        </h2>
        <WebinarSlider />
      </div>
    </div>
  );
}
