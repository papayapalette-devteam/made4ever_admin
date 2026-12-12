import React from "react";
import { Menu, LogOut, CheckCircle2, AlertCircle, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { showConfirmSwal } from "../utils/swal";
import { getProfileCompletion } from "../utils/profileCompletion";

export default function Header({ onToggleSidebar }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("meet_user") || "null");
  const completion = getProfileCompletion(user);

  const handleLogout = async () => {
    const result = await showConfirmSwal({
      title: "Logout?",
      text: "Are you sure you want to sign out of Meet.Made4Ever?",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Stay",
    });
    if (!result.isConfirmed) return;
    localStorage.removeItem("meet_token");
    localStorage.removeItem("meet_user");
    navigate("/signin");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle Sidebar"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-heading)] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2.5 lg:hidden">
            <img
              src="/logo.png"
              alt="Meet.Made4Ever"
              className="h-8 w-8 rounded-lg object-contain img-scale"
            />
            <span className="font-display text-xl font-bold text-[var(--text-heading)]">
              Meet.<span className="text-[var(--color-primary)]">Panel</span>
            </span>
          </Link>

          <div className="hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Meet.Made4Ever Family Portal
            </p>
            <h2 className="font-display text-xl font-bold text-[var(--text-heading)] leading-tight">
              Welcome, {user?.PersonalDetails?.Name || user?.fullName || "Member"}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/complete-profile"
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
              completion === 100
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-[var(--bg-soft)] text-[var(--color-primary)] border-[var(--border-strong)]"
            }`}
          >
            {completion === 100 ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Profile 100%</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-3.5 w-3.5" />
                <span>Complete Profile ({completion}%)</span>
              </>
            )}
          </Link>

          <Link
            to="/my-profile"
            className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-heading)] hover:border-[var(--color-primary)] transition"
          >
            <User className="h-4 w-4 text-[var(--color-primary)]" />
            <span className="hidden sm:inline">
              {user?.fullName || "Profile"}
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--bg-soft)] transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
