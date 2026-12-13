import React from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  UserCheck,
  Eye,
  Video,
  HeartHandshake,
  MessageSquareHeart,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getProfileCompletion } from "../utils/profileCompletion";

const SIDEBAR_LINKS = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Complete Profile", path: "/complete-profile", icon: UserCheck },
  { label: "My Profile", path: "/my-profile", icon: Eye },
  { label: "Webinars", path: "/webinars", icon: Video },
  { label: "My Matches", path: "/matches", icon: HeartHandshake },
  { label: "Support & Help", path: "/support", icon: MessageSquareHeart },
];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();
  const [collapsed, setCollapsed] = React.useState(false);
  const user = JSON.parse(localStorage.getItem("meet_user") || "null");
  const completion = getProfileCompletion(user);

  const navContent = (
    <div
      className={`relative flex h-full flex-col justify-between bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] transition-all duration-200 ${
        collapsed ? "w-20 p-3" : "p-5"
      }`}
    >
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="hidden lg:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 h-7 w-7 rounded-full bg-white border border-[var(--border-subtle)] shadow-sm text-[var(--color-primary)] hover:bg-[var(--bg-soft)] transition"
        title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>
      <div>
        <div className="flex items-center justify-between pb-6 border-b border-[var(--border-subtle)]">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-soft)] border border-[var(--border-subtle)]">
              <img
                src="/logo.png"
                alt="Meet.Made4Ever"
                className="h-8 w-8 object-contain img-scale"
              />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-[var(--text-heading)]">
                Meet.<span className="text-[var(--color-primary)]">Made4Ever</span>
              </span>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                User Panel
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-soft)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 space-y-1.5">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-body)] hover:bg-[var(--bg-soft)] hover:text-[var(--color-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[var(--color-primary)] shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                {!collapsed && <span className="relative z-10">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {!collapsed && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-warm)] p-4 text-xs space-y-2">
        <div className="flex items-center justify-between font-semibold text-[var(--text-heading)]">
          <span>Profile Status</span>
          <span className="text-[var(--color-primary)]">
            {completion}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white">
          <div
            style={{ width: `${completion}%` }}
            className={`h-full rounded-full transition-all duration-500 ${
              completion === 100
                ? "bg-green-600"
                : "bg-[var(--color-primary)]"
            }`}
          />
        </div>
        <p className="text-[var(--text-muted)] leading-relaxed">
          {completion === 100
            ? "Your profile is ready for group & 1-to-1 webinars."
            : "Complete your profile to get matched with families."}
        </p>
      </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:block shrink-0 h-screen sticky top-0 transition-all duration-200 ${
          collapsed ? "w-20" : "w-68"
        }`}
      >
        {navContent}
      </aside>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 w-72 max-w-[85vw] h-full"
            >
              {navContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
