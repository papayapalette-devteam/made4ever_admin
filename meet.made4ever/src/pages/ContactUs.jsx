import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Globe,
  Clock,
  MessageSquareHeart,
  CheckCircle2,
  Send,
  Users,
} from "lucide-react";
import api from "../api";
import { showSuccessSwal, showErrorSwal } from "../utils/swal";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "Webinar Registration Support",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErrorMsg("");
      await api.post("api/meet/contact", form);
      setSent(true);
      showSuccessSwal({
        title: "Inquiry Sent!",
        text: "Thank you for contacting Meet.Made4Ever. Our coordinator will reach out shortly.",
      });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Failed to send message. Please try again.";
      setErrorMsg(msg);
      showErrorSwal({ title: "Submission Failed", text: msg });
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
      {/* Header */}
      <section className="pattern-mandala border-b border-[var(--border-subtle)] bg-[var(--bg-soft)]/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
            <MessageSquareHeart className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
            Contact Meet.Made4Ever
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              We're Here to Help Your Family Connect
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text-body)]">
            Have questions about upcoming matchmaking webinars, category
            eligibility, or bureau partnerships? Reach out to the Meet.Made4Ever
            team directly.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-10 shadow-[var(--shadow-elevated)]">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-soft)] text-[var(--color-primary)]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="text-3xl font-bold text-[var(--text-heading)]">
                  Message Sent to Meet.Made4Ever!
                </h2>
                <p className="mx-auto max-w-md text-sm sm:text-base text-[var(--text-body)]">
                  Thank you, <strong>{form.name}</strong>. Our team has received
                  your message regarding <strong>{form.topic}</strong> and will
                  respond to <strong>{form.email}</strong> or{" "}
                  <strong>{form.phone}</strong> shortly.
                </p>
                <div className="pt-4">
                  <MagneticButton
                    variant="outline"
                    onClick={() => {
                      setSent(false);
                      setForm({
                        name: "",
                        phone: "",
                        email: "",
                        topic: "Webinar Registration Support",
                        message: "",
                      });
                    }}
                  >
                    Send Another Inquiry
                  </MagneticButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    Connect with the Meet.Made4Ever family support & webinar
                    coordination desk.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Your Full Name</label>
                    <input
                      type="text"
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="family@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Inquiry Topic</label>
                    <select
                      name="topic"
                      value={form.topic}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Webinar Registration Support">
                        Webinar Registration Support
                      </option>
                      <option value="Category & Eligibility Query">
                        Category & Eligibility Query
                      </option>
                      <option value="NRI / International Family Session">
                        NRI / International Family Session
                      </option>
                      <option value="Marriage Bureau Partnership">
                        Marriage Bureau Partnership
                      </option>
                      <option value="Premium Matchmaking Services">
                        Premium Matchmaking Services
                      </option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Your Message</label>
                  <textarea
                    rows={4}
                    required
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your question, preferred webinar category, or partnership details..."
                    className={inputClass}
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 border border-red-200">
                    {errorMsg}
                  </p>
                )}

                <MagneticButton type="submit" disabled={submitting} className="w-full">
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message to Meet.Made4Ever"}
                </MagneticButton>
              </form>
            )}
          </div>

          {/* Right Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-7 space-y-4">
              <h3 className="text-2xl font-bold text-[var(--text-heading)]">
                Meet.Made4Ever Support Desk
              </h3>
              <p className="text-sm text-[var(--text-body)] leading-relaxed">
                Bridging Hearts, Building Families — our coordinators guide
                families through profile setup, category selection, and live
                online webinar participation.
              </p>

              <div className="space-y-3 pt-2 text-sm">
                <a
                  href="mailto:meet@made4ever.in"
                  className="flex items-center gap-3 rounded-xl bg-white p-3.5 border border-[var(--border-subtle)] font-medium text-[var(--color-primary)] hover:border-[var(--color-primary)] transition"
                >
                  <Mail className="h-5 w-5 shrink-0" />
                  <span>meet@made4ever.in</span>
                </a>
                <a
                  href="https://meet.made4ever.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-white p-3.5 border border-[var(--border-subtle)] font-medium text-[var(--color-primary)] hover:border-[var(--color-primary)] transition"
                >
                  <Globe className="h-5 w-5 shrink-0" />
                  <span>www.meet.made4ever.in</span>
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 space-y-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--text-heading)]">
                <Clock className="h-5 w-5 text-[var(--color-primary)]" />
                <span>Weekly Webinar Schedule</span>
              </div>
              <p className="text-sm text-[var(--text-body)]">
                Category-wise matchmaking sessions run every week (50 families
                per standard session, larger events up to 250 families).
              </p>
              <div className="pt-2">
                <MagneticButton to="/signup" variant="outline" className="w-full">
                  <Users className="h-4 w-4" />
                  Go to User Signup
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
