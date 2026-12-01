import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Building2, Mail, MapPin, Phone } from "lucide-react";
import api from "../../../api";
import Adminheader from "../adminheader";
import Adminsidebar from "../adminsidebar";

const TAB_LABELS = {
  PersonalDetails: "Personal Details",
  ReligiousDetails: "Religious Details",
  FamilyDetails: "Family Details",
  EducationDetails: "Education Details",
  ContactDetails: "Contact Details",
  PropertyDetails: "Property Details",
  PartnerPrefrences: "Partner Preferences",
  Upload: "Photos & Documents",
  Bureau: "Bureau Details",
};

const TABS = Object.keys(TAB_LABELS);

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) {
    const filtered = value.filter((v) => v !== null && v !== undefined && v !== "");
    return filtered.length > 0 ? filtered.join(", ") : "—";
  }
  if (typeof value === "object") {
    const parts = Object.entries(value)
      .filter(([, v]) => v !== null && v !== undefined && v !== "")
      .map(([k, v]) => `${k.replace(/([A-Z])/g, " $1").trim()}: ${v}`);
    return parts.length > 0 ? parts.join(" | ") : "—";
  }
  return String(value);
};

export default function ViewProfile() {
  const [activeTab, setActiveTab] = useState("PersonalDetails");
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  const searchId = new URLSearchParams(location.search).get("id");
  const userId = location.state?.id || searchId;

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const resp = await api.get(`api/user/get-profile-by-id/${userId}`);
        const cleanData = Object.fromEntries(
          Object.entries(resp.data || {}).map(([key, val]) => {
            if (val && typeof val === "object" && !Array.isArray(val) && "_id" in val) {
              const { _id, ...rest } = val;
              return [key, rest];
            }
            return [key, val];
          })
        );
        setUserProfile(cleanData);
      } catch (error) {
        console.error("Error fetching profile details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [userId]);

  const renderDetails = (data, tabName) => {
    if (!data || typeof data !== "object") {
      return (
        <p className="text-gray-500 text-sm col-span-full">
          No data available for this section.
        </p>
      );
    }

    if (tabName === "Upload") {
      return (
        <div className="space-y-6 col-span-full">
          {data.ProfilePhoto?.length > 0 && (
            <div>
              <h4 className="font-semibold text-rose-700 mb-2">Profile Photo</h4>
              <div className="flex flex-wrap gap-3">
                {data.ProfilePhoto.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="Profile"
                    className="w-24 sm:w-28 h-24 sm:h-28 object-cover rounded-xl border-2 border-rose-200 shadow-md hover:scale-105 transition"
                  />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border-b border-rose-100 py-2">
              <span className="font-medium text-gray-600">Identity Type:</span>
              <p className="text-gray-900">{data.IdentityType || "—"}</p>
            </div>
            <div className="border-b border-rose-100 py-2">
              <span className="font-medium text-gray-600">Identity Number:</span>
              <p className="text-gray-900">{data.IdentityNumber || "—"}</p>
            </div>
          </div>

          {data.IdentityImage?.length > 0 && (
            <div>
              <h4 className="font-semibold text-rose-700 mb-2">Identity Images</h4>
              <div className="flex flex-wrap gap-3">
                {data.IdentityImage.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="Identity"
                    className="w-24 sm:w-28 h-24 sm:h-28 object-cover rounded-xl border-2 border-rose-200 shadow-sm hover:scale-105 transition"
                  />
                ))}
              </div>
            </div>
          )}

          {data.Gallary?.length > 0 && (
            <div>
              <h4 className="font-semibold text-rose-700 mb-2">Gallery</h4>
              <div className="flex flex-wrap gap-3">
                {data.Gallary.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="Gallery"
                    className="w-24 sm:w-28 h-24 sm:h-28 object-cover rounded-xl border-2 border-rose-200 shadow-sm hover:scale-105 transition"
                  />
                ))}
              </div>
            </div>
          )}

          {data.AudioVideo?.length > 0 && (
            <div>
              <h4 className="font-semibold text-rose-700 mb-2">Audio / Video</h4>
              <div className="flex flex-wrap gap-3">
                {data.AudioVideo.map((file, i) => (
                  <video
                    key={i}
                    src={file}
                    controls
                    className="w-40 sm:w-48 h-28 sm:h-32 rounded-xl border-2 border-rose-200 shadow-md"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    return Object.entries(data).map(([key, value]) => (
      <div
        key={key}
        className="flex flex-col sm:flex-row sm:justify-between border-b border-rose-100 py-2 hover:bg-rose-50 rounded-lg px-2 gap-1"
      >
        <span className="font-medium text-gray-700 capitalize">
          {key.replace(/([A-Z])/g, " $1").replace(/_/g, " ").trim()}
        </span>
        <span className="text-gray-900 text-sm sm:text-base sm:text-right">
          {formatValue(value)}
        </span>
      </div>
    ));
  };

  const bureau = userProfile?.Bureau;
  const profileImage =
    userProfile?.Upload?.ProfilePhoto?.[0] ||
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  return (
    <div>
      <Adminheader />
      <div className="layout">
        <Adminsidebar />
        <div className="content-wrapper">
          <div className="main-content space-y-6">
            <div>
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            </div>

            {loading ? (
              <div className="bg-white rounded-2xl p-8 text-center text-gray-600 shadow-sm">
                Loading profile details...
              </div>
            ) : !userProfile ? (
              <div className="bg-white rounded-2xl p-8 text-center text-gray-600 shadow-sm">
                Profile not found or missing profile ID.
              </div>
            ) : (
              <>
                {/* Top Summary + Bureau Card */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white border border-rose-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-5">
                    <img
                      src={profileImage}
                      alt={userProfile?.PersonalDetails?.Name || "Profile"}
                      className="w-28 h-28 rounded-2xl object-cover border-2 border-rose-300 shadow-md shrink-0"
                    />
                    <div className="flex-1 text-center sm:text-left space-y-2">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <h2 className="text-2xl font-bold text-rose-800">
                          {userProfile?.PersonalDetails?.Name || "User Name"}
                        </h2>
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                            userProfile?.IsActive
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {userProfile?.IsActive ? "Active" : "Blocked"}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm">
                        {userProfile?.PersonalDetails?.Age || "—"} yrs •{" "}
                        {userProfile?.PersonalDetails?.Gender || "—"} •{" "}
                        {userProfile?.PersonalDetails?.MaritalStatus || "—"}
                      </p>
                      <p className="text-gray-600 text-sm flex items-center justify-center sm:justify-start gap-1">
                        <MapPin className="h-4 w-4 text-rose-500" />
                        {[
                          userProfile?.ContactDetails?.City,
                          userProfile?.ContactDetails?.State,
                          userProfile?.ContactDetails?.Country,
                        ]
                          .filter(Boolean)
                          .join(", ") || "—"}
                      </p>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-700 pt-1">
                        <span>
                          <b>Height:</b> {userProfile?.PersonalDetails?.Height || "—"}
                        </span>
                        <span>
                          <b>Weight:</b> {userProfile?.PersonalDetails?.Weight || "—"}
                        </span>
                        <span>
                          <b>Match Count:</b> {userProfile?.MatchCount ?? 0}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bureau Details Card */}
                  <div className="bg-white border border-rose-200 rounded-2xl p-5 shadow-sm space-y-2">
                    <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-2">
                      <Building2 className="h-4 w-4 text-red-600" />
                      Bureau Details
                    </h3>
                    {bureau && typeof bureau === "object" ? (
                      <div className="space-y-1.5 text-sm text-gray-700">
                        <p>
                          <b>Bureau Name:</b>{" "}
                          {bureau.registered_business_name || bureau.name || "N/A"}
                        </p>
                        {bureau.name && (
                          <p>
                            <b>Owner Name:</b> {bureau.name}
                          </p>
                        )}
                        <p className="flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                          <span>
                            <b>Contact:</b> {bureau.mobile_number || "N/A"}
                          </span>
                        </p>
                        <p className="flex items-center gap-1.5 break-all">
                          <Mail className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                          <span>
                            <b>Email:</b> {bureau.email || "N/A"}
                          </span>
                        </p>
                        <p>
                          <b>Address:</b> {bureau.address || "N/A"}
                        </p>
                        {bureau.current_plan && (
                          <p>
                            <b>Plan:</b> {bureau.current_plan}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">
                        No bureau details available.
                      </p>
                    )}
                  </div>
                </div>

                {/* Detailed Tabs */}
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="w-full lg:w-1/4 bg-white border border-rose-200 shadow-sm rounded-2xl p-4">
                    <ul className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-2 lg:pb-0">
                      {TABS.map((tab) => (
                        <li
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`cursor-pointer flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                            activeTab === tab
                              ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-sm"
                              : "text-gray-700 hover:bg-rose-50"
                          }`}
                        >
                          {TAB_LABELS[tab]}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="w-full lg:w-3/4 bg-white border border-rose-200 shadow-sm rounded-2xl p-5">
                    <h3 className="text-xl font-semibold mb-4 text-rose-700 border-b pb-3 border-rose-200">
                      {TAB_LABELS[activeTab]}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {renderDetails(userProfile[activeTab], activeTab)}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
