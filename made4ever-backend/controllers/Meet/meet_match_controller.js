const mongoose = require("mongoose");
const MeetUser = require("../../models/Meet/meet_user");
const MeetMatchRequest = require("../../models/Meet/meet_match_request");

const computeCompatibility = (prefs = {}, candidate = {}) => {
  let score = 0;
  let total = 0;

  const p = candidate.PersonalDetails || {};
  const r = candidate.ReligiousDetails || {};
  const e = candidate.EducationDetails || {};
  const c = candidate.ContactDetails || {};

  if (prefs?.AgeRange?.MinAge && prefs?.AgeRange?.MaxAge && p.Age) {
    total++;
    if (p.Age >= prefs.AgeRange.MinAge && p.Age <= prefs.AgeRange.MaxAge) score++;
  }
  if (prefs?.MaritialStatus && prefs.MaritialStatus !== "Any" && p.MaritalStatus) {
    total++;
    if (p.MaritalStatus.toLowerCase() === prefs.MaritialStatus.toLowerCase()) score++;
  }
  if (prefs?.Religion && r.Religion) {
    total++;
    if (r.Religion.toLowerCase() === prefs.Religion.toLowerCase()) score++;
  }
  if (Array.isArray(prefs?.Caste) && prefs.Caste.length > 0 && r.Caste) {
    total++;
    if (prefs.Caste.some((x) => x.toLowerCase() === r.Caste.toLowerCase())) score++;
  }
  if (Array.isArray(prefs?.City) && prefs.City.length > 0 && c.City) {
    total++;
    if (prefs.City.some((x) => x.toLowerCase() === c.City.toLowerCase())) score++;
  }
  if (Array.isArray(prefs?.HeighstEducation) && prefs.HeighstEducation.length > 0 && e.HighestEducation) {
    total++;
    if (prefs.HeighstEducation.some((x) => e.HighestEducation.toLowerCase().includes(x.toLowerCase()))) score++;
  }

  return total > 0 ? Math.round((score / total) * 100) : 75;
};

// GET /api/meet/find-matches/:userId
exports.findMeetMatches = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid user ID." });
    }

    const currentUser = await MeetUser.findById(userId).lean();
    if (!currentUser) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    const myGender = currentUser?.PersonalDetails?.Gender;
    const candidateFilter = {
      _id: { $ne: userId },
      IsActive: true,
      IsDeleted: { $ne: true },
    };

    if (myGender === "Male") candidateFilter["PersonalDetails.Gender"] = "Female";
    else if (myGender === "Female") candidateFilter["PersonalDetails.Gender"] = "Male";

    const [candidates, existingRequests] = await Promise.all([
      MeetUser.find(candidateFilter).sort({ createdAt: -1 }).limit(50).lean(),
      MeetMatchRequest.find({
        $or: [{ sender: userId }, { receiver: userId }],
      }).lean(),
    ]);

    const requestMap = new Map();
    existingRequests.forEach((r) => {
      const otherId =
        r.sender.toString() === userId ? r.receiver.toString() : r.sender.toString();
      const relation =
        r.status === "Pending"
          ? r.sender.toString() === userId
            ? "PendingSent"
            : "PendingReceived"
          : r.status;
      requestMap.set(otherId, {
        requestId: r._id,
        relation,
        webinarLink: r.webinarLink,
      });
    });

    const matches = candidates
      .map((cand) => {
        const reqInfo = requestMap.get(cand._id.toString()) || null;
        return {
          candidate: cand,
          matchPercentage: computeCompatibility(currentUser.PartnerPrefrences, cand),
          requestStatus: reqInfo?.relation || null,
          requestId: reqInfo?.requestId || null,
          webinarLink: reqInfo?.webinarLink || "",
        };
      })
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return res.status(200).json({ success: true, matches });
  } catch (error) {
    console.error("Error in findMeetMatches:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// POST /api/meet/match-request
exports.sendMatchRequest = async (req, res) => {
  try {
    const { senderId, receiverId, matchPercentage = 0 } = req.body;
    if (!senderId || !receiverId) {
      return res.status(400).json({ success: false, message: "Sender and receiver are required." });
    }
    if (senderId === receiverId) {
      return res.status(400).json({ success: false, message: "Cannot send request to yourself." });
    }

    const existing = await MeetMatchRequest.findOne({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId },
      ],
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Match request already exists (${existing.status}).`,
      });
    }

    const created = await MeetMatchRequest.create({
      sender: senderId,
      receiver: receiverId,
      matchPercentage,
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Match request sent successfully.",
      data: created,
    });
  } catch (error) {
    console.error("Error in sendMatchRequest:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// GET /api/meet/match-requests/:userId
exports.getMyMatchRequests = async (req, res) => {
  try {
    const { userId } = req.params;
    const requests = await MeetMatchRequest.find({
      $or: [{ sender: userId }, { receiver: userId }],
    })
      .populate("sender")
      .populate("receiver")
      .sort({ updatedAt: -1 })
      .lean();

    const sent = requests.filter((r) => r.sender?._id?.toString() === userId && r.status === "Pending");
    const received = requests.filter((r) => r.receiver?._id?.toString() === userId && r.status === "Pending");
    const accepted = requests.filter((r) => r.status === "Accepted");

    return res.status(200).json({ success: true, sent, received, accepted });
  } catch (error) {
    console.error("Error in getMyMatchRequests:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// PUT /api/meet/match-request/:requestId/respond
exports.respondToMatchRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { action, scheduledAt = "" } = req.body;

    if (!["Accepted", "Rejected"].includes(action)) {
      return res.status(400).json({ success: false, message: "Invalid action." });
    }

    const request = await MeetMatchRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found." });
    }

    request.status = action;
    if (action === "Accepted") {
      await Promise.all([
        MeetUser.findByIdAndUpdate(request.sender, { $inc: { MatchCount: 1 } }),
        MeetUser.findByIdAndUpdate(request.receiver, { $inc: { MatchCount: 1 } }),
      ]);
    }

    await request.save();

    return res.status(200).json({
      success: true,
      message:
        action === "Accepted"
          ? "Request accepted! Admin will schedule your 1-to-1 Webinar after confirmation."
          : "Request declined.",
      data: request,
    });
  } catch (error) {
    console.error("Error in respondToMatchRequest:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// PUT /api/meet/match-request/:requestId/schedule (Admin schedules webinar & updates payment)
exports.updateWebinarSchedule = async (req, res) => {
  try {
    const { requestId } = req.params;
    const {
      scheduledAt,
      webinarLink,
      senderPaymentStatus,
      receiverPaymentStatus,
    } = req.body;

    const updateFields = {};
    if (scheduledAt !== undefined) updateFields.scheduledAt = scheduledAt;
    if (webinarLink !== undefined) updateFields.webinarLink = webinarLink;
    if (senderPaymentStatus !== undefined)
      updateFields.senderPaymentStatus = senderPaymentStatus;
    if (receiverPaymentStatus !== undefined)
      updateFields.receiverPaymentStatus = receiverPaymentStatus;

    const updated = await MeetMatchRequest.findByIdAndUpdate(
      requestId,
      { $set: updateFields },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Match not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Webinar schedule updated.",
      data: updated,
    });
  } catch (error) {
    console.error("Error in updateWebinarSchedule:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
