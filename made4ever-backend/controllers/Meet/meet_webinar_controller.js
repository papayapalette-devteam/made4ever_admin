const MeetGroupWebinar = require("../../models/Meet/meet_group_webinar");
const MeetWebinarBooking = require("../../models/Meet/meet_webinar_booking");
const MeetUser = require("../../models/Meet/meet_user");

// GET /api/meet/group-webinars?userId=...
exports.getGroupWebinars = async (req, res) => {
  try {
    const { userId } = req.query;
    const webinars = await MeetGroupWebinar.find({ isActive: true })
      .sort({ createdAt: -1 })
      .lean();

    const webinarIds = webinars.map((w) => w._id);
    const bookings = await MeetWebinarBooking.find({
      webinar: { $in: webinarIds },
    }).lean();

    const data = webinars.map((w) => {
      const wBookings = bookings.filter(
        (b) => b.webinar.toString() === w._id.toString()
      );
      const userBooking = userId
        ? wBookings.find((b) => b.user.toString() === userId) || null
        : null;

      return {
        ...w,
        bookedCount: wBookings.length,
        seatsLeft: Math.max((w.maxSeats || 50) - wBookings.length, 0),
        userBooking,
      };
    });

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error in getGroupWebinars:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// POST /api/meet/group-webinars (Admin creates scheduled group webinar)
exports.createGroupWebinar = async (req, res) => {
  try {
    const {
      title,
      category,
      scheduleText,
      date,
      maxSeats = 50,
      fee = 1500,
      webinarLink = "",
    } = req.body;

    if (!title || !category) {
      return res.status(400).json({
        success: false,
        message: "Title and category are required.",
      });
    }

    const created = await MeetGroupWebinar.create({
      title,
      category,
      scheduleText,
      date,
      maxSeats,
      fee,
      webinarLink,
    });

    return res.status(201).json({
      success: true,
      message: "Group webinar created.",
      data: created,
    });
  } catch (error) {
    console.error("Error in createGroupWebinar:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// POST /api/meet/group-webinars/:webinarId/book
exports.bookGroupWebinar = async (req, res) => {
  try {
    const { webinarId } = req.params;
    const { userId, paymentStatus = "Paid", transactionId = "", useCredit = false } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required.",
      });
    }

    const webinar = await MeetGroupWebinar.findById(webinarId);
    if (!webinar || !webinar.isActive) {
      return res.status(404).json({
        success: false,
        message: "Group webinar not found.",
      });
    }

    const existing = await MeetWebinarBooking.findOne({
      webinar: webinarId,
      user: userId,
    });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "You have already booked this webinar.",
      });
    }

    const bookedCount = await MeetWebinarBooking.countDocuments({
      webinar: webinarId,
    });
    if (bookedCount >= (webinar.maxSeats || 50)) {
      return res.status(400).json({
        success: false,
        message: "This webinar session is full.",
      });
    }

    let finalPaymentStatus = paymentStatus;
    if (useCredit) {
      const userDoc = await MeetUser.findById(userId);
      if (!userDoc || (userDoc.webinarCredits || 0) <= 0) {
        return res.status(400).json({
          success: false,
          message: "No webinar credits available.",
        });
      }
      userDoc.webinarCredits -= 1;
      await userDoc.save();
      finalPaymentStatus = "Paid";
    }

    const booking = await MeetWebinarBooking.create({
      webinar: webinarId,
      user: userId,
      fee: webinar.fee || 1500,
      paymentStatus: finalPaymentStatus,
      transactionId:
        transactionId || (useCredit ? `CREDIT-${Date.now().toString().slice(-6)}` : `M4E-${Date.now().toString().slice(-6)}`),
    });

    return res.status(201).json({
      success: true,
      message: "Seat booked successfully!",
      data: booking,
    });
  } catch (error) {
    console.error("Error in bookGroupWebinar:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
