import React, { useEffect, useState } from "react";
import Adminheader from "../adminheader";
import Adminsidebar from "../adminsidebar";
import api from "../../../api";

export default function MeetTransactions() {
  const [matchRequests, setMatchRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await api.get("api/meet/admin/match-requests");
        setMatchRequests(res.data?.data || []);
      } catch (err) {
        console.error("Error loading meet transactions:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const txList = [];
  matchRequests.forEach((r) => {
    if (r.senderPaymentStatus === "Paid") {
      txList.push({
        id: `${r._id}-s`,
        user: r.sender,
        type: "1-to-1 Webinar",
        partner: r.receiver?.PersonalDetails?.Name || r.receiver?.fullName,
        amount: 1500,
        status: r.senderPaymentAdjusted ? "Adjusted to Credit" : "Paid",
        date: r.updatedAt,
      });
    }
    if (r.receiverPaymentStatus === "Paid") {
      txList.push({
        id: `${r._id}-r`,
        user: r.receiver,
        type: "1-to-1 Webinar",
        partner: r.sender?.PersonalDetails?.Name || r.sender?.fullName,
        amount: 1500,
        status: r.receiverPaymentAdjusted ? "Adjusted to Credit" : "Paid",
        date: r.updatedAt,
      });
    }
  });

  const totalRevenue = txList.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <Adminheader />
      <div className="layout">
        <Adminsidebar />
        <div className="content-wrapper p-6 space-y-6 bg-[#faf6f2] min-h-screen">
          <div className="rounded-2xl bg-gradient-to-r from-[#7c1324] to-[#9b1c31] p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">
                Meet.Made4Ever — Transactions
              </h1>
              <p className="text-sm text-white/80 mt-1">
                All 1-to-1 Webinar payments &amp; credit adjustments
              </p>
            </div>
            <div className="rounded-xl bg-white/15 backdrop-blur px-5 py-2.5 text-center">
              <div className="text-xl font-bold">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-white/80">Total Collected</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3">User</th>
                    <th className="px-4 py-3">Phone / Email</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                        Loading transactions...
                      </td>
                    </tr>
                  ) : txList.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                        No transactions recorded yet.
                      </td>
                    </tr>
                  ) : (
                    txList.map((tx) => (
                      <tr key={tx.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-semibold text-gray-900">
                          {tx.user?.PersonalDetails?.Name || tx.user?.fullName || "--"}
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">
                          <div>{tx.user?.phone || "--"}</div>
                          <div>{tx.user?.email || "--"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          {tx.type} ({tx.partner})
                        </td>
                        <td className="px-4 py-3 font-bold text-gray-900">
                          ₹{tx.amount.toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              tx.status === "Paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {tx.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          {tx.date ? new Date(tx.date).toLocaleDateString("en-IN") : "--"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
