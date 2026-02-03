const router = require("express").Router();
const QuizResult = require("../models/QuizResult");
const auth = require("../middleware/auth");

router.get("/my", auth, async (req, res) => {
  const results = await QuizResult.find({ userId: req.user.id })
    .populate("quizId")
    .sort({ submittedAt: -1 });

  res.json(results);
});

module.exports = router;
