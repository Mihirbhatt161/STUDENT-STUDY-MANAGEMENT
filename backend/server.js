require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();

// ===== Connect MongoDB =====
(async () => {
  try {
    await connectDB();
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
})();

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===== Routes =====
app.use("/api/auth", require("./routes/auth"));
app.use("/api/streams", require("./routes/streams"));
app.use("/api/subjects", require("./routes/subjects"));
app.use("/api/materials", require("./routes/materials"));
app.use("/api/quiz", require("./routes/quiz"));
app.use("/api/results", require("./routes/results"));
app.use("/api/articles", require("./routes/articles"));

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
