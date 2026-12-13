const mongoose = require("mongoose");

const PersonalDetailsSchema = new mongoose.Schema({
  Name: { type: String, default: "" },
  DateOfBirth: { type: String, default: "" },
  TimeOfBirth: { type: String, default: "" },
  PlaceOfBirth: { type: String, default: "" },
  Age: { type: Number, default: 0 },
  Complexion: { type: String, default: "" },
  Height: { type: String, default: "" },
  Weight: { type: String, default: "" },
  MotherTongue: { type: String, default: "" },
  Gender: { type: String, default: "" },
  Drinking: { type: String, default: "" },
  Smoking: { type: String, default: "" },
  Nri: { type: String, default: "" },
  PermanentResident: { type: Boolean, default: false },
  TemporaryResident: { type: Boolean, default: false },
  NonVeg: { type: String, default: "" },
  Manglik: { type: String, default: "" },
  Living: { type: String, default: "" },
  AnyDisability: { type: String, default: "" },
  MaritalStatus: { type: String, default: "" },
  HasChildren: { type: Boolean, default: false },
  ChildrenCount: { type: Number, default: 0 },
});

const ReligiousDetailsSchema = new mongoose.Schema({
  Community: { type: String, default: "" },
  Caste: { type: String, default: "" },
  Religion: { type: String, default: "" },
  Gothram: { type: String, default: "" },
});

const FamilyDetailsSchema = new mongoose.Schema({
  FatherName: { type: String, default: "" },
  MotherName: { type: String, default: "" },
  FatherOccupation: { type: String, default: "" },
  MotherOccupation: { type: String, default: "" },
  NoOfSiblings: { type: Number, default: 0 },
  FamilyType: { type: String, default: "" },
  FamilyDescription: { type: String, default: "" },
});

const EducationDetailsSchema = new mongoose.Schema({
  HighestEducation: { type: String, default: "" },
  EducationSpecialization: { type: String, default: "" },
  Occupation: { type: String, default: "" },
  AnnualFamilyIncome: { type: String, default: "" },
  PersonalIncome: { type: String, default: "" },
  EducationDetails: { type: String, default: "" },
  OccupationDetails: { type: String, default: "" },
});

const ContactDetailsSchema = new mongoose.Schema({
  ParmanentAddress: { type: String, default: "" },
  Country: { type: String, default: "" },
  State: { type: String, default: "" },
  City: { type: String, default: "" },
});

const PartnerPrefrencesSchema = new mongoose.Schema({
  AgeRange: {
    MinAge: { type: Number },
    MaxAge: { type: Number },
  },
  HeightRange: {
    MinHeight: { type: String },
    MaxHeight: { type: String },
  },
  MaritialStatus: { type: String, default: "" },
  HasChildren: { type: Boolean, default: false },
  ChildrenCount: { type: Number, default: 0 },
  NonVeg: { type: String, default: "" },
  Manglik: { type: String, default: "" },
  Nri: { type: String, default: "" },
  PermanentResident: { type: Boolean, default: false },
  TemporaryResident: { type: Boolean, default: false },
  Community: { type: String, default: "" },
  Religion: { type: String, default: "" },
  Caste: { type: Array, default: [] },
  Gothram: { type: Array, default: [] },
  MotherTongue: { type: Array, default: [] },
  AnnualFamilyIncome: { type: String, default: "" },
  PersonalIncome: { type: String, default: "" },
  PropertySize: { type: Array, default: [] },
  HeighstEducation: { type: Array, default: [] },
  Occupation: { type: Array, default: [] },
  Country: { type: Array, default: [] },
  State: { type: Array, default: [] },
  City: { type: Array, default: [] },
});

const UploadSchema = new mongoose.Schema({
  ProfilePhoto: { type: Array, default: [] },
  IdentityType: { type: String, default: "" },
  IdentityNumber: { type: Number, default: 0 },
  IdentityImage: { type: Array, default: [] },
  AudioVideo: { type: Array, default: [] },
  Gallary: { type: Array, default: [] },
});

const PropertyDetailsSchema = new mongoose.Schema({
  PropertyType: { type: String, default: "" },
  ResidentialType: { type: String, default: "" },
  PropertySize: { type: String, default: "" },
  PropertyDescription: { type: String, default: "" },
  AcceptTerms: { type: Boolean, default: false },
});

const WebinarPreferencesSchema = new mongoose.Schema(
  {
    WebinarFormat: { type: String, default: "Both (Group + 1-to-1)" },
    WebinarCategory: { type: String, default: "" },
  },
  { _id: false }
);

const MeetUserSchema = new mongoose.Schema(
  {
    // Account signup fields
    profileFor: { type: String, default: "Self" },
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, select: false },
    agreeTerms: { type: Boolean, default: true },
    isProfileCompleted: { type: Boolean, default: false },

    // Webinar preference
    WebinarPreferences: {
      type: WebinarPreferencesSchema,
      default: () => ({}),
    },

    // Full matrimonial profile schemas (matching add_new_profile.js)
    MatchCount: { type: Number, default: 0 },
    webinarCredits: { type: Number, default: 0 },
    PersonalDetails: { type: PersonalDetailsSchema, default: () => ({}) },
    ReligiousDetails: { type: ReligiousDetailsSchema, default: () => ({}) },
    FamilyDetails: { type: FamilyDetailsSchema, default: () => ({}) },
    EducationDetails: { type: EducationDetailsSchema, default: () => ({}) },
    ContactDetails: { type: ContactDetailsSchema, default: () => ({}) },
    PartnerPrefrences: { type: PartnerPrefrencesSchema, default: () => ({}) },
    Upload: { type: UploadSchema, default: () => ({}) },
    PropertyDetails: { type: PropertyDetailsSchema, default: () => ({}) },

    IsActive: { type: Boolean, default: true },
    IsDeleted: { type: Boolean, default: false },
    DeletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

MeetUserSchema.index({ IsDeleted: 1, createdAt: -1 });
MeetUserSchema.index({ "WebinarPreferences.WebinarCategory": 1 });

module.exports = mongoose.model("MeetUser", MeetUserSchema);
