import React from "react";
import { Link } from "react-router-dom";
import { Mail, Globe, Heart, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "../data/siteContent";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-warm)] text-[var(--text-body)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Meet.Made4Ever"
                className="h-10 w-10 rounded-lg bg-white p-1 border border-[var(--border-subtle)] object-contain img-scale"
              />
              <div>
                <span className="font-display text-2xl font-bold text-[var(--text-heading)]">
                  Meet.<span className="text-[var(--color-primary)]">Made4Ever</span>
                </span>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Bridging Hearts, Building Families
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-[var(--text-body)]">
              India's new online webinar-based matchmaking platform. Meet families
              online, understand values and expectations, and move forward with
              clarity and confidence.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--color-primary)] border border-[var(--border-subtle)]">
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>Meet Online. Match Better. Marry Happier.</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-xl font-bold text-[var(--text-heading)]">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 hover:text-[var(--color-primary)] transition"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Format & Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-xl font-bold text-[var(--text-heading)]">
              Connect With Us
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href="https://meet.made4ever.in"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-[var(--color-primary)] transition"
              >
                <Globe className="h-4 w-4 text-[var(--color-primary)]" />
                <span>www.meet.made4ever.in</span>
              </a>
              <a
                href="mailto:meet@made4ever.in"
                className="flex items-center gap-2.5 hover:text-[var(--color-primary)] transition"
              >
                <Mail className="h-4 w-4 text-[var(--color-primary)]" />
                <span>meet@made4ever.in</span>
              </a>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-white/80 p-4 text-xs leading-relaxed text-[var(--text-muted)]">
              <strong className="block text-[var(--text-heading)] mb-1">
                Standard Webinar Format
              </strong>
              50 Families per standard session (25 bride-side + 25 groom-side) •
              Weekly category-wise sessions • ₹1,500 per family.
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} Meet.Made4Ever. All rights reserved.
          </p>
          <p>
            Made for modern Indian families • Online Matrimonial Webinars
          </p>
        </div>
      </div>
    </footer>
  );
}
