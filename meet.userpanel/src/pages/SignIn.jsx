import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, ArrowRight, Sparkles, Lock, Mail } from "lucide-react";
import api from "../api";
import { showSuccessSwal, showErrorSwal } from "../utils/swal";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

export default function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const res = await api.post("api/meet/login", form);
      const { token, user } = res.data;

      if (token) localStorage.setItem("meet_token", token);
      if (user) localStorage.setItem("meet_user", JSON.stringify(user));

      await showSuccessSwal({
        title: "Welcome Back!",
        text: user?.isProfileCompleted
          ? "Signed in successfully."
          : "Signed in! Please complete your matrimonial profile.",
        confirmButtonText: user?.isProfileCompleted ? "Go to Dashboard" : "Complete Profile",
      });

      if (user?.isProfileCompleted) {
        navigate("/dashboard");
      } else {
        navigate("/complete-profile");
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password.";
      setError(msg);
      showErrorSwal({ title: "Sign In Failed", text: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pattern-mandala bg-[var(--bg-page)] flex items-center justify-center p-4 sm:p-8">
      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Visual Showcase */}
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[var(--color-primary)] border border-[var(--border-subtle)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
            <span>Meet.Made4Ever — User Panel</span>
          </div>

          <CurtainReveal direction="left">
            <h1 className="text-4xl sm:text-5xl font-bold text-[var(--text-heading)] leading-tight">
              Sign In to Complete Your Profile & Join Webinars
            </h1>
          </CurtainReveal>

          <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
            Access your family's matrimonial profile, choose your preferred
            group or 1-to-1 webinar category, and track your matches.
          </p>

          <CurtainReveal
            direction="split"
            className="rounded-[1.75rem] border border-[var(--border-subtle)] bg-white p-2.5 shadow-[var(--shadow-elevated)]"
          >
            <div className="overflow-hidden rounded-[1.25rem]">
              <motion.img
                src="/images/couple-match.jpg"
                alt="Meet.Made4Ever"
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
                className="h-60 w-full object-cover"
              />
            </div>
          </CurtainReveal>
        </div>

        {/* Right Sign In Form */}
        <div className="lg:col-span-6 rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-10 shadow-[var(--shadow-elevated)]">
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-10 w-10 rounded-xl bg-[var(--bg-soft)] p-1 object-contain"
            />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
                User Sign In
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Bridging Hearts, Building Families
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                <input
                  type="email"
                  required
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] pl-10 pr-4 py-3 text-sm text-[var(--text-heading)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                <input
                  type="password"
                  required
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] pl-10 pr-4 py-3 text-sm text-[var(--text-heading)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 border border-red-200">
                {error}
              </p>
            )}

            <MagneticButton type="submit" disabled={loading} className="w-full">
              <LogIn className="h-4 w-4" />
              {loading ? "Signing In..." : "Sign In"}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--text-body)]">
            New to Meet.Made4Ever?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[var(--color-primary)] hover:underline"
            >
              Create Free Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
