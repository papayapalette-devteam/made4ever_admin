import React, { useEffect, useState } from "react";
import { Edit, Building2, CheckCircle2, AlertCircle } from "lucide-react";
import api from "../api";
import MagneticButton from "../components/MagneticButton";

const SECTIONS = [
  { key: "PersonalDetails", label: "Personal Details" },
  { key: "ReligiousDetails", label: "Religious Details" },
  { key: "FamilyDetails", label: "Family Details" },
  { key: "EducationDetails", label: "Education & Career" },
  { key: "ContactDetails", label: "Contact Details" },
  { key: "PropertyDetails", label: "Property Details" },
  { key: "PartnerPrefrences", label: "Partner Preferences" },
  { key: "Upload", label: "Photos & Documents" },
  { key: "WebinarPreferences", label: "Webinar Preferences" },
];

const formatVal = (v) => {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (Array.isArray(v)) return v.length ? v.join(", ") : "—";
  if (typeof v === "object") {
    return (
      Object.entries(v)
        .filter(([, val]) => val !== undefined && val !== "")
        .map(([k, val]) => `${k}: ${val}`)
        .join(" | ") || "—"
    );
  }
  return String(v);
};

export default function MyProfile() {
  const localUser = JSON.parse(localStorage.getItem("meet_user") || "null");
  const [user, setUser] = useState(localUser);
  const [activeTab, setActiveTab] = useState("PersonalDetails");

  useEffect(() => {
    const fetchLatest = async () => {
      if (!localUser?._id) return;
      try {
        const res = await api.get(`api/meet/user/${localUser._id}`);
        if (res.data?.user) {
          setUser(res.data.user);
          localStorage.setItem("meet_user", JSON.stringify(res.data.user));
        }
      } catch (err) {
        console.error("Error loading profile:", err);
      }
    };
    fetchLatest();
  }, [localUser?._id]);

  const data = user?.[activeTab] || {};

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-6 sm:p-8 shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-[var(--text-heading)]">
              {user?.PersonalDetails?.Name || user?.fullName || "My Profile"}
            </h1>
            {user?.isProfileCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-0.5 text-xs font-semibold text-green-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Complete
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-soft)] px-3 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                <AlertCircle className="h-3.5 w-3.5" /> Incomplete
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            {user?.email} • {user?.phone} • Profile For: {user?.profileFor}
          </p>
        </div>

        <MagneticButton to="/complete-profile">
          <Edit className="h-4 w-4" />
          Edit / Complete Profile
        </MagneticButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 rounded-2xl border border-[var(--border-subtle)] bg-white p-4 space-y-1.5 h-fit">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActiveTab(s.key)}
              className={`w-full text-left rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                activeTab === s.key
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--text-body)] hover:bg-[var(--bg-soft)]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-9 rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] border-b border-[var(--border-subtle)] pb-3 mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            {SECTIONS.find((s) => s.key === activeTab)?.label}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeTab === "Upload" ? (
              <div className="col-span-full space-y-5">
                {data?.ProfilePhoto?.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
                      Profile Photo
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {data.ProfilePhoto.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt="Profile"
                          className="h-24 w-24 rounded-xl object-cover border border-[var(--border-subtle)]"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border-b border-[var(--border-subtle)] py-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
                      Identity Type
                    </span>
                    <span className="text-sm font-medium text-[var(--text-heading)]">
                      {data?.IdentityType || "—"}
                    </span>
                  </div>
                  <div className="border-b border-[var(--border-subtle)] py-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
                      Identity Number
                    </span>
                    <span className="text-sm font-medium text-[var(--text-heading)]">
                      {data?.IdentityNumber || "—"}
                    </span>
                  </div>
                </div>

                {data?.IdentityImage?.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
                      Identity Images
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {data.IdentityImage.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt="Identity"
                          className="h-24 w-24 rounded-xl object-cover border border-[var(--border-subtle)]"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {data?.Gallary?.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
                      Gallery
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {data.Gallary.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt="Gallery"
                          className="h-24 w-24 rounded-xl object-cover border border-[var(--border-subtle)]"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {data?.AudioVideo?.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] block mb-2">
                      Audio / Video
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {data.AudioVideo.map((url, i) => (
                        <video
                          key={i}
                          src={url}
                          controls
                          className="h-32 w-48 rounded-xl border border-[var(--border-subtle)]"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              Object.entries(data)
                .filter(([k]) => k !== "_id")
                .map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-col border-b border-[var(--border-subtle)] py-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </span>
                    <span className="text-sm font-medium text-[var(--text-heading)] mt-0.5">
                      {formatVal(value)}
                    </span>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
