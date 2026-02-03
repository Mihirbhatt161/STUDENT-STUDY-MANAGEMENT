const mongoose = require("mongoose");

const SectionSchema = new mongoose.Schema({
  type: { type: String, default: "text" },   // text | image | list
  heading: String,
  text: String,
  imageUrl: String,
  caption: String,
  points: [String]
});

const ArticleSchema = new mongoose.Schema({
  subjectId: { type: String, required: true },
  title: { type: String, required: true },
  lastUpdated: { type: Date, default: Date.now },
  content: [SectionSchema],
  createdBy: { type: String, default: "admin" }
});

module.exports = mongoose.model("Article", ArticleSchema);
