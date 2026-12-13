import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Sparkles,
  CheckCircle2,
  Users,
  Video,
  ExternalLink,
} from "lucide-react";
import { WEBINAR_CATEGORIES } from "../data/panelData";
import api from "../api";
import {
  showSuccessSwal,
  showErrorSwal,
  showConfirmSwal,
} from "../utils/swal";
import WebinarSlider from "../components/WebinarSlider";
import MagneticButton from "../components/MagneticButton";

export default function Webinars() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("meet_user") || "{}")
  );
  const [groupWebinars, setGroupWebinars] = useState([]);
  const [webinarCredits, setWebinarCredits] = useState(user?.webinarCredits || 0);
  const [bookingId, setBookingId] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const [msg, setMsg] = useState("");

  const loadGroupWebinars = async () => {
    try {
      const [res, uRes] = await Promise.all([
        api.get("api/meet/group-webinars", {
          params: { userId: user?._id },
        }),
        user?._id ? api.get(`api/meet/user/${user._id}`).catch(() => null) : null,
      ]);
      setGroupWebinars(res.data?.data || []);
      if (uRes?.data?.user) {
        setWebinarCredits(uRes.data.user.webinarCredits || 0);
      }
    } catch (err) {
      console.error("Error loading group webinars:", err);
    }
  };

  useEffect(() => {
    loadGroupWebinars();
  }, [user?._id]);

  const handleBookWebinar = async (webinar) => {
    const useCredit = webinarCredits > 0;
    const confirm = await showConfirmSwal({
      title: useCredit ? "Book Using 1 Webinar Credit?" : "Book Group Webinar Seat?",
      text: useCredit
        ? `You have ${webinarCredits} Webinar Credit(s). Use 1 credit to join "${webinar.title}" for free?`
        : `Confirm registration for "${webinar.title}" (Fee: ₹${webinar.fee || 1500} per family).`,
      confirmButtonText: useCredit
        ? "Use 1 Credit & Book"
        : `Pay ₹${webinar.fee || 1500} & Book`,
    });
    if (!confirm.isConfirmed) return;

    try {
      setBookingId(webinar._id);
      if (!useCredit) {
        const payuRes = await api
          .post("api/payu/start-payment", {
            user_id: user._id,
            name: user?.fullName || "Meet User",
            email: user?.email || "",
            phone: user?.phone || "",
            plan_id: webinar._id,
            plan_name: webinar.title || "Meet Group Webinar",
            price: webinar.fee || 1500,
            credits: 1,
            validity: "1 Group Webinar",
          })
          .catch(() => null);

        if (payuRes?.data?.payuUrl && payuRes?.data?.params) {
          const form = document.createElement("form");
          form.method = "POST";
          form.action = payuRes.data.payuUrl;
          Object.entries(payuRes.data.params).forEach(([k, v]) => {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = k;
            input.value = v;
            form.appendChild(input);
          });
          document.body.appendChild(form);
          form.submit();
          return;
        }
      }

      await api.post(`api/meet/group-webinars/${webinar._id}/book`, {
        userId: user._id,
        paymentStatus: "Paid",
        useCredit,
      });
      await showSuccessSwal({
        title: "Seat Confirmed!",
        text: `You are registered for "${webinar.title}".`,
      });
      loadGroupWebinars();
    } catch (err) {
      showErrorSwal({
        title: "Booking Failed",
        text: err.response?.data?.message || "Could not book seat.",
      });
    } finally {
      setBookingId(null);
    }
  };

  const handleSelectWebinar = async (categoryTitle, id = null) => {
    if (!user?._id) return;
    try {
      setSavingId(id || categoryTitle);
      setMsg("");
      const res = await api.put(`api/meet/complete-profile/${user._id}`, {
        WebinarPreferences: {
          WebinarFormat:
            user?.WebinarPreferences?.WebinarFormat || "Both (Group + 1-to-1)",
          WebinarCategory: categoryTitle,
        },
      });
      if (res.data?.user) {
        setUser(res.data.user);
        localStorage.setItem("meet_user", JSON.stringify(res.data.user));
        setMsg(`Selected "${categoryTitle}" as your preferred webinar!`);
        showSuccessSwal({
          title: "Webinar Selected!",
          text: `"${categoryTitle}" has been saved to your profile.`,
        });
      }
    } catch (err) {
      showErrorSwal({
        title: "Could Not Update",
        text: err.response?.data?.message || "Please try again.",
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
          Group & 1-to-1 Matchmaking Webinars
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-body)] mt-1">
          Current Preference:{" "}
          <strong className="text-[var(--color-primary)]">
            {user?.WebinarPreferences?.WebinarCategory || "Not selected yet"}
          </strong>
        </p>
        {msg && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2 text-xs font-semibold text-green-700 border border-green-200">
            <CheckCircle2 className="h-4 w-4" /> {msg}
          </p>
        )}
      </div>

      <WebinarSlider onSelectCategory={(title) => handleSelectWebinar(title)} />

      {/* Upcoming Scheduled Group Webinars */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[var(--text-heading)]">
            Upcoming Scheduled Group Webinars
          </h2>
          <span className="text-xs font-semibold text-[var(--text-muted)]">
            50 Families per standard session • ₹1,500 / family
          </span>
        </div>

        {groupWebinars.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 text-sm text-[var(--text-muted)]">
            No scheduled group webinars published yet. Select your preferred
            category below so Admin can notify you when the next session opens.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupWebinars.map((w) => {
              const booked = Boolean(w.userBooking);
              const paid = w.userBooking?.paymentStatus === "Paid";
              return (
                <div
                  key={w._id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-card)] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                      {w.category}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--text-heading)]">
                      {w.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                      {w.date ? `${w.date} • ` : ""}
                      {w.scheduleText}
                    </p>
                    <p className="text-xs text-[var(--text-body)] flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                      {w.seatsLeft} seats left (out of {w.maxSeats})
                    </p>
                  </div>

                  {booked ? (
                    paid && w.webinarLink ? (
                      <MagneticButton href={w.webinarLink} className="w-full">
                        <Video className="h-4 w-4" />
                        Join Group Webinar
                        <ExternalLink className="h-3.5 w-3.5" />
                      </MagneticButton>
                    ) : (
                      <div className="rounded-full bg-green-50 py-2.5 text-center text-xs font-semibold text-green-700 border border-green-200">
                        Seat Confirmed • Link Coming Soon
                      </div>
                    )
                  ) : (
                    <MagneticButton
                      className="w-full"
                      disabled={bookingId === w._id || w.seatsLeft === 0}
                      onClick={() => handleBookWebinar(w)}
                    >
                      {w.seatsLeft === 0
                        ? "Session Full"
                        : bookingId === w._id
                        ? "Booking..."
                        : `Book Seat & Pay ₹${w.fee || 1500}`}
                    </MagneticButton>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WEBINAR_CATEGORIES.map((cat) => {
          const isSelected =
            user?.WebinarPreferences?.WebinarCategory === cat.title;
          return (
            <motion.div
              key={cat.id}
              whileHover={{ y: -5 }}
              className={`rounded-[var(--radius-card)] border overflow-hidden bg-white shadow-[var(--shadow-card)] flex flex-col justify-between ${
                isSelected
                  ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
                  : "border-[var(--border-subtle)]"
              }`}
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-[var(--bg-soft)]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover img-scale"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                    <Sparkles className="h-3 w-3 text-[var(--color-secondary)]" />
                    {cat.tag}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-secondary)]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{cat.schedule}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-[var(--text-heading)]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-body)]">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <MagneticButton
                  variant={isSelected ? "primary" : "outline"}
                  className="w-full"
                  disabled={savingId === cat.id}
                  onClick={() => handleSelectWebinar(cat.title, cat.id)}
                >
                  {isSelected
                    ? "Selected Webinar"
                    : savingId === cat.id
                    ? "Saving..."
                    : "Choose This Webinar"}
                </MagneticButton>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
