import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserCheck,
  Sparkles,
  Users,
  GraduationCap,
  MapPin,
  Home as HomeIcon,
  Heart,
  Video,
  Upload as UploadIcon,
  X,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import api from "../api";
import { showSuccessSwal, showErrorSwal } from "../utils/swal";
import { WEBINAR_CATEGORIES } from "../data/panelData";
import MagneticButton from "../components/MagneticButton";

const SECTIONS = [
  { id: 1, title: "Personal Details", icon: UserCheck },
  { id: 2, title: "Religious Details", icon: Sparkles },
  { id: 3, title: "Family Details", icon: Users },
  { id: 4, title: "Education & Career", icon: GraduationCap },
  { id: 5, title: "Contact Details", icon: MapPin },
  { id: 6, title: "Property Details", icon: HomeIcon },
  { id: 7, title: "Partner Preferences", icon: Heart },
  { id: 8, title: "Photos & Documents", icon: UploadIcon },
  { id: 9, title: "Webinar Preferences", icon: Video },
];

const toArray = (str) =>
  String(str || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export default function CompleteProfile() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("meet_user") || "{}");

  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);

  const [personalDetails, setPersonalDetails] = useState({
    Name: storedUser?.PersonalDetails?.Name || storedUser?.fullName || "",
    DateOfBirth: storedUser?.PersonalDetails?.DateOfBirth || "",
    TimeOfBirth: storedUser?.PersonalDetails?.TimeOfBirth || "",
    PlaceOfBirth: storedUser?.PersonalDetails?.PlaceOfBirth || "",
    Age: storedUser?.PersonalDetails?.Age || "",
    Complexion: storedUser?.PersonalDetails?.Complexion || "Fair",
    Height: storedUser?.PersonalDetails?.Height || `5'4"`,
    Weight: storedUser?.PersonalDetails?.Weight || "",
    MotherTongue: storedUser?.PersonalDetails?.MotherTongue || "Hindi",
    Gender: storedUser?.PersonalDetails?.Gender || "Female",
    Drinking: storedUser?.PersonalDetails?.Drinking || "No",
    Smoking: storedUser?.PersonalDetails?.Smoking || "No",
    Nri: storedUser?.PersonalDetails?.Nri || "No",
    PermanentResident: Boolean(storedUser?.PersonalDetails?.PermanentResident),
    TemporaryResident: Boolean(storedUser?.PersonalDetails?.TemporaryResident),
    NonVeg: storedUser?.PersonalDetails?.NonVeg || "No",
    Manglik: storedUser?.PersonalDetails?.Manglik || "No",
    Living: storedUser?.PersonalDetails?.Living || "With Parent/Family",
    AnyDisability: storedUser?.PersonalDetails?.AnyDisability || "None",
    MaritalStatus: storedUser?.PersonalDetails?.MaritalStatus || "Unmarried",
    HasChildren: Boolean(storedUser?.PersonalDetails?.HasChildren),
    ChildrenCount: storedUser?.PersonalDetails?.ChildrenCount || 0,
  });

  const [religiousDetails, setReligiousDetails] = useState({
    Religion: storedUser?.ReligiousDetails?.Religion || "Hindu",
    Community: storedUser?.ReligiousDetails?.Community || "Hindi",
    Caste: storedUser?.ReligiousDetails?.Caste || "",
    Gothram: storedUser?.ReligiousDetails?.Gothram || "",
  });

  const [familyDetails, setFamilyDetails] = useState({
    FatherName: storedUser?.FamilyDetails?.FatherName || "",
    MotherName: storedUser?.FamilyDetails?.MotherName || "",
    FatherOccupation: storedUser?.FamilyDetails?.FatherOccupation || "",
    MotherOccupation: storedUser?.FamilyDetails?.MotherOccupation || "",
    NoOfSiblings: storedUser?.FamilyDetails?.NoOfSiblings || 0,
    FamilyType: storedUser?.FamilyDetails?.FamilyType || "Nuclear",
    FamilyDescription: storedUser?.FamilyDetails?.FamilyDescription || "",
  });

  const [educationDetails, setEducationDetails] = useState({
    HighestEducation: storedUser?.EducationDetails?.HighestEducation || "",
    EducationSpecialization:
      storedUser?.EducationDetails?.EducationSpecialization || "",
    Occupation: storedUser?.EducationDetails?.Occupation || "",
    AnnualFamilyIncome:
      storedUser?.EducationDetails?.AnnualFamilyIncome || "",
    PersonalIncome: storedUser?.EducationDetails?.PersonalIncome || "",
    EducationDetails: storedUser?.EducationDetails?.EducationDetails || "",
    OccupationDetails: storedUser?.EducationDetails?.OccupationDetails || "",
  });

  const [contactDetails, setContactDetails] = useState({
    ParmanentAddress: storedUser?.ContactDetails?.ParmanentAddress || "",
    Country: storedUser?.ContactDetails?.Country || "India",
    State: storedUser?.ContactDetails?.State || "",
    City: storedUser?.ContactDetails?.City || "",
  });

  const [propertyDetails, setPropertyDetails] = useState({
    PropertyType:
      storedUser?.PropertyDetails?.PropertyType || "Independent House/Villa",
    ResidentialType: storedUser?.PropertyDetails?.ResidentialType || "Owned",
    PropertySize: storedUser?.PropertyDetails?.PropertySize || "",
    PropertyDescription:
      storedUser?.PropertyDetails?.PropertyDescription || "",
    AcceptTerms: true,
  });

  const [partnerPref, setPartnerPref] = useState({
    MinAge: storedUser?.PartnerPrefrences?.AgeRange?.MinAge || 24,
    MaxAge: storedUser?.PartnerPrefrences?.AgeRange?.MaxAge || 32,
    MinHeight: storedUser?.PartnerPrefrences?.HeightRange?.MinHeight || `5'0"`,
    MaxHeight: storedUser?.PartnerPrefrences?.HeightRange?.MaxHeight || `6'0"`,
    MaritialStatus:
      storedUser?.PartnerPrefrences?.MaritialStatus || "Unmarried",
    HasChildren: Boolean(storedUser?.PartnerPrefrences?.HasChildren),
    ChildrenCount: storedUser?.PartnerPrefrences?.ChildrenCount || 0,
    NonVeg: storedUser?.PartnerPrefrences?.NonVeg || "No",
    Manglik: storedUser?.PartnerPrefrences?.Manglik || "No",
    Nri: storedUser?.PartnerPrefrences?.Nri || "No",
    Religion: storedUser?.PartnerPrefrences?.Religion || "Hindu",
    Community: storedUser?.PartnerPrefrences?.Community || "Hindi",
    CasteText: (storedUser?.PartnerPrefrences?.Caste || []).join(", "),
    GothramText: (storedUser?.PartnerPrefrences?.Gothram || []).join(", "),
    MotherTongueText: (
      storedUser?.PartnerPrefrences?.MotherTongue || ["Hindi", "English"]
    ).join(", "),
    AnnualFamilyIncome:
      storedUser?.PartnerPrefrences?.AnnualFamilyIncome || "",
    PersonalIncome: storedUser?.PartnerPrefrences?.PersonalIncome || "",
    HeighstEducationText: (
      storedUser?.PartnerPrefrences?.HeighstEducation || []
    ).join(", "),
    OccupationText: (storedUser?.PartnerPrefrences?.Occupation || []).join(", "),
    CountryText: (
      storedUser?.PartnerPrefrences?.Country || ["India"]
    ).join(", "),
    StateText: (storedUser?.PartnerPrefrences?.State || []).join(", "),
    CityText: (storedUser?.PartnerPrefrences?.City || []).join(", "),
  });

  const [webinarPreferences, setWebinarPreferences] = useState({
    WebinarFormat:
      storedUser?.WebinarPreferences?.WebinarFormat || "Both (Group + 1-to-1)",
    WebinarCategory:
      storedUser?.WebinarPreferences?.WebinarCategory ||
      WEBINAR_CATEGORIES[0].title,
  });

  const [uploadData, setUploadData] = useState({
    ProfilePhoto: storedUser?.Upload?.ProfilePhoto || [],
    IdentityType: storedUser?.Upload?.IdentityType || "Aadhaar Card",
    IdentityNumber: storedUser?.Upload?.IdentityNumber || "",
    IdentityImage: storedUser?.Upload?.IdentityImage || [],
    Gallary: storedUser?.Upload?.Gallary || [],
  });
  const [uploadingField, setUploadingField] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const makeUpdater = (setter) => (e) => {
    const { name, value, type, checked } = e.target;
    setter((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileUpload = async (field, files) => {
    if (!files || files.length === 0) return;
    const fileList = Array.from(files);

    if (field === "ProfilePhoto" && fileList.length > 1) {
      showErrorSwal({
        title: "Limit Reached",
        text: "You can upload 1 Profile Photo.",
      });
      return;
    }

    if (field === "Gallary") {
      const existingCount = uploadData.Gallary?.length || 0;
      if (existingCount + fileList.length > 4) {
        showErrorSwal({
          title: "Gallery Limit (Max 4)",
          text: `You can upload maximum 4 gallery photos (${existingCount}/4 already uploaded).`,
        });
        return;
      }
    }

    try {
      setUploadingField(field);
      const formData = new FormData();
      fileList.forEach((f) => formData.append("files", f));
      const res = await api.post("api/upload/upload-files", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const urls = res.data?.urls || [];
      setUploadData((prev) => ({
        ...prev,
        [field]:
          field === "ProfilePhoto"
            ? urls.slice(0, 1)
            : [...(prev[field] || []), ...urls],
      }));
    } catch (err) {
      showErrorSwal({
        title: "Upload Failed",
        text: err.response?.data?.message || "Could not upload file.",
      });
    } finally {
      setUploadingField("");
    }
  };

  const handleRemoveUpload = (field, idx) => {
    setUploadData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 9) {
      setStep((s) => s + 1);
      return;
    }

    if (!storedUser?._id) {
      showErrorSwal({ title: "Session Expired", text: "Please sign in again." });
      return;
    }

    try {
      setSaving(true);
      const payload = {
        PersonalDetails: {
          ...personalDetails,
          Age: Number(personalDetails.Age) || 0,
          ChildrenCount: Number(personalDetails.ChildrenCount) || 0,
        },
        ReligiousDetails: religiousDetails,
        FamilyDetails: {
          ...familyDetails,
          NoOfSiblings: Number(familyDetails.NoOfSiblings) || 0,
        },
        EducationDetails: educationDetails,
        ContactDetails: contactDetails,
        PropertyDetails: propertyDetails,
        PartnerPrefrences: {
          AgeRange: {
            MinAge: Number(partnerPref.MinAge) || 24,
            MaxAge: Number(partnerPref.MaxAge) || 32,
          },
          HeightRange: {
            MinHeight: partnerPref.MinHeight,
            MaxHeight: partnerPref.MaxHeight,
          },
          MaritialStatus: partnerPref.MaritialStatus,
          HasChildren: partnerPref.HasChildren,
          ChildrenCount: Number(partnerPref.ChildrenCount) || 0,
          NonVeg: partnerPref.NonVeg,
          Manglik: partnerPref.Manglik,
          Nri: partnerPref.Nri,
          Religion: partnerPref.Religion,
          Community: partnerPref.Community,
          Caste: toArray(partnerPref.CasteText),
          Gothram: toArray(partnerPref.GothramText),
          MotherTongue: toArray(partnerPref.MotherTongueText),
          AnnualFamilyIncome: partnerPref.AnnualFamilyIncome,
          PersonalIncome: partnerPref.PersonalIncome,
          HeighstEducation: toArray(partnerPref.HeighstEducationText),
          Occupation: toArray(partnerPref.OccupationText),
          Country: toArray(partnerPref.CountryText),
          State: toArray(partnerPref.StateText),
          City: toArray(partnerPref.CityText),
        },
        Upload: {
          ...uploadData,
          IdentityNumber: Number(uploadData.IdentityNumber) || 0,
        },
        WebinarPreferences: webinarPreferences,
      };

      const res = await api.put(
        `api/meet/complete-profile/${storedUser._id}`,
        payload
      );
      if (res.data?.user) {
        localStorage.setItem("meet_user", JSON.stringify(res.data.user));
      }
      await showSuccessSwal({
        title: "Profile Saved!",
        text: "Your matrimonial profile has been updated successfully.",
        confirmButtonText: "View My Profile",
      });
      navigate("/my-profile");
    } catch (err) {
      showErrorSwal({
        title: "Save Failed",
        text:
          err.response?.data?.message || err.message || "Failed to save profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-heading)] focus:border-[var(--color-primary)] focus:outline-none";
  const labelClass =
    "block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5";

  return (
    <div className="max-w-6xl mx-auto rounded-[2rem] border border-[var(--border-subtle)] bg-white p-6 sm:p-9 shadow-[var(--shadow-elevated)] space-y-6">
      <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-heading)]">
            Complete / Edit Your Profile
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            Update all 8 sections of your matrimonial profile.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            const active = step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[var(--color-primary)] text-white shadow-sm"
                    : "bg-[var(--bg-warm)] text-[var(--text-body)] hover:bg-[var(--bg-soft)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>
                  {s.id}. {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. PERSONAL DETAILS */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              1. Personal Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Candidate Name</label>
                <input
                  type="text"
                  required
                  name="Name"
                  value={personalDetails.Name}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Gender</label>
                <select
                  name="Gender"
                  value={personalDetails.Gender}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="Female">Female (Bride)</option>
                  <option value="Male">Male (Groom)</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Marital Status</label>
                <select
                  name="MaritalStatus"
                  value={personalDetails.MaritalStatus}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="Unmarried">Unmarried</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed / Widower</option>
                  <option value="Awaiting Divorce">Awaiting Divorce</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Date of Birth</label>
                <input
                  type="date"
                  name="DateOfBirth"
                  value={personalDetails.DateOfBirth}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Time of Birth</label>
                <input
                  type="text"
                  name="TimeOfBirth"
                  value={personalDetails.TimeOfBirth}
                  onChange={makeUpdater(setPersonalDetails)}
                  placeholder="e.g. 10:30 AM"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Place of Birth</label>
                <input
                  type="text"
                  name="PlaceOfBirth"
                  value={personalDetails.PlaceOfBirth}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Age (Years)</label>
                <input
                  type="number"
                  min="18"
                  max="75"
                  name="Age"
                  value={personalDetails.Age}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Height</label>
                <input
                  type="text"
                  name="Height"
                  value={personalDetails.Height}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Weight (kg)</label>
                <input
                  type="text"
                  name="Weight"
                  value={personalDetails.Weight}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Complexion</label>
                <select
                  name="Complexion"
                  value={personalDetails.Complexion}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="Very Fair">Very Fair</option>
                  <option value="Fair">Fair</option>
                  <option value="Wheatish">Wheatish</option>
                  <option value="Dark">Dark</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Mother Tongue</label>
                <input
                  type="text"
                  name="MotherTongue"
                  value={personalDetails.MotherTongue}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Non-Veg</label>
                <select
                  name="NonVeg"
                  value={personalDetails.NonVeg}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="No">No (Vegetarian)</option>
                  <option value="Yes">Yes</option>
                  <option value="Eggetarian">Eggetarian</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Manglik</label>
                <select
                  name="Manglik"
                  value={personalDetails.Manglik}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                  <option value="Anshik">Anshik</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Drinking</label>
                <select
                  name="Drinking"
                  value={personalDetails.Drinking}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                  <option value="Occasionally">Occasionally</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Smoking</label>
                <select
                  name="Smoking"
                  value={personalDetails.Smoking}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>NRI Status</label>
                <select
                  name="Nri"
                  value={personalDetails.Nri}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                >
                  <option value="No">No (India)</option>
                  <option value="Yes">Yes (NRI)</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Living Arrangement</label>
                <input
                  type="text"
                  name="Living"
                  value={personalDetails.Living}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Any Disability</label>
                <input
                  type="text"
                  name="AnyDisability"
                  value={personalDetails.AnyDisability}
                  onChange={makeUpdater(setPersonalDetails)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. RELIGIOUS DETAILS */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              2. Religious Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Religion</label>
                <select
                  name="Religion"
                  value={religiousDetails.Religion}
                  onChange={makeUpdater(setReligiousDetails)}
                  className={inputClass}
                >
                  <option value="Hindu">Hindu</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Jain">Jain</option>
                  <option value="Christian">Christian</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Community</label>
                <input
                  type="text"
                  name="Community"
                  value={religiousDetails.Community}
                  onChange={makeUpdater(setReligiousDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Caste</label>
                <input
                  type="text"
                  name="Caste"
                  value={religiousDetails.Caste}
                  onChange={makeUpdater(setReligiousDetails)}
                  placeholder="e.g. Arora, Khatri, Baniya"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Gothram</label>
                <input
                  type="text"
                  name="Gothram"
                  value={religiousDetails.Gothram}
                  onChange={makeUpdater(setReligiousDetails)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* 3. FAMILY DETAILS */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              3. Family Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Father's Name</label>
                <input
                  type="text"
                  name="FatherName"
                  value={familyDetails.FatherName}
                  onChange={makeUpdater(setFamilyDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Mother's Name</label>
                <input
                  type="text"
                  name="MotherName"
                  value={familyDetails.MotherName}
                  onChange={makeUpdater(setFamilyDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Father's Occupation</label>
                <input
                  type="text"
                  name="FatherOccupation"
                  value={familyDetails.FatherOccupation}
                  onChange={makeUpdater(setFamilyDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Mother's Occupation</label>
                <input
                  type="text"
                  name="MotherOccupation"
                  value={familyDetails.MotherOccupation}
                  onChange={makeUpdater(setFamilyDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>No. of Siblings</label>
                <input
                  type="number"
                  min="0"
                  name="NoOfSiblings"
                  value={familyDetails.NoOfSiblings}
                  onChange={makeUpdater(setFamilyDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Family Type</label>
                <select
                  name="FamilyType"
                  value={familyDetails.FamilyType}
                  onChange={makeUpdater(setFamilyDetails)}
                  className={inputClass}
                >
                  <option value="Nuclear">Nuclear</option>
                  <option value="Joint">Joint</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>Family Description</label>
              <textarea
                rows={3}
                name="FamilyDescription"
                value={familyDetails.FamilyDescription}
                onChange={makeUpdater(setFamilyDetails)}
                placeholder="Share family values and background..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 4. EDUCATION & CAREER */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              4. Education & Career Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Highest Education</label>
                <input
                  type="text"
                  name="HighestEducation"
                  value={educationDetails.HighestEducation}
                  onChange={makeUpdater(setEducationDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Specialization</label>
                <input
                  type="text"
                  name="EducationSpecialization"
                  value={educationDetails.EducationSpecialization}
                  onChange={makeUpdater(setEducationDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Occupation</label>
                <input
                  type="text"
                  name="Occupation"
                  value={educationDetails.Occupation}
                  onChange={makeUpdater(setEducationDetails)}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Personal Income</label>
                <input
                  type="text"
                  name="PersonalIncome"
                  value={educationDetails.PersonalIncome}
                  onChange={makeUpdater(setEducationDetails)}
                  placeholder="e.g. INR 20 Lakh To 25 Lakh"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Annual Family Income</label>
                <input
                  type="text"
                  name="AnnualFamilyIncome"
                  value={educationDetails.AnnualFamilyIncome}
                  onChange={makeUpdater(setEducationDetails)}
                  placeholder="e.g. INR 40 Lakh To 50 Lakh"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Education Details</label>
                <input
                  type="text"
                  name="EducationDetails"
                  value={educationDetails.EducationDetails}
                  onChange={makeUpdater(setEducationDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Occupation Details</label>
                <input
                  type="text"
                  name="OccupationDetails"
                  value={educationDetails.OccupationDetails}
                  onChange={makeUpdater(setEducationDetails)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* 5. CONTACT DETAILS */}
        {step === 5 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              5. Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Country</label>
                <input
                  type="text"
                  name="Country"
                  value={contactDetails.Country}
                  onChange={makeUpdater(setContactDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>State</label>
                <input
                  type="text"
                  name="State"
                  value={contactDetails.State}
                  onChange={makeUpdater(setContactDetails)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>City</label>
                <input
                  type="text"
                  name="City"
                  value={contactDetails.City}
                  onChange={makeUpdater(setContactDetails)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Permanent Address</label>
              <textarea
                rows={3}
                name="ParmanentAddress"
                value={contactDetails.ParmanentAddress}
                onChange={makeUpdater(setContactDetails)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 6. PROPERTY DETAILS */}
        {step === 6 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              6. Property Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Property Type</label>
                <select
                  name="PropertyType"
                  value={propertyDetails.PropertyType}
                  onChange={makeUpdater(setPropertyDetails)}
                  className={inputClass}
                >
                  <option value="Independent House/Villa">Independent House / Villa</option>
                  <option value="Residential Apartment">Residential Apartment</option>
                  <option value="Builder Floor">Builder Floor</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Residential Type</label>
                <select
                  name="ResidentialType"
                  value={propertyDetails.ResidentialType}
                  onChange={makeUpdater(setPropertyDetails)}
                  className={inputClass}
                >
                  <option value="Owned">Owned</option>
                  <option value="Rented">Rented</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Property Size</label>
                <input
                  type="text"
                  name="PropertySize"
                  value={propertyDetails.PropertySize}
                  onChange={makeUpdater(setPropertyDetails)}
                  placeholder="e.g. 200 GAJ"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Property Description</label>
              <textarea
                rows={3}
                name="PropertyDescription"
                value={propertyDetails.PropertyDescription}
                onChange={makeUpdater(setPropertyDetails)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 7. PARTNER PREFERENCES */}
        {step === 7 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              7. Partner Preferences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Min Age</label>
                <input
                  type="number"
                  name="MinAge"
                  value={partnerPref.MinAge}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Max Age</label>
                <input
                  type="number"
                  name="MaxAge"
                  value={partnerPref.MaxAge}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Min Height</label>
                <input
                  type="text"
                  name="MinHeight"
                  value={partnerPref.MinHeight}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Max Height</label>
                <input
                  type="text"
                  name="MaxHeight"
                  value={partnerPref.MaxHeight}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Marital Status</label>
                <select
                  name="MaritialStatus"
                  value={partnerPref.MaritialStatus}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                >
                  <option value="Unmarried">Unmarried</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                  <option value="Any">Any</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Religion</label>
                <input
                  type="text"
                  name="Religion"
                  value={partnerPref.Religion}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Community</label>
                <input
                  type="text"
                  name="Community"
                  value={partnerPref.Community}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Preferred Castes (comma separated)</label>
                <input
                  type="text"
                  name="CasteText"
                  value={partnerPref.CasteText}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Preferred Education</label>
                <input
                  type="text"
                  name="HeighstEducationText"
                  value={partnerPref.HeighstEducationText}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Preferred Occupation</label>
                <input
                  type="text"
                  name="OccupationText"
                  value={partnerPref.OccupationText}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Preferred Country</label>
                <input
                  type="text"
                  name="CountryText"
                  value={partnerPref.CountryText}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Preferred States</label>
                <input
                  type="text"
                  name="StateText"
                  value={partnerPref.StateText}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Preferred Cities</label>
                <input
                  type="text"
                  name="CityText"
                  value={partnerPref.CityText}
                  onChange={makeUpdater(setPartnerPref)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* 8. PHOTOS & DOCUMENTS (UPLOAD) */}
        {step === 8 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              8. Photos & Documents Upload
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Identity Type</label>
                <select
                  name="IdentityType"
                  value={uploadData.IdentityType}
                  onChange={makeUpdater(setUploadData)}
                  className={inputClass}
                >
                  <option value="Aadhaar Card">Aadhaar Card</option>
                  <option value="PAN Card">PAN Card</option>
                  <option value="Passport">Passport</option>
                  <option value="Driving License">Driving License</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Identity Number</label>
                <input
                  type="number"
                  name="IdentityNumber"
                  value={uploadData.IdentityNumber}
                  onChange={makeUpdater(setUploadData)}
                  placeholder="Enter ID number"
                  className={inputClass}
                />
              </div>
            </div>

            {[
              { field: "ProfilePhoto", label: "Profile Photo (Max 1)", accept: "image/*", multiple: false },
              { field: "IdentityImage", label: "Identity Document Image", accept: "image/*", multiple: true },
              { field: "Gallary", label: `Gallery Photos (${uploadData.Gallary?.length || 0}/4 Max)`, accept: "image/*", multiple: true },
            ].map((item) => (
              <div key={item.field} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-heading)]">
                    {item.label}
                  </label>
                  <input
                    type="file"
                    accept={item.accept}
                    multiple={item.multiple}
                    onChange={(e) => handleFileUpload(item.field, e.target.files)}
                    className="text-xs"
                  />
                </div>
                {uploadingField === item.field && (
                  <p className="text-xs font-semibold text-[var(--color-primary)]">
                    Uploading...
                  </p>
                )}
                {uploadData[item.field]?.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {uploadData[item.field].map((url, idx) => (
                      <div key={idx} className="relative">
                        <img src={url} alt={item.label} className="h-20 w-20 rounded-lg object-cover border" />
                        <button
                          type="button"
                          onClick={() => handleRemoveUpload(item.field, idx)}
                          className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 9. WEBINAR PREFERENCES */}
        {step === 9 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-heading)]">
              8. Webinar Preferences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Preferred Webinar Format</label>
                <select
                  name="WebinarFormat"
                  value={webinarPreferences.WebinarFormat}
                  onChange={makeUpdater(setWebinarPreferences)}
                  className={inputClass}
                >
                  <option value="Both (Group + 1-to-1)">
                    Both (Group + 1-to-1 Webinars)
                  </option>
                  <option value="1-to-1 Private Family Webinar">
                    1-to-1 Private Family Webinar
                  </option>
                  <option value="Group Category Webinar">
                    Group Category Webinar
                  </option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Preferred Webinar Category</label>
                <select
                  name="WebinarCategory"
                  value={webinarPreferences.WebinarCategory}
                  onChange={makeUpdater(setWebinarPreferences)}
                  className={inputClass}
                >
                  {WEBINAR_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--text-heading)] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </button>
          ) : (
            <span />
          )}

          <MagneticButton type="submit" disabled={saving}>
            {saving
              ? "Saving..."
              : step < 9
              ? "Save & Next"
              : "Save Complete Profile"}
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </form>
    </div>
  );
}
