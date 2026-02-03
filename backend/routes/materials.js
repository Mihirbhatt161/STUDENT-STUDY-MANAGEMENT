const router = require("express").Router();
const multer = require("multer");
const Material = require("../models/Material");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

// Get materials for a subject
router.get("/:subjectId", async (req, res) => {
  const materials = await Material.find({ subjectId: req.params.subjectId });
  res.json(materials);
});

// Upload material (admin only)
router.post("/", auth, admin, upload.single("file"), async (req, res) => {
  const fileUrl = `/uploads/${req.file.filename}`;

  const material = await Material.create({
    subjectId: req.body.subjectId,
    title: req.body.title,
    type: req.body.type,
    fileUrl
  });

  res.json(material);
});

module.exports = router;
