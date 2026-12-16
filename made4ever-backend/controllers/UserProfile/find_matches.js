const UserProfile = require("../../models/AddProfile/add_new_profile");

// Convert height "5'6" or "5'11\"" -> inches
const heightToInches = (h) => {
  if (!h) return 0;
  const cleaned = String(h).replace(/"/g, "").trim();
  const [feet, inches] = cleaned.split("'").map((n) => parseInt(n, 10) || 0);
  return feet * 12 + inches;
};

const isAnyValue = (val) => {
  if (!val) return true;
  const s = String(val).trim().toLowerCase();
  return s === "" || s === "any" || s === "doesn't matter" || s === "does not matter";
};

// Calculate match score for one direction (A -> B OR B -> A)
const calculateMatchScore = (prefs, person) => {
  if (!prefs) return 0;

  // Hard filter: Marital Status mismatch -> 0% (no match)
  if (!isAnyValue(prefs.MaritialStatus)) {
    const pStatus = String(person.PersonalDetails?.MaritalStatus || "").trim().toLowerCase();
    const prefStatus = String(prefs.MaritialStatus).trim().toLowerCase();
    if (pStatus && pStatus !== prefStatus) {
      return 0;
    }
  }

  let score = 0;
  let total = 0;

  // --- AGE ---
  if (prefs?.AgeRange?.MinAge && prefs?.AgeRange?.MaxAge) {
    total += 1;
    if (
      person.PersonalDetails?.Age >= prefs.AgeRange.MinAge &&
      person.PersonalDetails?.Age <= prefs.AgeRange.MaxAge
    ) score += 1;
  }

  // --- HEIGHT ---
  if (prefs?.HeightRange?.MinHeight && prefs?.HeightRange?.MaxHeight) {
    total += 1;
    const pH = heightToInches(person.PersonalDetails?.Height);
    const minH = heightToInches(prefs.HeightRange.MinHeight);
    const maxH = heightToInches(prefs.HeightRange.MaxHeight);
    if (pH > 0 && pH >= minH && pH <= maxH) score += 1;
  }

  // --- SIMPLE STRING FIELDS ---
  const stringMatches = [
    ["MaritialStatus", "PersonalDetails.MaritalStatus", 1],
    ["Religion", "ReligiousDetails.Religion", 1],
    ["AnnualFamilyIncome", "EducationDetails.AnnualFamilyIncome", 1],
    ["NonVeg", "PersonalDetails.NonVeg", 1],
    ["Manglik", "PersonalDetails.Manglik", 1],
    ["Nri", "PersonalDetails.Nri", 1],
    ["Community", "ReligiousDetails.Community", 1],
    ["PersonalIncome", "EducationDetails.PersonalIncome", 1],
  ];

  stringMatches.forEach(([prefField, path, weight]) => {
    const value = path.split(".").reduce((o, k) => o?.[k], person);
    if (!isAnyValue(prefs[prefField])) {
      total += weight;
      if (String(value || "").trim().toLowerCase() === String(prefs[prefField]).trim().toLowerCase()) {
        score += weight;
      }
    }
  });

  // --- ARRAY FIELDS ---
  const arrayMatches = [
    ["Caste", "ReligiousDetails.Caste", 1],
    ["HeighstEducation", "EducationDetails.HighestEducation", 1],
    ["Occupation", "EducationDetails.Occupation", 1],
    ["Country", "ContactDetails.Country", 1],
    ["State", "ContactDetails.State", 1],
    ["City", "ContactDetails.City", 1],
    ["PropertySize", "PropertyDetails.PropertySize", 1],
    ["Gothram", "ReligiousDetails.Gothram", 1],
    ["MotherTongue", "PersonalDetails.MotherTongue", 1],
  ];

  arrayMatches.forEach(([prefField, path, weight]) => {
    const value = path.split(".").reduce((o, k) => o?.[k], person);
    if (Array.isArray(prefs[prefField]) && prefs[prefField].length > 0) {
      total += weight;
      const valLower = String(value || "").trim().toLowerCase();
      if (prefs[prefField].some((item) => String(item).trim().toLowerCase() === valLower)) {
        score += weight;
      }
    }
  });

  return total > 0 ? Math.round((score / total) * 100) : 0;
};

// ----------------- MAIN MATCHING FUNCTION -----------------

const matchCache = new Map();

const findMatches = async (req, res) => {
  try {
    const id = req.query.uniqueId;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "uniqueId is required",
      });
    }

    const userPrefs = req.body.PartnerPrefrences;
    const userGender = userPrefs?.Gender;

    if (!userGender) {
      return res.status(400).json({
        success: false,
        message: "User gender missing",
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    // =========================
    // CHECK CACHE FIRST (Fresh on page 1)
    // =========================
    let matches = page === 1 ? null : matchCache.get(id);

    if (!matches) {
      const oppositeGender = userGender === "Male" ? "Female" : "Male";

      // Fetch candidates only once (skip recycle bin / deleted profiles)
      const candidates = await UserProfile.find({
        "PersonalDetails.Gender": oppositeGender,
        IsActive: true,
        IsDeleted: { $ne: true },
      })
        .populate("Bureau")
        .lean();

      // Calculate scores
      matches = candidates.map((candidate) => {
        const score = Number(calculateMatchScore(userPrefs, candidate)) || 0;

        return {
          candidateId: candidate,
          matchFromUserSide: score,
          matchPercentage: score,
        };
      });

      // Filter (>= 50%)
      matches = matches.filter((m) => m.matchPercentage >= 90);

      // Sort descending
      matches.sort((a, b) => b.matchPercentage - a.matchPercentage);

      // Store in cache using uniqueId
      matchCache.set(id, matches);

      // Optional: auto-expire cache after 30 min
      setTimeout(() => matchCache.delete(id), 30 * 60 * 1000);
    }

    // =========================
    // PAGINATION (FROM CACHE)
    // =========================
    const total = matches.length;
    const startIndex = (page - 1) * limit;
    const paginatedMatches = matches.slice(startIndex, startIndex + limit);

    return res.status(200).json({
      success: true,
      page,
      limit,
      totalMatches: total,
      totalPages: Math.ceil(total / limit),
      matches: paginatedMatches,
    });

  } catch (err) {
    console.error("❌ Matchmaking error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { findMatches };
