import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Video,
  Send,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  GraduationCap,
  Briefcase,
  Calendar,
  ExternalLink,
} from "lucide-react";
import api from "../api";
import {
  showSuccessSwal,
  showErrorSwal,
  showConfirmSwal,
} from "../utils/swal";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

export default function Matches() {
  const user = JSON.parse(localStorage.getItem("meet_user") || "{}");
  const userId = user?._id;

  const [tab, setTab] = useState("find"); // "find" | "requests" | "webinars"
  const [loading, setLoading] = useState(true);
  const [matches, setMatches] = useState([]);
  const [sent, setSent] = useState([]);
  const [received, setReceived] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [minMatchFilter, setMinMatchFilter] = useState(0);
  const [webinarCredits, setWebinarCredits] = useState(user?.webinarCredits || 0);

  const loadAll = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const [mRes, rRes, uRes] = await Promise.all([
        api.get(`api/meet/find-matches/${userId}`),
        api.get(`api/meet/match-requests/${userId}`),
        api.get(`api/meet/user/${userId}`).catch(() => null),
      ]);
      setMatches(mRes.data?.matches || []);
      setSent(rRes.data?.sent || []);
      setReceived(rRes.data?.received || []);
      setAccepted(rRes.data?.accepted || []);
      if (uRes?.data?.user) {
        setWebinarCredits(uRes.data.user.webinarCredits || 0);
      }
    } catch (err) {
      console.error("Error loading matches:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [userId]);

  const handleSendRequest = async (candidateId, matchPercentage) => {
    try {
      await api.post("api/meet/match-request", {
        senderId: userId,
        receiverId: candidateId,
        matchPercentage,
      });
      await showSuccessSwal({
        title: "Request Sent!",
        text: "When they accept your request, your shared 1-to-1 Webinar room will unlock.",
      });
      loadAll();
    } catch (err) {
      showErrorSwal({
        title: "Could Not Send",
        text: err.response?.data?.message || "Please try again.",
      });
    }
  };

  const handleRespond = async (requestId, action) => {
    const confirm = await showConfirmSwal({
      title: action === "Accepted" ? "Accept & Start Webinar?" : "Decline Request?",
      text:
        action === "Accepted"
          ? "Accepting creates a private 1-to-1 Webinar room for both families."
          : "Are you sure you want to decline this match request?",
      confirmButtonText: action === "Accepted" ? "Accept Match" : "Decline",
    });
    if (!confirm.isConfirmed) return;

    try {
      await api.put(`api/meet/match-request/${requestId}/respond`, { action });
      await showSuccessSwal({
        title: action === "Accepted" ? "Match Accepted!" : "Request Declined",
        text:
          action === "Accepted"
            ? "Match accepted! Admin will coordinate payment & schedule your 1-to-1 Webinar."
            : "The request has been declined.",
      });
      if (action === "Accepted") setTab("webinars");
      loadAll();
    } catch (err) {
      showErrorSwal({
        title: "Action Failed",
        text: err.response?.data?.message || "Please try again.",
      });
    }
  };

  const handlePayForMatch = async (reqItem) => {
    const confirm = await showConfirmSwal({
      title: "Pay ₹1,500 Webinar Fee?",
      text: "Complete your ₹1,500 registration fee for this 1-to-1 family webinar.",
      confirmButtonText: "Pay ₹1,500 Now",
    });
    if (!confirm.isConfirmed) return;

    try {
      const payuRes = await api
        .post("api/payu/start-payment", {
          user_id: userId,
          name: user?.fullName || "Meet User",
          email: user?.email || "",
          phone: user?.phone || "",
          plan_id: reqItem._id,
          plan_name: "Meet 1-to-1 Webinar",
          price: 1500,
          credits: 1,
          validity: "1 Webinar",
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

      await api.post(`api/meet/match-request/${reqItem._id}/pay`, { userId });
      await showSuccessSwal({
        title: "Payment Successful!",
        text: "Your ₹1,500 webinar fee is confirmed. Admin will schedule your 1-to-1 Webinar.",
      });
      loadAll();
    } catch (err) {
      showErrorSwal({
        title: "Payment Failed",
        text: err.response?.data?.message || "Please try again.",
      });
    }
  };

  const filteredMatches = matches.filter(({ candidate, matchPercentage }) => {
    const name = (candidate?.PersonalDetails?.Name || candidate?.fullName || "").toLowerCase();
    const city = (candidate?.ContactDetails?.City || "").toLowerCase();
    const caste = (candidate?.ReligiousDetails?.Caste || "").toLowerCase();
    const q = searchQuery.trim().toLowerCase();
    const c = cityFilter.trim().toLowerCase();

    if (q && !name.includes(q) && !city.includes(q) && !caste.includes(q)) {
      return false;
    }
    if (c && !city.includes(c)) return false;
    if (matchPercentage < Number(minMatchFilter || 0)) return false;
    return true;
  });

  const getAvatar = (profile) =>
    profile?.Upload?.ProfilePhoto?.[0] ||
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <CurtainReveal
        direction="left"
        className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-6 sm:p-8 shadow-[var(--shadow-card)]"
      >
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-heading)]">
              Matches & 1-to-1 Webinars
            </h1>
            {webinarCredits > 0 && (
              <div className="mt-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
                <strong>Available Webinar Credits: {webinarCredits}</strong> — Your
                adjusted ₹1,500 fee will be automatically marked as{" "}
                <strong>Paid</strong> on your next accepted 1-to-1 match, or you can
                use it to join a Group Webinar for free.
              </div>
            )}
            <p className="mt-1 text-sm text-[var(--text-body)]">
              Find compatible matches, send requests, and join your private
              1-to-1 Webinar room once accepted.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {[
              { id: "find", label: `Find Matches (${matches.length})` },
              {
                id: "requests",
                label: `Requests (${received.length + sent.length})`,
              },
              { id: "webinars", label: `1-to-1 Webinars (${accepted.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  tab === t.id
                    ? "bg-[var(--color-primary)] text-white shadow-sm"
                    : "bg-[var(--bg-warm)] text-[var(--text-body)] hover:bg-[var(--bg-soft)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </CurtainReveal>

      {loading ? (
        <div className="rounded-2xl bg-white p-10 text-center text-sm text-[var(--text-muted)] border border-[var(--border-subtle)]">
          Loading matches...
        </div>
      ) : (
        <>
          {/* TAB 1: FIND MATCHES */}
          {tab === "find" && (
            <div className="space-y-6">
              {/* Find Matches Search & Filter Bar */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-4 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, caste..."
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                />
                <input
                  type="text"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  placeholder="Filter by city..."
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                />
                <select
                  value={minMatchFilter}
                  onChange={(e) => setMinMatchFilter(Number(e.target.value))}
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2 text-sm focus:border-[var(--color-primary)] focus:outline-none"
                >
                  <option value={0}>All Match %</option>
                  <option value={50}>50%+ Match</option>
                  <option value={75}>75%+ Match</option>
                  <option value={90}>90%+ Match</option>
                </select>
                <button
                  type="button"
                  onClick={loadAll}
                  className="rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold py-2 px-4 hover:bg-[var(--color-primary-hover)] transition cursor-pointer"
                >
                  Refresh Matches
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMatches.length === 0 ? (
                <div className="col-span-full rounded-2xl bg-white p-10 text-center border border-[var(--border-subtle)]">
                  <p className="text-sm text-[var(--text-muted)]">
                    No matching profiles found. Try adjusting filters or updating
                    your Partner Preferences in Complete Profile.
                  </p>
                </div>
              ) : (
                filteredMatches.map(({ candidate, matchPercentage, requestStatus, webinarLink }) => (
                  <motion.div
                    key={candidate._id}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-card)] flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center gap-3.5">
                        <img
                          src={getAvatar(candidate)}
                          alt={candidate?.PersonalDetails?.Name || candidate.fullName}
                          className="h-14 w-14 rounded-full object-cover border border-[var(--border-subtle)] img-scale"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-[var(--text-heading)] truncate">
                            {candidate?.PersonalDetails?.Name || candidate.fullName}
                          </h3>
                          <p className="text-xs text-[var(--text-muted)]">
                            {candidate?.PersonalDetails?.Age || "--"} yrs •{" "}
                            {candidate?.PersonalDetails?.Height || "--"} •{" "}
                            {candidate?.PersonalDetails?.MaritalStatus || "Unmarried"}
                          </p>
                        </div>
                        <span className="rounded-full bg-[var(--bg-soft)] px-2.5 py-1 text-xs font-bold text-[var(--color-primary)]">
                          {matchPercentage}%
                        </span>
                      </div>

                      <div className="mt-4 space-y-1.5 text-xs text-[var(--text-body)]">
                        <p className="flex items-center gap-2">
                          <GraduationCap className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {candidate?.EducationDetails?.HighestEducation || "N/A"}
                        </p>
                        <p className="flex items-center gap-2">
                          <Briefcase className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {candidate?.EducationDetails?.Occupation || "N/A"}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {candidate?.ContactDetails?.City || "--"},{" "}
                          {candidate?.ContactDetails?.State || "--"}
                        </p>
                      </div>
                    </div>

                    <div>
                      {requestStatus === "Accepted" ? (
                        <MagneticButton href={webinarLink} className="w-full">
                          <Video className="h-4 w-4" /> Join 1-to-1 Webinar
                        </MagneticButton>
                      ) : requestStatus === "PendingSent" ? (
                        <div className="rounded-full bg-[var(--bg-warm)] py-2.5 text-center text-xs font-semibold text-[var(--color-primary)]">
                          <Clock className="inline h-3.5 w-3.5 mr-1" /> Request Sent
                        </div>
                      ) : requestStatus === "PendingReceived" ? (
                        <button
                          type="button"
                          onClick={() => setTab("requests")}
                          className="w-full rounded-full bg-[var(--bg-soft)] py-2.5 text-xs font-semibold text-[var(--color-primary)] cursor-pointer"
                        >
                          Respond in Requests Tab
                        </button>
                      ) : requestStatus === "Rejected" ? (
                        <div className="rounded-full bg-gray-100 py-2.5 text-center text-xs font-semibold text-gray-500">
                          Declined
                        </div>
                      ) : (
                        <MagneticButton
                          onClick={() =>
                            handleSendRequest(candidate._id, matchPercentage)
                          }
                          className="w-full"
                        >
                          <Send className="h-4 w-4" /> Send Match Request
                        </MagneticButton>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
              </div>
            </div>
          )}

          {/* TAB 2: REQUESTS (RECEIVED & SENT) */}
          {tab === "requests" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Received */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
                <h2 className="text-xl font-bold text-[var(--text-heading)]">
                  Incoming Requests ({received.length})
                </h2>
                {received.length === 0 ? (
                  <p className="text-sm text-[var(--text-muted)]">
                    No pending incoming requests.
                  </p>
                ) : (
                  received.map((req) => (
                    <div
                      key={req._id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={getAvatar(req.sender)}
                          alt={req.sender?.fullName}
                          className="h-12 w-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-bold text-sm text-[var(--text-heading)]">
                            {req.sender?.PersonalDetails?.Name || req.sender?.fullName}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {req.sender?.PersonalDetails?.Age || "--"} yrs •{" "}
                            {req.sender?.ContactDetails?.City || "--"} •{" "}
                            {req.matchPercentage}% Match
                          </p>
                        </div>
                      </div>
                      {req.status === "Rejected" ? (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                          Rejected
                        </span>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleRespond(req._id, "Accepted")}
                            className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-green-700 cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRespond(req._id, "Rejected")}
                            className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Sent */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 space-y-4">
                <h2 className="text-xl font-bold text-[var(--text-heading)]">
                  Sent Requests ({sent.length})
                </h2>
                {sent.length === 0 ? (
                  <p className="text-sm text-[var(--text-muted)]">
                    No pending sent requests.
                  </p>
                ) : (
                  sent.map((req) => (
                    <div
                      key={req._id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={getAvatar(req.receiver)}
                          alt={req.receiver?.fullName}
                          className="h-12 w-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-bold text-sm text-[var(--text-heading)]">
                            {req.receiver?.PersonalDetails?.Name || req.receiver?.fullName}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {req.receiver?.PersonalDetails?.Age || "--"} yrs •{" "}
                            {req.receiver?.ContactDetails?.City || "--"}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          req.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-[var(--bg-warm)] text-[var(--color-primary)]"
                        }`}
                      >
                        {req.status === "Rejected" ? "Rejected" : "Pending"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ACCEPTED MATCHES & 1-TO-1 WEBINARS */}
          {tab === "webinars" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {accepted.length === 0 ? (
                <div className="col-span-full rounded-2xl bg-white p-10 text-center border border-[var(--border-subtle)] space-y-3">
                  <HeartHandshake className="mx-auto h-10 w-10 text-[var(--color-primary)]" />
                  <p className="text-sm text-[var(--text-muted)]">
                    No accepted matches yet. Once a match request is accepted by
                    either side, your shared 1-to-1 Webinar room appears here.
                  </p>
                </div>
              ) : (
                accepted.map((req) => {
                  const isSender = req.sender?._id?.toString() === userId;
                  const other = isSender ? req.receiver : req.sender;
                  const myPayment = isSender
                    ? req.senderPaymentStatus || "Pending"
                    : req.receiverPaymentStatus || "Pending";
                  const partnerPayment = isSender
                    ? req.receiverPaymentStatus || "Pending"
                    : req.senderPaymentStatus || "Pending";
                  const bothPaid =
                    myPayment === "Paid" && partnerPayment === "Paid";
                  const myAdjusted = isSender
                    ? req.senderPaymentAdjusted
                    : req.receiverPaymentAdjusted;
                  const partnerAdjusted = isSender
                    ? req.receiverPaymentAdjusted
                    : req.senderPaymentAdjusted;
                  return (
                    <div
                      key={req._id}
                      className="rounded-2xl border-2 border-[var(--color-primary)]/30 bg-white p-6 shadow-[var(--shadow-card)] space-y-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={getAvatar(other)}
                            alt={other?.fullName}
                            className="h-14 w-14 rounded-full object-cover border border-[var(--border-subtle)]"
                          />
                          <div>
                            <h3 className="text-xl font-bold text-[var(--text-heading)]">
                              {other?.PersonalDetails?.Name || other?.fullName}
                            </h3>
                            <p className="text-xs text-[var(--text-muted)]">
                              {other?.PersonalDetails?.Age || "--"} yrs •{" "}
                              {other?.ContactDetails?.City || "--"} •{" "}
                              {req.matchPercentage}% Match
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          Accepted
                        </span>
                      </div>

                      <div className="rounded-xl bg-[var(--bg-warm)] p-4 space-y-2.5 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-semibold text-[var(--text-heading)]">
                          <span className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-[var(--color-primary)]" />
                            {req.scheduledAt
                              ? `Scheduled: ${req.scheduledAt}`
                              : "Awaiting Admin Webinar Schedule"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div className="rounded-lg bg-white px-3 py-2 border border-[var(--border-subtle)]">
                            <span className="text-[10px] uppercase text-[var(--text-muted)] block">
                              Your Fee (₹1,500)
                            </span>
                            <strong
                              className={
                                myPayment === "Paid"
                                  ? "text-green-700"
                                  : "text-amber-700"
                              }
                            >
                              {myPayment}
                            </strong>
                          </div>
                          <div className="rounded-lg bg-white px-3 py-2 border border-[var(--border-subtle)]">
                            <span className="text-[10px] uppercase text-[var(--text-muted)] block">
                              Partner Fee (₹1,500)
                            </span>
                            <strong
                              className={
                                partnerPayment === "Paid"
                                  ? "text-green-700"
                                  : "text-amber-700"
                              }
                            >
                              {partnerPayment}
                            </strong>
                          </div>
                        </div>

                        {!bothPaid && !myAdjusted && !partnerAdjusted && (
                          <p className="text-[var(--text-muted)]">
                            {myPayment === "Paid" && partnerPayment !== "Paid"
                              ? "Your payment is received. Waiting for the other family's ₹1,500 payment before Admin schedules the 1-to-1 Webinar."
                              : myPayment !== "Paid" && partnerPayment === "Paid"
                              ? "The other family has already paid! Please complete your ₹1,500 payment so Admin can schedule the webinar."
                              : "Both families need to complete ₹1,500 registration fee before Admin schedules the 1-to-1 Webinar."}
                          </p>
                        )}

                        {myAdjusted && (
                          <p className="rounded-lg bg-green-50 border border-green-200 px-3 py-2 text-green-800 font-medium">
                            Webinar not held — Your ₹1,500 payment has been adjusted
                            as <strong>+1 Webinar Credit</strong> for your next 1-to-1
                            or Group Webinar.
                          </p>
                        )}

                        {!myAdjusted && partnerAdjusted && (
                          <p className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-amber-800 font-medium">
                            This webinar was not held — the other family&apos;s payment
                            was adjusted to their Webinar Credit.
                          </p>
                        )}

                        {req.paymentDeadline && !bothPaid && !myAdjusted && !partnerAdjusted && (
                          <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-red-700 font-semibold">
                            Payment Deadline: {req.paymentDeadline} (Complete payment
                            before deadline to avoid cancellation)
                          </p>
                        )}

                        {myPayment !== "Paid" && !myAdjusted && !partnerAdjusted && (
                          <button
                            type="button"
                            onClick={() => handlePayForMatch(req)}
                            className="w-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[#b45309] py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 transition"
                          >
                            Pay ₹1,500 Now
                          </button>
                        )}
                      </div>

                      {myAdjusted || partnerAdjusted ? (
                        <div className="rounded-full bg-gray-100 py-2.5 text-center text-xs font-semibold text-gray-600">
                          Webinar Closed / Not Held
                        </div>
                      ) : req.webinarLink ? (
                        <MagneticButton href={req.webinarLink} className="w-full">
                          <Video className="h-4 w-4" />
                          Join Live 1-to-1 Webinar Room
                          <ExternalLink className="h-3.5 w-3.5" />
                        </MagneticButton>
                      ) : (
                        <div className="rounded-full bg-[var(--bg-soft)] py-2.5 text-center text-xs font-semibold text-[var(--color-primary)]">
                          Webinar Link Will Appear Once Scheduled by Admin
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
