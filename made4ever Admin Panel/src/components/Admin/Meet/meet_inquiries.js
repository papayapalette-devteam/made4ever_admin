import React, { useEffect, useState } from "react";
import Adminheader from "../adminheader";
import Adminsidebar from "../adminsidebar";
import api from "../../../api";

export default function MeetInquiries() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("api/meet/contacts");
        setContacts(res.data?.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <Adminheader />
      <div className="layout">
        <Adminsidebar />
        <div className="content-wrapper p-6 space-y-6 bg-[#faf6f2] min-h-screen">
          <div className="rounded-2xl bg-gradient-to-r from-[#7c1324] to-[#9b1c31] p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Meet.Made4Ever — Contact Inquiries
              </h1>
              <p className="text-sm text-white/80 mt-1">
                Inquiries submitted from Meet.Made4Ever &amp; User Panel
              </p>
            </div>
            <div className="rounded-xl bg-white/15 backdrop-blur px-5 py-2.5 text-center">
              <div className="text-xl font-bold">{contacts.length}</div>
              <div className="text-[11px] text-white/80">Total Inquiries</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Topic</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                      Loading...
                    </td>
                  </tr>
                ) : contacts.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                      No inquiries yet.
                    </td>
                  </tr>
                ) : (
                  contacts.map((c) => (
                    <tr key={c._id}>
                      <td className="px-4 py-3 font-medium">{c.name}</td>
                      <td className="px-4 py-3">
                        <div>{c.phone}</div>
                        <div className="text-xs text-gray-400">{c.email}</div>
                      </td>
                      <td className="px-4 py-3">{c.topic}</td>
                      <td className="px-4 py-3 max-w-md">{c.message}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        {new Date(c.createdAt).toLocaleDateString()}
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
  );
}
