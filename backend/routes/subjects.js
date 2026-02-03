const express = require("express");
const Subject = require("../models/Subject");
const router = express.Router();

// Create subject
router.post("/", async (req, res) => {
  try {
    const subject = new Subject(req.body);
    await subject.save();
    res.status(201).json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// List all subjects
router.get("/", async (req, res) => {
  const subjects = await Subject.find().sort({ name: 1 });
  res.json(subjects);
});

// Get single subject (optional)
router.get("/:id", async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  res.json(subject);
});

module.exports = router;
