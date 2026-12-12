const MeetContact = require("../../models/Meet/meet_contact");

// POST /api/meet/contact — Submit Contact Inquiry from meet.made4ever
exports.createMeetContact = async (req, res) => {
  try {
    const { name, phone, email, topic, message } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, phone, email, and message are required.",
      });
    }

    const contact = await MeetContact.create({
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: String(email).trim().toLowerCase(),
      topic: topic || "General Question",
      message: String(message).trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Error in createMeetContact:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to submit inquiry.",
      error: error.message,
    });
  }
};

// GET /api/meet/contacts — List Meet Contact Inquiries
exports.getMeetContacts = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.max(parseInt(limit, 10) || 10, 1);

    const [contacts, total] = await Promise.all([
      MeetContact.find()
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize)
        .lean(),
      MeetContact.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
      data: contacts,
    });
  } catch (error) {
    console.error("Error in getMeetContacts:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
