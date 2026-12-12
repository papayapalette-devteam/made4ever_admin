import React, { useState } from "react";
import { Send, CheckCircle2, Mail, Globe } from "lucide-react";
import api from "../api";
import { showSuccessSwal, showErrorSwal } from "../utils/swal";
import MagneticButton from "../components/MagneticButton";

export default function Support() {
  const user = JSON.parse(localStorage.getItem("meet_user") || "{}");
  const [form, setForm] = useState({
    name: user?.fullName || "",
    phone: user?.phone || "",
    email: user?.email || "",
    topic: "Webinar Registration Support",
    message: "",
  });
  const [sent, setSent] = useState(false);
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
      await api.post("api/meet/contact", form);
      setSent(true);
      showSuccessSwal({
        title: "Inquiry Sent!",
        text: "Our Meet.Made4Ever coordinator will reach out shortly.",
      });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to send inquiry.";
      setError(msg);
      showErrorSwal({ title: "Submission Failed", text: msg });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-heading)] focus:border-[var(--color-primary)] focus:outline-none";

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 rounded-[2rem] border border-[var(--border-subtle)] bg-white p-7 sm:p-9 shadow-[var(--shadow-card)]">
        <h1 className="text-3xl font-bold text-[var(--text-heading)] mb-2">
          Support & Coordinator Help
        </h1>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          Need help with your profile or upcoming 1-to-1 / group webinar?
        </p>

        {sent ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              Inquiry Sent!
            </h2>
            <p className="text-sm text-[var(--text-body)]">
              Our Meet.Made4Ever coordinator will reach out shortly.
            </p>
            <MagneticButton variant="outline" onClick={() => setSent(false)}>
              Send Another Message
            </MagneticButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className={inputClass}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="tel"
                required
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className={inputClass}
              />
              <input
                type="email"
                required
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className={inputClass}
              />
            </div>
            <select
              name="topic"
              value={form.topic}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Webinar Registration Support">
                Webinar Registration Support
              </option>
              <option value="1-to-1 Webinar Request">
                1-to-1 Webinar Request
              </option>
              <option value="Profile Verification Help">
                Profile Verification Help
              </option>
              <option value="General Question">General Question</option>
            </select>
            <textarea
              rows={4}
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className={inputClass}
            />
            {error && (
              <p className="text-xs font-semibold text-red-600">{error}</p>
            )}
            <MagneticButton type="submit" disabled={loading} className="w-full">
              <Send className="h-4 w-4" />
              {loading ? "Sending..." : "Send Message"}
            </MagneticButton>
          </form>
        )}
      </div>

      <div className="lg:col-span-5 rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-7 space-y-4 h-fit">
        <h2 className="text-2xl font-bold text-[var(--text-heading)]">
          Direct Contact
        </h2>
        <a
          href="mailto:meet@made4ever.in"
          className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-primary)]"
        >
          <Mail className="h-4 w-4" /> meet@made4ever.in
        </a>
        <a
          href="https://meet.made4ever.in"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-primary)]"
        >
          <Globe className="h-4 w-4" /> www.meet.made4ever.in
        </a>
      </div>
    </div>
  );
}
