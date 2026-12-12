import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, ArrowRight, CheckCircle2 } from "lucide-react";
import api from "../api";
import { showSuccessSwal, showErrorSwal } from "../utils/swal";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    profileFor: "Self",
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      setLoading(true);
      setError("");
      await api.post("api/meet/signup", {
        profileFor: form.profileFor,
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        password: form.password,
        agreeTerms: true,
      });
      setDone(true);
      await showSuccessSwal({
        title: "Account Created!",
        text: "Your free account is ready. Please sign in to complete your profile.",
        confirmButtonText: "Go to Sign In",
      });
      navigate("/signin");
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Signup failed.";
      setError(msg);
      showErrorSwal({ title: "Signup Failed", text: msg });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-heading)] focus:border-[var(--color-primary)] focus:outline-none";

  return (
    <div className="min-h-screen pattern-mandala bg-[var(--bg-page)] flex items-center justify-center p-4 sm:p-8">
      <div className="mx-auto max-w-2xl w-full rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-10 shadow-[var(--shadow-elevated)]">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-soft)] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
            <UserPlus className="h-3.5 w-3.5" />
            100% Free User Signup
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
              Create Your Meet.Made4Ever Account
            </h1>
          </CurtainReveal>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Sign up first, then sign in to complete your matrimonial profile.
          </p>
        </div>

        {done ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              Account Created!
            </h2>
            <p className="text-sm text-[var(--text-body)]">
              Redirecting you to Sign In...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                name="profileFor"
                value={form.profileFor}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Self">Self</option>
                <option value="Daughter">Daughter (Bride)</option>
                <option value="Son">Son (Groom)</option>
                <option value="Sibling">Sibling</option>
                <option value="Relative">Relative</option>
              </select>
              <input
                type="text"
                required
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="tel"
                required
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Mobile / WhatsApp Number"
                className={inputClass}
              />
              <input
                type="email"
                required
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="password"
                required
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password (min 6 chars)"
                className={inputClass}
              />
              <input
                type="password"
                required
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className={inputClass}
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 border border-red-200">
                {error}
              </p>
            )}

            <MagneticButton type="submit" disabled={loading} className="w-full">
              {loading ? "Creating Account..." : "Sign Up Free"}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-[var(--text-body)]">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="font-semibold text-[var(--color-primary)] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
