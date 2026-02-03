const router = require("express").Router();
const Quiz = require("../models/Quiz");

// ADMIN — create quiz
router.post("/", async (req, res) => {
  try {
    const quiz = await Quiz.create(req.body);
    res.json(quiz);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// USER — get quizzes by stream + subject
// GET quizzes by stream + subject
router.get("/:streamId/:subjectId", async (req, res) => {
  const { streamId, subjectId } = req.params;

  try {
    const quizzes = await Quiz.find({ streamId, subjectId });

    if (!quizzes.length)
      return res.status(404).json({ msg: "No quizzes found" });

    res.json(quizzes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

/**
 * USER — get single quiz by id
 * Example: /api/quiz/item/64f8c7...
 */
router.get("/:id", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    res.json(quiz);
  } catch {
    res.status(404).json({ msg: "Quiz not found" });
  }
});



module.exports = router;
