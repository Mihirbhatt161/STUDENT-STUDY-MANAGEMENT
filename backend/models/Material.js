const mongoose = require("mongoose");

const MaterialSchema = new mongoose.Schema({
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject" },
  title: String,
  type: String, // notes | book | pdf | resource
  fileUrl: String,
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Material", MaterialSchema);
