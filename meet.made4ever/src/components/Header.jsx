import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, UserPlus } from "lucide-react";
import { NAV_LINKS } from "../data/siteContent";
import MagneticButton from "./MagneticButton";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/88 backdrop-blur-md">
      {/* Subtle Top Announcement Bar */}
      <div className="bg-[var(--color-primary)] px-4 py-1.5 text-center text-xs font-medium text-white">
        <span>
          Meet Online. Connect Better. Meet with Confidence • Weekly Category Webinars — ₹1,500 / Family
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-soft)] border border-[var(--border-subtle)] overflow-hidden shadow-sm">
            <img
              src="/logo.png"
              alt="Meet.Made4Ever"
              className="h-9 w-9 object-contain img-scale"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-2xl font-bold tracking-tight text-[var(--text-heading)]">
                Meet.<span className="text-[var(--color-primary)]">Made4Ever</span>
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wider uppercase text-[var(--text-muted)]">
              Bridging Hearts, Building Families
            </p>
          </div>
        </Link>

        {/* Desktop Navigation (6 links) */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5 shadow-sm">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-body)] hover:text-[var(--color-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[var(--color-primary)] -z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <MagneticButton to="/signup" className="px-5 py-2.5 text-xs sm:text-sm">
              <UserPlus className="h-4 w-4" />
              User Signup
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--text-heading)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[var(--bg-soft)] text-[var(--color-primary)]"
                        : "text-[var(--text-body)] hover:bg-[var(--bg-warm)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <MagneticButton
                  to="/signup"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <UserPlus className="h-4 w-4" />
                  User Signup
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
