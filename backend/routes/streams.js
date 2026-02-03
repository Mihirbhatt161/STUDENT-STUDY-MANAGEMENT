const router = require("express").Router();
const Stream = require("../models/Stream");

// Get all streams
router.get("/", async (req, res) => {
  const streams = await Stream.find();
  res.json(streams);
});

// Create stream (admin only later)
router.post("/", async (req, res) => {
  const stream = await Stream.create(req.body);
  res.json(stream);
});

module.exports = router;
