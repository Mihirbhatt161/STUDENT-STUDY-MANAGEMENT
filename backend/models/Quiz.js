const mongoose = require("mongoose");

const QuizSchema = new mongoose.Schema({

  streamId: { type: String, required: true },   // e.g., cse, ece
  subjectId: { type: String, required: true },  // e.g., dsa, cn
  topic: { type: String, required: true },

  difficulty: { type: String, enum: ["Easy","Medium","Hard"], default: "Easy" },

  questions: [
    {
      question: String,
      options: [String],
      answer: Number,
      explanation: String
    }
  ],

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Quiz", QuizSchema);
