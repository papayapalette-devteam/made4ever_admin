const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const MeetUser = require("../../models/Meet/meet_user");

const JWT_SECRET = process.env.JWT_SECRET || "Made4Ever";

const sanitizeUser = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  delete obj.password;
  return obj;
};

// POST /api/meet/signup — Step 1: Free User Account Signup
exports.meetUserSignup = async (req, res) => {
  try {
    const {
      profileFor = "Self",
      fullName,
      email,
      phone,
      password,
      agreeTerms = true,
    } = req.body;

    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, phone, and password are required.",
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedPhone = String(phone).trim();
    const cleanName = String(fullName).trim();

    const existingUser = await MeetUser.findOne({
      $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
      IsDeleted: { $ne: true },
    }).lean();

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          existingUser.email === normalizedEmail
            ? "An account with this email already exists."
            : "An account with this mobile number already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);

    const newUser = await MeetUser.create({
      profileFor,
      fullName: cleanName,
      email: normalizedEmail,
      phone: normalizedPhone,
      password: hashedPassword,
      agreeTerms: Boolean(agreeTerms),
      isProfileCompleted: false,
      PersonalDetails: {
        Name: cleanName,
      },
    });

    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, role: "meet_user" },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      success: true,
      message: "User signup successful. Please complete your profile.",
      token,
      user: sanitizeUser(newUser),
    });
  } catch (error) {
    console.error("Error in meetUserSignup:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create account.",
      error: error.message,
    });
  }
};

// PUT /api/meet/complete-profile/:id — Step 2: Complete Full Matrimonial Profile
exports.meetCompleteProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const {
      PersonalDetails,
      ReligiousDetails,
      FamilyDetails,
      EducationDetails,
      ContactDetails,
      PartnerPrefrences,
      Upload,
      PropertyDetails,
      WebinarPreferences,
    } = req.body;

    const updatePayload = {};

    if (PersonalDetails) updatePayload.PersonalDetails = PersonalDetails;
    if (ReligiousDetails) updatePayload.ReligiousDetails = ReligiousDetails;
    if (FamilyDetails) updatePayload.FamilyDetails = FamilyDetails;
    if (EducationDetails) updatePayload.EducationDetails = EducationDetails;
    if (ContactDetails) updatePayload.ContactDetails = ContactDetails;
    if (PartnerPrefrences) updatePayload.PartnerPrefrences = PartnerPrefrences;
    if (Upload) updatePayload.Upload = Upload;
    if (PropertyDetails) updatePayload.PropertyDetails = PropertyDetails;
    if (WebinarPreferences) updatePayload.WebinarPreferences = WebinarPreferences;

    if (PersonalDetails || ReligiousDetails || FamilyDetails || EducationDetails || ContactDetails) {
      updatePayload.isProfileCompleted = true;
    }

    const updatedUser = await MeetUser.findByIdAndUpdate(
      id,
      { $set: updatePayload },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "Meet user not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile completed successfully.",
      user: sanitizeUser(updatedUser),
    });
  } catch (error) {
    console.error("Error in meetCompleteProfile:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to save profile details.",
      error: error.message,
    });
  }
};

// POST /api/meet/login — Login for Meet Users
exports.meetUserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await MeetUser.findOne({
      email: String(email).trim().toLowerCase(),
      IsDeleted: { $ne: true },
    }).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const isMatch = await bcrypt.compare(String(password), user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: "meet_user" },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Error in meetUserLogin:", error);
    return res.status(500).json({
      success: false,
      message: "Login failed.",
      error: error.message,
    });
  }
};

// GET /api/meet/user/:id — Fetch single Meet User profile
exports.getMeetUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid user ID." });
    }

    const user = await MeetUser.findOne({
      _id: id,
      IsDeleted: { $ne: true },
    }).lean();

    if (!user) {
      return res.status(404).json({ success: false, message: "Meet user not found." });
    }

    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Error in getMeetUserById:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// GET /api/meet/users — List Meet Users
exports.getAllMeetUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "", category = "" } = req.query;
    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.max(parseInt(limit, 10) || 10, 1);

    const filter = { IsDeleted: { $ne: true } };
    if (category) {
      filter["WebinarPreferences.WebinarCategory"] = category;
    }
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { "PersonalDetails.Name": { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { "ContactDetails.City": { $regex: search, $options: "i" } },
      ];
    }

    const [users, total] = await Promise.all([
      MeetUser.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize)
        .lean(),
      MeetUser.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
      data: users,
    });
  } catch (error) {
    console.error("Error in getAllMeetUsers:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
