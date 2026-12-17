


const UserProfile = require("../../models/AddProfile/add_new_profile");
const msp_data = require("../../models/Msp/msp");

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

const normalizeMarital = (s) => {
  const v = String(s || "").trim().toLowerCase();
  if (/^(divorced?|widow(er)?|widow\/widower)$/.test(v)) return "remarriage";
  if (/^(single|unmarried|never married)$/.test(v)) return "single";
  return v;
};

// Calculate match score for one direction (A -> B OR B -> A)
const calculateMatchScore = (prefs, person) => {
  if (!prefs) return 0;

  // Hard filter: Marital Status mismatch -> 0% (no match)
  if (!isAnyValue(prefs.MaritialStatus)) {
    const pStatus = normalizeMarital(person.PersonalDetails?.MaritalStatus);
    const prefStatus = normalizeMarital(prefs.MaritialStatus);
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
      const valNorm =
        prefField === "MaritialStatus"
          ? normalizeMarital(value)
          : String(value || "").trim().toLowerCase();
      const prefNorm =
        prefField === "MaritialStatus"
          ? normalizeMarital(prefs[prefField])
          : String(prefs[prefField]).trim().toLowerCase();
      if (valNorm === prefNorm) {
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

  // --- CHILDREN (HasChildren / ChildrenCount) ---
  if (prefs?.HasChildren || (prefs?.ChildrenCount && Number(prefs.ChildrenCount) > 0)) {
    total += 1;
    const pHas = Boolean(person.PersonalDetails?.HasChildren);
    const pCount = Number(person.PersonalDetails?.ChildrenCount || 0);
    const prefCount = Number(prefs.ChildrenCount || 0);
    if (pHas && (prefCount === 0 || pCount <= prefCount)) {
      score += 1;
    }
  } else if (prefs?.HasChildren === false && person.PersonalDetails?.HasChildren) {
    total += 1;
  }

  return total > 0 ? Math.round((score / total) * 100) : 0;
};

// ----------------- MAIN MATCHING FUNCTION -----------------

// const getMatches = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;
//     const skip = (page - 1) * limit;
//     const bureau = req.query.bureau;




// // Fetch MSP (Bureau)
// let msp = null;
// if (bureau) {
//   msp = await msp_data.findById(bureau);

  

//   if (!msp) {
//     return res.status(404).json({
//       success: false,
//       message: "Bureau not found",
//     });
//   }

//   // ❌ BLOCK MATCHES IF CREDITS < 5
//   if (msp.credits < 5) {
//     return res.status(400).json({
//       success: true,
//       matches: [],
//       totalMatches: 0,
//       message: "Insufficient credits to view matches",
//       remainingCredits: msp.credits,
//     });
//   }
// }



//     if (!userId) {
//       return res.status(400).json({ success: false, message: "User ID required" });
//     }

//     const user = await UserProfile.findById(userId)
//       .populate("Bureau")
//       .lean();

//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     const userGender = user.PersonalDetails?.Gender;
//     if (!userGender) {
//       return res.status(400).json({ success: false, message: "User gender missing" });
//     }

//     //  const userGothram = user?.ReligiousDetails?.Gothram;
//     // if (!userGothram) {
//     //   return res.status(400).json({ success: false, message: "User gothram missing" });
//     // }

//     const oppositeGender = userGender === "Male" ? "Female" : "Male";
  
    
//     // ✅ TOTAL COUNT (for pagination)
//     const totalCandidates = await UserProfile.countDocuments({
//       "PersonalDetails.Gender": oppositeGender,
//       IsActive: true,
//       Bureau: { $ne: null }
//       // "ReligiousDetails.Gothram": { $ne: userGothram }
//     });



//     // ✅ PAGINATED QUERY
//     const candidates = await UserProfile.find({
//       "PersonalDetails.Gender": oppositeGender,
//       IsActive: true,
//       Bureau: { $ne: null }
//     })
//       .populate("Bureau")
//       // .skip(skip)
//       // .limit(limit)
//       // .lean();

//     let matches = candidates.map((candidate) => {
//       const userToCandidate = calculateMatchScore(
//         user.PartnerPrefrences,
//         candidate
//       );

//       const candidateToUser = calculateMatchScore(
//         candidate.PartnerPrefrences || {},
//         user
//       );

//       return {
//         candidateId: candidate,
//         userprofile: user,
//         matchPercentage: Math.round(
//           (userToCandidate + candidateToUser) / 2
//         ),
//       };
//     }) // ✅ FILTER MATCHES > 80%
//   // .filter(match => match.matchPercentage > 80);

//   matches = matches.filter((match) => match.matchPercentage >= 80);

//     // sort only current page
//     matches.sort((a, b) => b.matchPercentage - a.matchPercentage);

//     const paginatedMatches = matches.slice((page - 1) * limit, page * limit);

// //     const highMatchFound = matches.some(
// //   (m) => m.matchPercentage >= 80
// // );

// // if (msp && highMatchFound) {
// //   msp.credits -= 5;
// //   await msp.save();
// // }

// // Only deduct credits if user is viewing the first page
// // if (msp && paginatedMatches.length > 0 && page === 1) {
// //   msp.credits -= 5;
// //   await msp.save();
// // }


//     return res.status(200).json({
//       success: true,
//       page,
//       limit,
//       totalMatches: matches.length,
//       totalPages: Math.ceil(matches.length / limit),
//       matches:paginatedMatches,
//     });
//   } catch (err) {
//     console.error("❌ Matchmaking error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };


const matchCache = new Map();

const getMatches = async (req, res) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID required",
      });
    }

    // =========================
    // FETCH USER
    // =========================
    const user = await UserProfile.findById(userId)
      .populate("Bureau")
      .lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const userGender = user.PersonalDetails?.Gender;
    if (!userGender) {
      return res.status(400).json({
        success: false,
        message: "User gender missing",
      });
    }

    const oppositeGender = userGender === "Male" ? "Female" : "Male";

    // =========================
    // CHECK CACHE FIRST (Fresh on page 1)
    // =========================
    let matches = page === 1 ? null : matchCache.get(userId);

    if (!matches) {
      // =========================
      // FETCH CANDIDATES (ONLY ONCE)
      // =========================
      const candidates = await UserProfile.find({
        "PersonalDetails.Gender": oppositeGender,
        IsActive: true,
        IsDeleted: { $ne: true },
        Bureau: { $ne: null },
      })
        .populate("Bureau")
        .lean();

      // =========================
      // CALCULATE MATCHES
      // =========================
      matches = candidates.map((candidate) => {
        const userToCandidate = calculateMatchScore(
          user.PartnerPrefrences,
          candidate
        );

        const candidateToUser = calculateMatchScore(
          candidate.PartnerPrefrences || {},
          user
        );

        return {
          candidateId: candidate,
          userprofile: user,
          matchPercentage: Math.round(
            (userToCandidate + candidateToUser) / 2
          ),
        };
      });

      // =========================
      // FILTER + SORT ONCE
      // =========================
      matches = matches
        .filter((m) => m.matchPercentage >= 80)
        .sort((a, b) => b.matchPercentage - a.matchPercentage);

      // =========================
      // STORE IN CACHE
      // =========================
      matchCache.set(userId, matches);

      // optional expiry (30 min)
      setTimeout(() => matchCache.delete(userId), 30 * 60 * 1000);
    }

    // =========================
    // PAGINATION (FROM CACHE)
    // =========================
    const totalMatches = matches.length;
    const start = (page - 1) * limit;
    const paginatedMatches = matches.slice(start, start + limit);

    return res.status(200).json({
      success: true,
      page,
      limit,
      totalMatches,
      totalPages: Math.ceil(totalMatches / limit),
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


module.exports = { getMatches };





