import React, { useEffect, useState } from "react";
import Adminheader from "../adminheader";
import Adminsidebar from "../adminsidebar";
import api from "../../../api";
import {
  showSuccessSwal,
  showErrorSwal,
  showConfirmSwal,
} from "../../../utils/swal";

const CATEGORIES = [
  "Elite Community Matches",
  "High-Profile Professionals",
  "Homely Brides & Businessmen Grooms",
  "Baniya Community Matches",
  "Sikh Community Matches",
  "Arora / Khatri Community Matches",
  "NRI Community Matches",
  "Second Marriage",
  "Late Marriage Matches",
  "Caste No Bar Matches",
  "Manglik Matches",
  "1-to-1 Private Family Webinars",
];

export default function MeetWebinars() {
  const [tab, setTab] = useState("group"); // "group" | "oneToOne"
  const [groupWebinars, setGroupWebinars] = useState([]);
  const [matchRequests, setMatchRequests] = useState([]);
  const [form, setForm] = useState({
    title: "",
    category: CATEGORIES[0],
    date: "",
    scheduleText: "Saturday, 7:00 PM IST",
    maxSeats: 50,
    fee: 1500,
    webinarLink: "",
  });

  const [editMap, setEditMap] = useState({});
  const [selectedUser, setSelectedUser] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [groupFilter, setGroupFilter] = useState("All");

  const loadData = async () => {
    try {
      const [gRes, mRes] = await Promise.all([
        api.get("api/meet/group-webinars"),
        api.get("api/meet/admin/match-requests"),
      ]);
      setGroupWebinars(gRes.data?.data || []);
      setMatchRequests(mRes.data?.data || []);
    } catch (err) {
      console.error("Error loading meet webinars:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateGroupWebinar = async (e) => {
    e.preventDefault();
    try {
      await api.post("api/meet/group-webinars", form);
      showSuccessSwal({ title: "Created!", text: "Group webinar scheduled successfully." });
      setForm({
        title: "",
        category: CATEGORIES[0],
        date: "",
        scheduleText: "Saturday, 7:00 PM IST",
        maxSeats: 50,
        fee: 1500,
        webinarLink: "",
      });
      loadData();
    } catch (err) {
      showErrorSwal({ title: "Error", text: err.response?.data?.message || "Failed to create." });
    }
  };

  const handleUpdateOneToOne = async (reqItem) => {
    const patch = editMap[reqItem._id] || {};
    try {
      await api.put(`api/meet/match-request/${reqItem._id}/schedule`, {
        scheduledAt: patch.scheduledAt ?? reqItem.scheduledAt,
        paymentDeadline: patch.paymentDeadline ?? reqItem.paymentDeadline,
        webinarLink: patch.webinarLink ?? reqItem.webinarLink,
        senderPaymentStatus:
          patch.senderPaymentStatus ?? reqItem.senderPaymentStatus,
        receiverPaymentStatus:
          patch.receiverPaymentStatus ?? reqItem.receiverPaymentStatus,
      });
      showSuccessSwal({ title: "Updated!", text: "1-to-1 Webinar & payment status saved." });
      loadData();
    } catch (err) {
      showErrorSwal({ title: "Error", text: err.response?.data?.message || "Update failed." });
    }
  };

  const handleAdjustCredit = async (reqId, side, userName) => {
    const confirm = await showConfirmSwal({
      title: "Adjust Payment to Next Webinar?",
      text: `Add 1 Webinar Credit to ${userName}'s account so their next accepted match is automatically marked Paid?`,
      confirmButtonText: "Yes, Add Credit",
    });
    if (!confirm.isConfirmed) return;

    try {
      const res = await api.post(`api/meet/match-request/${reqId}/adjust-credit`, {
        side,
      });
      showSuccessSwal({
        title: "Credit Added!",
        text: res.data?.message || "1 Webinar Credit added to user's account.",
      });
      loadData();
    } catch (err) {
      showErrorSwal({ title: "Error", text: err.response?.data?.message || "Failed to adjust credit." });
    }
  };

  return (
    <div>
      <Adminheader />
      <div className="layout">
        <Adminsidebar />
        <div className="content-wrapper p-6 space-y-6 bg-[#faf6f2] min-h-screen">
          {/* Header & Stats */}
          <div className="rounded-2xl bg-gradient-to-r from-[#7c1324] to-[#9b1c31] p-6 text-white shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Meet.Made4Ever — Webinars &amp; 1-to-1 Scheduling
              </h1>
              <p className="text-sm text-white/80 mt-1">
                Schedule Group Webinars and manage 1-to-1 Match Payments, Deadlines &amp; Links
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="rounded-xl bg-white/15 backdrop-blur px-4 py-2 text-center">
                <div className="text-lg font-bold">{groupWebinars.length}</div>
                <div className="text-[11px] text-white/80">Group Webinars</div>
              </div>
              <div className="rounded-xl bg-white/15 backdrop-blur px-4 py-2 text-center">
                <div className="text-lg font-bold">
                  {matchRequests.filter((r) => r.status === "Accepted").length}
                </div>
                <div className="text-[11px] text-white/80">Accepted 1-to-1</div>
              </div>
              <div className="rounded-xl bg-white/15 backdrop-blur px-4 py-2 text-center">
                <div className="text-lg font-bold">
                  {matchRequests.filter(
                    (r) =>
                      r.status === "Accepted" &&
                      (r.senderPaymentStatus !== "Paid" || r.receiverPaymentStatus !== "Paid")
                  ).length}
                </div>
                <div className="text-[11px] text-white/80">Pending Payments</div>
              </div>
            </div>
          </div>

          {/* Pill Tabs */}
          <div className="inline-flex rounded-xl bg-white p-1.5 shadow-sm border gap-1.5">
            <button
              onClick={() => setTab("group")}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${
                tab === "group"
                  ? "bg-[#7c1324] text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Group Webinars ({groupWebinars.length})
            </button>
            <button
              onClick={() => setTab("oneToOne")}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${
                tab === "oneToOne"
                  ? "bg-[#7c1324] text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              1-to-1 Match Requests ({matchRequests.length})
            </button>
          </div>

          {tab === "group" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleCreateGroupWebinar}
                className="lg:col-span-5 bg-white rounded-xl shadow p-6 space-y-4 h-fit"
              >
                <h2 className="text-lg font-bold">Schedule Group Webinar</h2>
                <input
                  type="text"
                  required
                  placeholder="Webinar Title (e.g. Delhi Arora/Khatri Meet)"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="border rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Time (e.g. 7:00 PM IST)"
                    value={form.scheduleText}
                    onChange={(e) =>
                      setForm({ ...form, scheduleText: e.target.value })
                    }
                    className="border rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Max Seats"
                    value={form.maxSeats}
                    onChange={(e) =>
                      setForm({ ...form, maxSeats: Number(e.target.value) })
                    }
                    className="border rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Fee (₹)"
                    value={form.fee}
                    onChange={(e) =>
                      setForm({ ...form, fee: Number(e.target.value) })
                    }
                    className="border rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <input
                  type="url"
                  placeholder="Meeting Link (Zoom / Google Meet / Jitsi)"
                  value={form.webinarLink}
                  onChange={(e) =>
                    setForm({ ...form, webinarLink: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-red-700"
                >
                  Create Group Webinar
                </button>
              </form>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "All", label: "All" },
                    { id: "Upcoming", label: "Upcoming" },
                    { id: "Success", label: "Success" },
                  ].map((gf) => (
                    <button
                      key={gf.id}
                      type="button"
                      onClick={() => setGroupFilter(gf.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                        groupFilter === gf.id
                          ? "bg-[#7c1324] text-white border-[#7c1324]"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {gf.label}
                    </button>
                  ))}
                </div>

                {groupWebinars
                  .filter((w) => {
                    if (groupFilter === "All") return true;
                    const isPast =
                      w.date &&
                      new Date(w.date) < new Date(new Date().toDateString());
                    return groupFilter === "Success" ? isPast : !isPast;
                  })
                  .map((w) => (
                  <div
                    key={w._id}
                    className="bg-white rounded-xl shadow p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-semibold bg-red-50 text-red-700 px-2.5 py-0.5 rounded-full">
                        {w.category}
                      </span>
                      <h3 className="text-lg font-bold mt-1">{w.title}</h3>
                      <p className="text-xs text-gray-600">
                        {w.date ? `${w.date} • ` : ""}
                        {w.scheduleText} • Fee: ₹{w.fee}
                      </p>
                      {w.webinarLink && (
                        <a
                          href={w.webinarLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-blue-600 underline"
                        >
                          {w.webinarLink}
                        </a>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">
                        {w.bookedCount || 0} / {w.maxSeats}
                      </div>
                      <div className="text-xs text-gray-500">Seats Booked</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "oneToOne" && (
            <div className="space-y-4">
              {/* Status Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    id: "All",
                    label: "All",
                    count: matchRequests.length,
                  },
                  {
                    id: "Accepted",
                    label: "Accepted",
                    count: matchRequests.filter((r) => r.status === "Accepted").length,
                  },
                  {
                    id: "Scheduled",
                    label: "Webinar Scheduled",
                    count: matchRequests.filter(
                      (r) =>
                        r.status === "Accepted" &&
                        Boolean(r.webinarLink) &&
                        !r.senderPaymentAdjusted &&
                        !r.receiverPaymentAdjusted
                    ).length,
                  },
                  {
                    id: "Completed",
                    label: "Webinar Success",
                    count: matchRequests.filter(
                      (r) =>
                        r.status === "Accepted" &&
                        r.senderPaymentStatus === "Paid" &&
                        r.receiverPaymentStatus === "Paid" &&
                        Boolean(r.webinarLink)
                    ).length,
                  },
                  {
                    id: "Pending",
                    label: "Pending",
                    count: matchRequests.filter((r) => r.status === "Pending").length,
                  },
                  {
                    id: "Rejected",
                    label: "Rejected",
                    count: matchRequests.filter((r) => r.status === "Rejected").length,
                  },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStatusFilter(st.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                      statusFilter === st.id
                        ? "bg-[#7c1324] text-white border-[#7c1324]"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {st.label} ({st.count})
                  </button>
                ))}
              </div>

              {matchRequests
                .filter((r) => {
                  if (statusFilter === "All") return true;
                  if (statusFilter === "Scheduled") {
                    return (
                      r.status === "Accepted" &&
                      Boolean(r.webinarLink) &&
                      !r.senderPaymentAdjusted &&
                      !r.receiverPaymentAdjusted
                    );
                  }
                  if (statusFilter === "Completed") {
                    return (
                      r.status === "Accepted" &&
                      r.senderPaymentStatus === "Paid" &&
                      r.receiverPaymentStatus === "Paid" &&
                      Boolean(r.webinarLink)
                    );
                  }
                  return r.status === statusFilter;
                })
                .map((req) => {
                  const patch = editMap[req._id] || {};
                  const isCompleted =
                    req.status === "Accepted" &&
                    req.senderPaymentStatus === "Paid" &&
                    req.receiverPaymentStatus === "Paid" &&
                    Boolean(req.webinarLink);
                  const isAdjusted =
                    req.senderPaymentAdjusted || req.receiverPaymentAdjusted;
                  const cardAccent = isCompleted
                    ? "border-l-4 border-l-green-600 bg-green-50/30"
                    : isAdjusted
                    ? "border-l-4 border-l-slate-400 bg-slate-50"
                    : req.status === "Accepted"
                    ? "border-l-4 border-l-indigo-500 bg-white"
                    : req.status === "Rejected"
                    ? "border-l-4 border-l-red-500 bg-red-50/30"
                    : "border-l-4 border-l-amber-500 bg-amber-50/30";
                  const nameColor = isCompleted
                    ? "text-green-700"
                    : isAdjusted
                    ? "text-slate-700"
                    : req.status === "Accepted"
                    ? "text-indigo-700"
                    : req.status === "Rejected"
                    ? "text-red-700"
                    : "text-amber-700";
                  return (
                    <div
                      key={req._id}
                      className={`rounded-xl shadow-sm border p-5 space-y-3 ${cardAccent}`}
                    >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedUser(req.sender)}
                          className={`font-bold ${nameColor} hover:underline cursor-pointer`}
                          title="Click to view full details & contact"
                        >
                          {req.sender?.PersonalDetails?.Name || req.sender?.fullName}
                        </button>{" "}
                        ×{" "}
                        <button
                          type="button"
                          onClick={() => setSelectedUser(req.receiver)}
                          className={`font-bold ${nameColor} hover:underline cursor-pointer`}
                          title="Click to view full details & contact"
                        >
                          {req.receiver?.PersonalDetails?.Name || req.receiver?.fullName}
                        </button>
                        <span className="ml-2 text-xs text-gray-500">
                          ({req.matchPercentage}% Match)
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          req.status === "Accepted"
                            ? "bg-green-100 text-green-700"
                            : req.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>

                    {req.status === "Accepted" &&
                      !req.senderPaymentAdjusted &&
                      !req.receiverPaymentAdjusted && (
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2 border-t">
                        <select
                          value={
                            patch.senderPaymentStatus ??
                            req.senderPaymentStatus ??
                            "Pending"
                          }
                          onChange={(e) =>
                            setEditMap((prev) => ({
                              ...prev,
                              [req._id]: {
                                ...prev[req._id],
                                senderPaymentStatus: e.target.value,
                              },
                            }))
                          }
                          className="border rounded-lg px-3 py-2 text-xs"
                        >
                          <option value="Pending">Sender Fee: Pending</option>
                          <option value="Paid">Sender Fee: Paid</option>
                        </select>

                        <select
                          value={
                            patch.receiverPaymentStatus ??
                            req.receiverPaymentStatus ??
                            "Pending"
                          }
                          onChange={(e) =>
                            setEditMap((prev) => ({
                              ...prev,
                              [req._id]: {
                                ...prev[req._id],
                                receiverPaymentStatus: e.target.value,
                              },
                            }))
                          }
                          className="border rounded-lg px-3 py-2 text-xs"
                        >
                          <option value="Pending">Receiver Fee: Pending</option>
                          <option value="Paid">Receiver Fee: Paid</option>
                        </select>

                        <input
                          type="text"
                          placeholder="Schedule (e.g. Sun 6 PM)"
                          value={patch.scheduledAt ?? req.scheduledAt ?? ""}
                          onChange={(e) =>
                            setEditMap((prev) => ({
                              ...prev,
                              [req._id]: {
                                ...prev[req._id],
                                scheduledAt: e.target.value,
                              },
                            }))
                          }
                          className="border rounded-lg px-3 py-2 text-xs"
                        />

                        <input
                          type="text"
                          placeholder="Payment Deadline (e.g. 16 Dec)"
                          value={patch.paymentDeadline ?? req.paymentDeadline ?? ""}
                          onChange={(e) =>
                            setEditMap((prev) => ({
                              ...prev,
                              [req._id]: {
                                ...prev[req._id],
                                paymentDeadline: e.target.value,
                              },
                            }))
                          }
                          className="border rounded-lg px-3 py-2 text-xs"
                        />

                        <input
                          type="url"
                          placeholder="1-to-1 Webinar Link"
                          value={patch.webinarLink ?? req.webinarLink ?? ""}
                          onChange={(e) =>
                            setEditMap((prev) => ({
                              ...prev,
                              [req._id]: {
                                ...prev[req._id],
                                webinarLink: e.target.value,
                              },
                            }))
                          }
                          className="border rounded-lg px-3 py-2 text-xs"
                        />

                        <button
                          onClick={() => handleUpdateOneToOne(req)}
                          className="bg-red-600 text-white rounded-lg px-4 py-2 text-xs font-semibold hover:bg-red-700"
                        >
                          Save & Schedule
                        </button>
                      </div>
                    )}

                    {req.status === "Accepted" &&
                      (req.senderPaymentStatus === "Paid" ||
                        req.receiverPaymentStatus === "Paid") && (
                        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
                          {req.senderPaymentStatus === "Paid" && (
                            req.senderPaymentAdjusted ? (
                              <span className="px-3 py-1.5 rounded-lg bg-green-100 text-green-700 font-semibold">
                                ✓ Sender Credit Adjusted (+1 Next Webinar)
                              </span>
                            ) : req.receiverPaymentStatus !== "Paid" ? (
                              <button
                                onClick={() =>
                                  handleAdjustCredit(
                                    req._id,
                                    "sender",
                                    req.sender?.PersonalDetails?.Name ||
                                      req.sender?.fullName ||
                                      "Sender"
                                  )
                                }
                                className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 font-semibold hover:bg-amber-200"
                              >
                                Adjust Sender Fee → Next Webinar Credit
                              </button>
                            ) : null
                          )}

                          {req.receiverPaymentStatus === "Paid" && (
                            req.receiverPaymentAdjusted ? (
                              <span className="px-3 py-1.5 rounded-lg bg-green-100 text-green-700 font-semibold">
                                ✓ Receiver Credit Adjusted (+1 Next Webinar)
                              </span>
                            ) : req.senderPaymentStatus !== "Paid" ? (
                              <button
                                onClick={() =>
                                  handleAdjustCredit(
                                    req._id,
                                    "receiver",
                                    req.receiver?.PersonalDetails?.Name ||
                                      req.receiver?.fullName ||
                                      "Receiver"
                                  )
                                }
                                className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 font-semibold hover:bg-amber-200"
                              >
                                Adjust Receiver Fee → Next Webinar Credit
                              </button>
                            ) : null
                          )}
                        </div>
                      )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {selectedUser && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-gray-900">
                {selectedUser.PersonalDetails?.Name || selectedUser.fullName}
              </h3>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-sm font-semibold text-gray-500 hover:text-gray-800"
              >
                ✕ Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-gray-500 block">Phone</span>
                <strong className="text-gray-900">{selectedUser.phone || "--"}</strong>
              </div>
              <div>
                <span className="text-gray-500 block">Email</span>
                <strong className="text-gray-900">{selectedUser.email || "--"}</strong>
              </div>
              <div>
                <span className="text-gray-500 block">Gender / Age</span>
                <strong className="text-gray-900">
                  {selectedUser.PersonalDetails?.Gender || "--"} /{" "}
                  {selectedUser.PersonalDetails?.Age || "--"} yrs
                </strong>
              </div>
              <div>
                <span className="text-gray-500 block">City / State</span>
                <strong className="text-gray-900">
                  {selectedUser.ContactDetails?.City || "--"},{" "}
                  {selectedUser.ContactDetails?.State || "--"}
                </strong>
              </div>
              <div>
                <span className="text-gray-500 block">Marital Status</span>
                <strong className="text-gray-900">
                  {selectedUser.PersonalDetails?.MaritalStatus || "--"}
                </strong>
              </div>
              <div>
                <span className="text-gray-500 block">Webinar Credits</span>
                <strong className="text-green-700">
                  {selectedUser.webinarCredits || 0}
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
