const express = require("express");
const multer = require("multer");
const path = require("path");
const Article = require("../models/Article");

const router = express.Router();

// ===== Multer Storage (optional file upload) =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });


// =================================================
//  CREATE or UPDATE ARTICLE   (POST /api/articles)
// =================================================
router.post("/", upload.single("file"), async (req, res) => {
  try {
    // If content was sent as JSON string, parse it
    let content = req.body.content;
    if (typeof content === "string") {
      content = JSON.parse(content);
    }

    const article = await Article.findOneAndUpdate(
      { subjectId: req.body.subjectId },
      {
        subjectId: req.body.subjectId,
        title: req.body.title,
        content,
        fileUrl: req.file ? `/uploads/${req.file.filename}` : null
      },
      { upsert: true, new: true }
    );

    res.json(article);
  } 
  catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});


// =================================================
//   GET ARTICLE BY SUBJECT   (GET /api/articles/:id)
// =================================================
router.get("/:subjectId", async (req, res) => {
  try {
    const article = await Article.findOne({
      subjectId: req.params.subjectId
    });

    if (!article) return res.json(null);

    res.json(article);
  } 
  catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
