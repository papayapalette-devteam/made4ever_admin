const express = require("express");
const {
  meetUserSignup,
  meetCompleteProfile,
  meetUserLogin,
  getMeetUserById,
  getAllMeetUsers,
} = require("../controllers/Meet/meet_user_controller");
const {
  createMeetContact,
  getMeetContacts,
} = require("../controllers/Meet/meet_contact_controller");
const {
  findMeetMatches,
  sendMatchRequest,
  getMyMatchRequests,
  respondToMatchRequest,
  updateWebinarSchedule,
  getAllMeetMatchRequestsAdmin,
  payMatchRequest,
  adjustMatchCredit,
} = require("../controllers/Meet/meet_match_controller");
const {
  getGroupWebinars,
  createGroupWebinar,
  bookGroupWebinar,
} = require("../controllers/Meet/meet_webinar_controller");

const router = express.Router();

// Meet User Signup & Profile Routes
router.post("/signup", meetUserSignup);
router.put("/complete-profile/:id", meetCompleteProfile);
router.post("/login", meetUserLogin);
router.get("/users", getAllMeetUsers);
router.get("/user/:id", getMeetUserById);

// Meet Matchmaking & 1-to-1 Webinar Routes
router.get("/find-matches/:userId", findMeetMatches);
router.post("/match-request", sendMatchRequest);
router.get("/match-requests/:userId", getMyMatchRequests);
router.put("/match-request/:requestId/respond", respondToMatchRequest);
router.put("/match-request/:requestId/schedule", updateWebinarSchedule);
router.post("/match-request/:requestId/pay", payMatchRequest);
router.post("/match-request/:requestId/adjust-credit", adjustMatchCredit);
router.get("/admin/match-requests", getAllMeetMatchRequestsAdmin);

// Meet Group Webinars & Seat Booking Routes
router.get("/group-webinars", getGroupWebinars);
router.post("/group-webinars", createGroupWebinar);
router.post("/group-webinars/:webinarId/book", bookGroupWebinar);

// Meet Contact Us Routes
router.post("/contact", createMeetContact);
router.get("/contacts", getMeetContacts);

module.exports = router;
