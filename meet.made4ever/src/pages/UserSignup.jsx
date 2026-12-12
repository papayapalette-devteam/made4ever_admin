import React, { useState } from "react";
import { UserPlus, ArrowRight, ShieldCheck, CheckCircle2, LogIn } from "lucide-react";
import api from "../api";
import { showSuccessSwal, showErrorSwal } from "../utils/swal";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

const getUserPanelSignInUrl = () => {
  if (import.meta.env.VITE_USER_PANEL_URL) {
    return `${import.meta.env.VITE_USER_PANEL_URL}/signin`;
  }
  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    return "http://localhost:5174/signin";
  }
  return "https://user.meet.made4ever.in/signin";
};

export default function UserSignup() {
  const [account, setAccount] = useState({
    profileFor: "Self",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: true,
  });

  const [submitting, setSubmitting] = useState(false);

  const handleAccountChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAccount((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (account.password.length < 6) {
      showErrorSwal({
        title: "Weak Password",
        text: "Password must be at least 6 characters.",
      });
      return;
    }
    if (account.password !== account.confirmPassword) {
      showErrorSwal({
        title: "Password Mismatch",
        text: "Password and Confirm Password do not match.",
      });
      return;
    }

    try {
      setSubmitting(true);
      await api.post("api/meet/signup", {
        profileFor: account.profileFor,
        fullName: account.fullName,
        email: account.email,
        phone: account.phone,
        password: account.password,
        agreeTerms: account.agreeTerms,
      });

      const result = await showSuccessSwal({
        title: "Account Created!",
        text: "Your free Meet.Made4Ever account is ready. Please sign in to the User Panel to complete your matrimonial profile.",
        confirmButtonText: "Go to Sign In",
      });

      if (result.isConfirmed) {
        window.location.href = getUserPanelSignInUrl();
      }
    } catch (err) {
      showErrorSwal({
        title: "Signup Failed",
        text:
          err.response?.data?.message ||
          err.message ||
          "Could not create account. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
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
            100% Free User Signup
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              Create Your Free Meet.Made4Ever Account
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text-body)]">
            Sign up free in seconds. After creating your account, sign in to the
            User Panel to complete your matrimonial profile and choose your
            group or 1-to-1 webinar.
          </p>
        </div>
      </section>

      {/* Signup Form + Guide */}
      <section className="py-14 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSignupSubmit}
            className="lg:col-span-7 rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-10 shadow-[var(--shadow-elevated)] space-y-5"
          >
            <div>
              <h2 className="text-3xl font-bold text-[var(--text-heading)]">
                User Signup
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Fill in your basic details to create your account.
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
                I confirm that the details entered are genuine and I agree to
                participate respectfully in Meet.Made4Ever online matchmaking
                sessions.
              </span>
            </label>

            <MagneticButton
              type="submit"
              disabled={submitting}
              className="w-full"
            >
              {submitting ? "Creating Account..." : "Sign Up Free"}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>

            <p className="text-center text-sm text-[var(--text-body)] pt-1">
              Already have an account?{" "}
              <a
                href={getUserPanelSignInUrl()}
                className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)] hover:underline"
              >
                <LogIn className="h-3.5 w-3.5" />
                Sign In to User Panel
              </a>
            </p>
          </form>

          {/* Right Guide */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-7 space-y-4">
              <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                What Happens Next?
              </h3>
              <ul className="space-y-3 text-sm text-[var(--text-body)]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <span>
                    <strong>Step 1:</strong> Create your free account here.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <span>
                    <strong>Step 2:</strong> Sign in to the{" "}
                    <strong>Meet.Made4Ever User Panel</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                  <span>
                    <strong>Step 3:</strong> Complete your full matrimonial
                    profile & select group or 1-to-1 webinars.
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
                Account signup aur profile creation bilkul{" "}
                <strong>FREE</strong> hai. Webinar fee (₹1,500 per family) sirf
                tab apply hoti hai jab aap kisi live webinar me seat book karte
                hain.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
