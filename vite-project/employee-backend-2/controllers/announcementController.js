const Announcement = require("../models/Announcement");

// GET /api/announcements -> Sab announcements (naye pehle)
// Admin Portal aur Employee Portal dono yahi API use karenge,
// isliye data dono jagah automatically sync rahega.
exports.getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/announcements -> Naya announcement add karna (Admin ke liye)
exports.createAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.create(req.body);
    res.status(201).json({ success: true, data: announcement });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /api/announcements/:id -> Announcement delete karna (Admin ke liye)
exports.deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) {
      return res
        .status(404)
        .json({ success: false, message: "Announcement nahi mila" });
    }
    res
      .status(200)
      .json({ success: true, message: "Announcement delete ho gaya" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
