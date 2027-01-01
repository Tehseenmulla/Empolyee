const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, // createdAt apne aap add ho jayega, usi se date dikhayenge
  }
);

module.exports = mongoose.model("Announcement", announcementSchema);
