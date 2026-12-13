import React, { useEffect, useState } from "react";
import Adminheader from "../adminheader";
import Adminsidebar from "../adminsidebar";
import api from "../../../api";
import { Search, Eye, X } from "lucide-react";

export default function MeetUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewTab, setViewTab] = useState("personal");

  const fetchUsers = async (pageNum = 1) => {
    try {
      setLoading(true);
      const res = await api.get("api/meet/users", {
        params: { page: pageNum, limit: 10, search },
      });
      setUsers(res.data?.data || []);
      setTotalPages(res.data?.totalPages || 1);
      setPage(pageNum);
    } catch (err) {
      console.error("Error fetching meet users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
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
                Meet.Made4Ever — Users
              </h1>
              <p className="text-sm text-white/80 mt-1">
                Registered users from Meet.Made4Ever &amp; User Panel
              </p>
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, city..."
                  className="pl-9 pr-3 py-2 rounded-lg text-sm text-gray-900 bg-white focus:outline-none"
                />
              </div>
              <button
                onClick={() => fetchUsers(1)}
                className="bg-white text-[#7c1324] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
              >
                Search
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Gender / Age</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">Webinar Category</th>
                  <th className="px-4 py-3">Profile</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                      Loading...
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                      No Meet users found.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {u.PersonalDetails?.Name || u.fullName}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        <div>{u.phone}</div>
                        <div className="text-xs text-gray-400">{u.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        {u.PersonalDetails?.Gender || "--"} •{" "}
                        {u.PersonalDetails?.Age || "--"} yrs
                      </td>
                      <td className="px-4 py-3">
                        {u.ContactDetails?.City || "--"}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {u.WebinarPreferences?.WebinarCategory || "--"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            u.isProfileCompleted
                              ? "bg-green-100 text-green-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {u.isProfileCompleted ? "Complete" : "Pending"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setSelectedUser(u)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border rounded-lg text-xs font-medium hover:bg-gray-100"
                        >
                          <Eye className="h-3.5 w-3.5" /> View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                disabled={page === 1}
                onClick={() => fetchUsers(page - 1)}
                className="px-4 py-1.5 border rounded disabled:opacity-50"
              >
                Prev
              </button>
              <span className="text-sm">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => fetchUsers(page + 1)}
                className="px-4 py-1.5 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}

          {selectedUser && (
            <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
                <div className="flex items-center justify-between border-b px-6 py-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {selectedUser.PersonalDetails?.Name || selectedUser.fullName}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {selectedUser.email} • {selectedUser.phone} • Credits: {selectedUser.webinarCredits || 0}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedUser(null)}
                    className="p-1.5 rounded-lg hover:bg-gray-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-1 overflow-hidden">
                  {/* Left Sidebar Tabs */}
                  <div className="w-52 shrink-0 border-r bg-gray-50 p-3 space-y-1 overflow-y-auto">
                    {[
                      { id: "personal", label: "Personal Details" },
                      { id: "religious", label: "Religious Details" },
                      { id: "family", label: "Family Details" },
                      { id: "education", label: "Education & Career" },
                      { id: "contact", label: "Contact Details" },
                      { id: "property", label: "Property Details" },
                      { id: "partner", label: "Partner Preferences" },
                      { id: "photos", label: "Photos & Gallery" },
                      { id: "webinar", label: "Webinar Preferences" },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setViewTab(t.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
                          viewTab === t.id
                            ? "bg-red-600 text-white"
                            : "text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* Right Details Panel */}
                  <div className="flex-1 p-6 overflow-y-auto text-sm">
                    {viewTab === "personal" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Name:</b> {selectedUser.PersonalDetails?.Name || selectedUser.fullName || "--"}</div>
                        <div><b>Gender:</b> {selectedUser.PersonalDetails?.Gender || "--"}</div>
                        <div><b>Age:</b> {selectedUser.PersonalDetails?.Age || "--"} yrs</div>
                        <div><b>Date of Birth:</b> {selectedUser.PersonalDetails?.DateOfBirth || "--"}</div>
                        <div><b>Time of Birth:</b> {selectedUser.PersonalDetails?.TimeOfBirth || "--"}</div>
                        <div><b>Place of Birth:</b> {selectedUser.PersonalDetails?.PlaceOfBirth || "--"}</div>
                        <div><b>Height / Weight:</b> {selectedUser.PersonalDetails?.Height || "--"} / {selectedUser.PersonalDetails?.Weight || "--"}</div>
                        <div><b>Complexion:</b> {selectedUser.PersonalDetails?.Complexion || "--"}</div>
                        <div><b>Marital Status:</b> {selectedUser.PersonalDetails?.MaritalStatus || "--"}</div>
                        <div><b>Mother Tongue:</b> {selectedUser.PersonalDetails?.MotherTongue || "--"}</div>
                        <div><b>Manglik:</b> {selectedUser.PersonalDetails?.Manglik || "--"}</div>
                        <div><b>Diet / Smoke / Drink:</b> {selectedUser.PersonalDetails?.NonVeg || "--"} / {selectedUser.PersonalDetails?.Smoking || "--"} / {selectedUser.PersonalDetails?.Drinking || "--"}</div>
                        <div><b>NRI:</b> {selectedUser.PersonalDetails?.Nri || "--"}</div>
                        <div><b>Living:</b> {selectedUser.PersonalDetails?.Living || "--"}</div>
                        <div><b>Any Disability:</b> {selectedUser.PersonalDetails?.AnyDisability || "--"}</div>
                      </div>
                    )}

                    {viewTab === "religious" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Religion:</b> {selectedUser.ReligiousDetails?.Religion || "--"}</div>
                        <div><b>Caste:</b> {selectedUser.ReligiousDetails?.Caste || "--"}</div>
                        <div><b>Community:</b> {selectedUser.ReligiousDetails?.Community || "--"}</div>
                        <div><b>Gothram:</b> {selectedUser.ReligiousDetails?.Gothram || "--"}</div>
                      </div>
                    )}

                    {viewTab === "family" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Father Name:</b> {selectedUser.FamilyDetails?.FatherName || "--"}</div>
                        <div><b>Father Occupation:</b> {selectedUser.FamilyDetails?.FatherOccupation || "--"}</div>
                        <div><b>Mother Name:</b> {selectedUser.FamilyDetails?.MotherName || "--"}</div>
                        <div><b>Mother Occupation:</b> {selectedUser.FamilyDetails?.MotherOccupation || "--"}</div>
                        <div><b>No. of Siblings:</b> {selectedUser.FamilyDetails?.NoOfSiblings ?? "--"}</div>
                        <div><b>Family Type:</b> {selectedUser.FamilyDetails?.FamilyType || "--"}</div>
                        <div className="sm:col-span-2"><b>Family Description:</b> {selectedUser.FamilyDetails?.FamilyDescription || "--"}</div>
                      </div>
                    )}

                    {viewTab === "education" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Highest Education:</b> {selectedUser.EducationDetails?.HighestEducation || "--"}</div>
                        <div><b>Specialization:</b> {selectedUser.EducationDetails?.EducationSpecialization || "--"}</div>
                        <div><b>Occupation:</b> {selectedUser.EducationDetails?.Occupation || "--"}</div>
                        <div><b>Personal Income:</b> {selectedUser.EducationDetails?.PersonalIncome || "--"}</div>
                        <div><b>Annual Family Income:</b> {selectedUser.EducationDetails?.AnnualFamilyIncome || "--"}</div>
                        <div className="sm:col-span-2"><b>Education Details:</b> {selectedUser.EducationDetails?.EducationDetails || "--"}</div>
                        <div className="sm:col-span-2"><b>Occupation Details:</b> {selectedUser.EducationDetails?.OccupationDetails || "--"}</div>
                      </div>
                    )}

                    {viewTab === "contact" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Email:</b> {selectedUser.email || "--"}</div>
                        <div><b>Phone:</b> {selectedUser.phone || "--"}</div>
                        <div><b>City:</b> {selectedUser.ContactDetails?.City || "--"}</div>
                        <div><b>State:</b> {selectedUser.ContactDetails?.State || "--"}</div>
                        <div><b>Country:</b> {selectedUser.ContactDetails?.Country || "--"}</div>
                        <div className="sm:col-span-2"><b>Permanent Address:</b> {selectedUser.ContactDetails?.ParmanentAddress || "--"}</div>
                      </div>
                    )}

                    {viewTab === "property" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Property Type:</b> {selectedUser.PropertyDetails?.PropertyType || "--"}</div>
                        <div><b>Residence Type:</b> {selectedUser.PropertyDetails?.ResidenceType || "--"}</div>
                        <div><b>Property Size:</b> {selectedUser.PropertyDetails?.PropertySize || "--"}</div>
                        <div className="sm:col-span-2"><b>Property Description:</b> {selectedUser.PropertyDetails?.PropertyDescription || "--"}</div>
                      </div>
                    )}

                    {viewTab === "partner" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Age Range:</b> {selectedUser.PartnerPrefrences?.AgeRange?.MinAge || "--"} - {selectedUser.PartnerPrefrences?.AgeRange?.MaxAge || "--"} yrs</div>
                        <div><b>Marital Status:</b> {selectedUser.PartnerPrefrences?.MaritialStatus || "--"}</div>
                        <div><b>Religion:</b> {selectedUser.PartnerPrefrences?.Religion || "--"}</div>
                        <div><b>Caste:</b> {(selectedUser.PartnerPrefrences?.Caste || []).join(", ") || "--"}</div>
                        <div><b>Preferred Cities:</b> {(selectedUser.PartnerPrefrences?.City || []).join(", ") || "--"}</div>
                        <div><b>Education:</b> {(selectedUser.PartnerPrefrences?.HeighstEducation || []).join(", ") || "--"}</div>
                      </div>
                    )}

                    {viewTab === "photos" && (
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-bold text-gray-800 mb-2">Profile Photo</h4>
                          {selectedUser.Upload?.ProfilePhoto?.length > 0 ? (
                            <div className="flex flex-wrap gap-3">
                              {selectedUser.Upload.ProfilePhoto.map((url, idx) => (
                                <img key={idx} src={url} alt="Profile" className="h-32 w-32 rounded-xl object-cover border-2 border-red-200" />
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-gray-500">No profile photo uploaded.</p>
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 mb-2">Gallery Photos</h4>
                          {selectedUser.Upload?.Gallary?.length > 0 ? (
                            <div className="flex flex-wrap gap-3">
                              {selectedUser.Upload.Gallary.map((url, idx) => (
                                <img key={idx} src={url} alt="Gallery" className="h-28 w-28 rounded-xl object-cover border" />
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-gray-500">No gallery photos uploaded.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {viewTab === "webinar" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><b>Webinar Format:</b> {selectedUser.WebinarPreferences?.WebinarFormat || "--"}</div>
                        <div><b>Webinar Category:</b> {selectedUser.WebinarPreferences?.WebinarCategory || "--"}</div>
                        <div><b>Available Webinar Credits:</b> <span className="font-bold text-green-700">{selectedUser.webinarCredits || 0}</span></div>
                        <div><b>Match Count:</b> {selectedUser.MatchCount || 0}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
