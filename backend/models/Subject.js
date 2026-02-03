const mongoose = require("mongoose");

const SubjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  streamId: { type: mongoose.Schema.Types.ObjectId, ref: "Stream" }
});

module.exports = mongoose.model("Subject", SubjectSchema);
