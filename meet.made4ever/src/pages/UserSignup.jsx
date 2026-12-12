import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  UserPlus,
  UserCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Heart,
  GraduationCap,
  Users,
} from "lucide-react";
import { WEBINAR_CATEGORIES } from "../data/siteContent";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

const PROFILE_SECTIONS = [
  { id: 1, title: "Personal Details", icon: UserCheck },
  { id: 2, title: "Family & Career", icon: GraduationCap },
  { id: 3, title: "Preferences & Webinar", icon: Heart },
];

export default function UserSignup() {
  const location = useLocation();
  const queryCategory =
    new URLSearchParams(location.search).get("category") || "";

  // stage: "signup" | "profile" | "completed"
  const [stage, setStage] = useState("signup");
  const [profileStep, setProfileStep] = useState(1);

  const [account, setAccount] = useState({
    profileFor: "Self",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: true,
  });

  const [accountError, setAccountError] = useState("");

  const [profile, setProfile] = useState({
    // Step 1: Personal
    gender: "Female",
    dob: "",
    age: "",
    height: "5'4\"",
    maritalStatus: "Unmarried",
    motherTongue: "Hindi",
    manglik: "No",
    diet: "Vegetarian",
    city: "",
    state: "",
    country: "India",
    // Step 2: Family & Career
    religion: "Hindu",
    communityCaste: "",
    highestEducation: "",
    occupation: "",
    annualIncome: "",
    familyType: "Nuclear",
    fatherOccupation: "",
    motherOccupation: "",
    // Step 3: Preferences & Webinar
    prefMinAge: "25",
    prefMaxAge: "32",
    prefCity: "",
    webinarFormat: "Both (Group + 1-to-1)",
    webinarCategory: queryCategory || WEBINAR_CATEGORIES[0].title,
    aboutYourself: "",
  });

  useEffect(() => {
    if (queryCategory) {
      setProfile((prev) => ({ ...prev, webinarCategory: queryCategory }));
    }
  }, [queryCategory]);

  const handleAccountChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAccount((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setAccountError("");
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (account.password.length < 6) {
      setAccountError("Password must be at least 6 characters.");
      return;
    }
    if (account.password !== account.confirmPassword) {
      setAccountError("Passwords do not match.");
      return;
    }
    setStage("profile");
    setProfileStep(1);
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (profileStep < 3) {
      setProfileStep((s) => s + 1);
      window.scrollTo({ top: 180, behavior: "smooth" });
      return;
    }
    setStage("completed");
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-heading)] focus:border-[var(--color-primary)] focus:outline-none";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5";

  return (
    <div>
      {/* Page Hero */}
      <section className="pattern-mandala border-b border-[var(--border-subtle)] bg-[var(--bg-soft)]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
            <UserPlus className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
            Free User Signup & Profile Creation
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              Create Your Account. Complete Your Profile.
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text-body)]">
            Account signup and completing your matrimonial profile is{" "}
            <strong className="text-[var(--color-primary)]">100% Free</strong>.
            Step 1: Sign up with your contact details. Step 2: Complete your
            profile and choose your preferred webinar category.
          </p>

          {/* 2-Stage Stepper */}
          <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 sm:gap-5">
            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border ${
                stage === "signup"
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-white text-[var(--color-primary)] border-[var(--color-primary)]"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>1. User Signup</span>
            </div>
            <div className="h-0.5 w-8 sm:w-14 bg-[var(--border-strong)]" />
            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border ${
                stage === "profile" || stage === "completed"
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-white text-[var(--text-muted)] border-[var(--border-subtle)]"
              }`}
            >
              <UserCheck className="h-4 w-4" />
              <span>2. Complete Profile</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {/* =========================================
                STAGE 1: USER SIGNUP FORM
            ========================================= */}
            {stage === "signup" && (
              <motion.div
                key="signup-stage"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <form
                  onSubmit={handleSignupSubmit}
                  className="lg:col-span-7 rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-10 shadow-[var(--shadow-elevated)] space-y-5"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-secondary)]">
                      Step 1 of 2
                    </span>
                    <h2 className="mt-1 text-3xl font-bold text-[var(--text-heading)]">
                      User Signup
                    </h2>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      Create your Meet.Made4Ever account first, then complete
                      your matrimonial profile in the next step.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Profile Creating For</label>
                      <select
                        name="profileFor"
                        value={account.profileFor}
                        onChange={handleAccountChange}
                        className={inputClass}
                      >
                        <option value="Self">Self</option>
                        <option value="Daughter">Daughter (Bride)</option>
                        <option value="Son">Son (Groom)</option>
                        <option value="Sibling">Brother / Sister</option>
                        <option value="Relative">Relative / Friend</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Full Name</label>
                      <input
                        type="text"
                        required
                        name="fullName"
                        value={account.fullName}
                        onChange={handleAccountChange}
                        placeholder="Enter full name"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Mobile / WhatsApp No.</label>
                      <input
                        type="tel"
                        required
                        name="phone"
                        value={account.phone}
                        onChange={handleAccountChange}
                        placeholder="+91 98XXXXXXXX"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Email Address</label>
                      <input
                        type="email"
                        required
                        name="email"
                        value={account.email}
                        onChange={handleAccountChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Create Password</label>
                      <input
                        type="password"
                        required
                        name="password"
                        value={account.password}
                        onChange={handleAccountChange}
                        placeholder="Minimum 6 characters"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Confirm Password</label>
                      <input
                        type="password"
                        required
                        name="confirmPassword"
                        value={account.confirmPassword}
                        onChange={handleAccountChange}
                        placeholder="Re-enter password"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {accountError && (
                    <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 border border-red-200">
                      {accountError}
                    </p>
                  )}

                  <label className="flex items-start gap-2.5 text-xs text-[var(--text-body)] cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      name="agreeTerms"
                      checked={account.agreeTerms}
                      onChange={handleAccountChange}
                      className="mt-0.5 accent-[var(--color-primary)]"
                    />
                    <span>
                      I confirm that the details entered are genuine and I agree
                      to participate respectfully in Meet.Made4Ever online
                      matchmaking sessions.
                    </span>
                  </label>

                  <MagneticButton type="submit" className="w-full">
                    Create Account & Complete Profile
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </form>

                {/* Right Guide */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-7 space-y-4">
                    <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                      Why Complete Your Profile?
                    </h3>
                    <ul className="space-y-3 text-sm text-[var(--text-body)]">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>
                          Helps our team match you to the right webinar group (50
                          families per standard session).
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>
                          Families review personal, family, and professional
                          details before 1-to-1 interaction.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>
                          Higher mutual readiness before planning offline
                          meetings.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 space-y-3 shadow-[var(--shadow-card)]">
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-primary)]">
                      <ShieldCheck className="h-5 w-5" />
                      <span>100% Free Signup & Profile Setup</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      User signup aur matrimonial profile creation bilkul{" "}
                      <strong>FREE</strong> hai. Webinar fee (₹1,500 per
                      family) sirf tab hoti hai jab aap kisi live webinar
                      session me seat book karte hain.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* =========================================
                STAGE 2: COMPLETE YOUR PROFILE (3 SUB-STEPS)
            ========================================= */}
            {stage === "profile" && (
              <motion.div
                key="profile-stage"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-10 shadow-[var(--shadow-elevated)]"
              >
                {/* Welcome Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 mb-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                      Account Created for {account.fullName}
                    </span>
                    <h2 className="mt-2 text-3xl font-bold text-[var(--text-heading)]">
                      Complete Your Matrimonial Profile
                    </h2>
                  </div>

                  {/* Section Pills */}
                  <div className="flex flex-wrap gap-2">
                    {PROFILE_SECTIONS.map((sec) => {
                      const Icon = sec.icon;
                      const active = profileStep === sec.id;
                      const done = profileStep > sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => setProfileStep(sec.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            active
                              ? "bg-[var(--color-primary)] text-white"
                              : done
                              ? "bg-[var(--bg-soft)] text-[var(--color-primary)] border border-[var(--color-primary)]"
                              : "bg-[var(--bg-warm)] text-[var(--text-muted)]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>
                            {sec.id}. {sec.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  {/* SUB-STEP 1: PERSONAL DETAILS */}
                  {profileStep === 1 && (
                    <div className="space-y-5">
                      <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                        Personal & Location Details
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelClass}>Gender</label>
                          <select
                            name="gender"
                            value={profile.gender}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="Female">Female (Bride)</option>
                            <option value="Male">Male (Groom)</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Date of Birth</label>
                          <input
                            type="date"
                            required
                            name="dob"
                            value={profile.dob}
                            onChange={handleProfileChange}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Age (Years)</label>
                          <input
                            type="number"
                            required
                            min="18"
                            max="75"
                            name="age"
                            value={profile.age}
                            onChange={handleProfileChange}
                            placeholder="e.g. 27"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelClass}>Height</label>
                          <input
                            type="text"
                            required
                            name="height"
                            value={profile.height}
                            onChange={handleProfileChange}
                            placeholder={`e.g. 5'6"`}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Marital Status</label>
                          <select
                            name="maritalStatus"
                            value={profile.maritalStatus}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="Unmarried">Unmarried</option>
                            <option value="Divorced">Divorced</option>
                            <option value="Widowed">Widowed / Widower</option>
                            <option value="Awaiting Divorce">Awaiting Divorce</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Mother Tongue</label>
                          <input
                            type="text"
                            required
                            name="motherTongue"
                            value={profile.motherTongue}
                            onChange={handleProfileChange}
                            placeholder="e.g. Hindi, Punjabi"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelClass}>Manglik</label>
                          <select
                            name="manglik"
                            value={profile.manglik}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="No">No</option>
                            <option value="Yes">Yes</option>
                            <option value="Partial / Anshik">Partial / Anshik</option>
                            <option value="Does Not Matter">Does Not Matter</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Dietary Preference</label>
                          <select
                            name="diet"
                            value={profile.diet}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="Vegetarian">Vegetarian</option>
                            <option value="Non-Vegetarian">Non-Vegetarian</option>
                            <option value="Eggetarian">Eggetarian</option>
                            <option value="Jain">Jain</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Country</label>
                          <input
                            type="text"
                            required
                            name="country"
                            value={profile.country}
                            onChange={handleProfileChange}
                            placeholder="India / NRI Country"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>City</label>
                          <input
                            type="text"
                            required
                            name="city"
                            value={profile.city}
                            onChange={handleProfileChange}
                            placeholder="e.g. New Delhi, Mumbai, Chandigarh"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>State</label>
                          <input
                            type="text"
                            required
                            name="state"
                            value={profile.state}
                            onChange={handleProfileChange}
                            placeholder="e.g. Delhi, Maharashtra, Punjab"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SUB-STEP 2: FAMILY & CAREER */}
                  {profileStep === 2 && (
                    <div className="space-y-5">
                      <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                        Community, Education & Family Background
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Religion</label>
                          <select
                            name="religion"
                            value={profile.religion}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="Hindu">Hindu</option>
                            <option value="Sikh">Sikh</option>
                            <option value="Jain">Jain</option>
                            <option value="Christian">Christian</option>
                            <option value="Muslim">Muslim</option>
                            <option value="Other / No Bar">Other / Caste No Bar</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Community / Caste</label>
                          <input
                            type="text"
                            required
                            name="communityCaste"
                            value={profile.communityCaste}
                            onChange={handleProfileChange}
                            placeholder="e.g. Arora, Khatri, Baniya, Caste No Bar"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelClass}>Highest Education</label>
                          <input
                            type="text"
                            required
                            name="highestEducation"
                            value={profile.highestEducation}
                            onChange={handleProfileChange}
                            placeholder="e.g. MBA, B.Tech, CA, MBBS"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Occupation / Profession</label>
                          <input
                            type="text"
                            required
                            name="occupation"
                            value={profile.occupation}
                            onChange={handleProfileChange}
                            placeholder="e.g. Software Engineer, Business"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Annual Income</label>
                          <select
                            name="annualIncome"
                            value={profile.annualIncome}
                            onChange={handleProfileChange}
                            required
                            className={inputClass}
                          >
                            <option value="">Select Income Range</option>
                            <option value="Up to ₹10 Lakh">Up to ₹10 Lakh</option>
                            <option value="₹10 Lakh – ₹20 Lakh">₹10 Lakh – ₹20 Lakh</option>
                            <option value="₹20 Lakh – ₹50 Lakh">₹20 Lakh – ₹50 Lakh</option>
                            <option value="₹50 Lakh – ₹95 Lakh">₹50 Lakh – ₹95 Lakh</option>
                            <option value="₹1 Crore – ₹5 Crore">₹1 Crore – ₹5 Crore</option>
                            <option value="Above ₹5 Crore (Elite)">Above ₹5 Crore (Elite)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelClass}>Family Type</label>
                          <select
                            name="familyType"
                            value={profile.familyType}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="Nuclear">Nuclear Family</option>
                            <option value="Joint">Joint Family</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Father's Occupation</label>
                          <input
                            type="text"
                            name="fatherOccupation"
                            value={profile.fatherOccupation}
                            onChange={handleProfileChange}
                            placeholder="e.g. Business / Govt Service"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Mother's Occupation</label>
                          <input
                            type="text"
                            name="motherOccupation"
                            value={profile.motherOccupation}
                            onChange={handleProfileChange}
                            placeholder="e.g. Homemaker / Educator"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SUB-STEP 3: PARTNER PREFERENCES & WEBINAR CATEGORY */}
                  {profileStep === 3 && (
                    <div className="space-y-5">
                      <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                        Partner Preferences & Webinar Selection
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={labelClass}>Preferred Min Age</label>
                          <input
                            type="number"
                            min="18"
                            max="75"
                            name="prefMinAge"
                            value={profile.prefMinAge}
                            onChange={handleProfileChange}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Preferred Max Age</label>
                          <input
                            type="number"
                            min="18"
                            max="75"
                            name="prefMaxAge"
                            value={profile.prefMaxAge}
                            onChange={handleProfileChange}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Preferred City / Region</label>
                          <input
                            type="text"
                            name="prefCity"
                            value={profile.prefCity}
                            onChange={handleProfileChange}
                            placeholder="e.g. Delhi NCR, Mumbai, Any"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>
                            Preferred Webinar Format
                          </label>
                          <select
                            name="webinarFormat"
                            value={profile.webinarFormat}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            <option value="Both (Group + 1-to-1)">
                              Both (Group + 1-to-1 Webinars)
                            </option>
                            <option value="1-to-1 Private Family Webinar">
                              1-to-1 Private Family Webinar
                            </option>
                            <option value="Group Category Webinar">
                              Group Category Webinar
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Preferred Webinar Category
                          </label>
                          <select
                            name="webinarCategory"
                            value={profile.webinarCategory}
                            onChange={handleProfileChange}
                            className={inputClass}
                          >
                            {WEBINAR_CATEGORIES.map((c) => (
                              <option key={c.id} value={c.title}>
                                {c.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>
                          About Candidate & Family Expectations
                        </label>
                        <textarea
                          rows={4}
                          name="aboutYourself"
                          value={profile.aboutYourself}
                          onChange={handleProfileChange}
                          placeholder="Briefly share lifestyle, family values, and what kind of life partner & family you are looking for..."
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}

                  {/* Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
                    {profileStep > 1 ? (
                      <button
                        type="button"
                        onClick={() => setProfileStep((s) => s - 1)}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-6 py-3 text-sm font-semibold text-[var(--text-heading)] hover:bg-[var(--bg-soft)] cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Previous
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setStage("signup")}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-6 py-3 text-sm font-semibold text-[var(--text-heading)] hover:bg-[var(--bg-soft)] cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Edit Account
                      </button>
                    )}

                    <MagneticButton type="submit">
                      {profileStep < 3
                        ? "Save & Continue"
                        : "Complete Free Profile"}
                      <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              </motion.div>
            )}

            {/* =========================================
                STAGE 3: COMPLETED CONFIRMATION
            ========================================= */}
            {stage === "completed" && (
              <motion.div
                key="completed-stage"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-[2rem] border border-[var(--border-strong)] bg-white p-8 sm:p-12 text-center shadow-[var(--shadow-elevated)] space-y-5"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-soft)] text-[var(--color-primary)]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <span className="inline-block rounded-full bg-[var(--bg-warm)] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  Free Signup & Profile Complete
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
                  Welcome to Meet.Made4Ever, {account.fullName}!
                </h2>
                <p className="mx-auto max-w-xl text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
                  Your free matrimonial profile ({profile.gender}, {profile.age}{" "}
                  yrs, {profile.city}) has been created with interest in{" "}
                  <strong>{profile.webinarCategory}</strong>. Our team will
                  reach out on <strong>{account.phone}</strong> and{" "}
                  <strong>{account.email}</strong> with upcoming webinar dates
                  and match updates.
                </p>

                <div className="mx-auto max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-left text-xs sm:text-sm">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                    <span className="text-[var(--text-muted)] block">Education & Work</span>
                    <strong className="text-[var(--text-heading)]">
                      {profile.highestEducation} • {profile.occupation}
                    </strong>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                    <span className="text-[var(--text-muted)] block">Community</span>
                    <strong className="text-[var(--text-heading)]">
                      {profile.religion} ({profile.communityCaste})
                    </strong>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                    <span className="text-[var(--text-muted)] block">Selected Webinar</span>
                    <strong className="text-[var(--color-primary)]">
                      {profile.webinarCategory}
                    </strong>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap justify-center gap-4">
                  <MagneticButton to="/webinars" variant="outline">
                    <Users className="h-4 w-4" />
                    Explore More Webinars
                  </MagneticButton>
                  <MagneticButton to="/">
                    Back to Home
                  </MagneticButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
