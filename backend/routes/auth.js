const router = require("express").Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ msg: "Missing required fields" });


    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ msg: "User already exists" });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({ 
      name, 
      email, 
      password: passwordHash,
      role: role || "student"  
     });
     res.json({ msg: "Registered successfully" });
    const token = jwt.sign(
      { id: user._id, email:user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("LOGIN REQUEST:", email);

    const user = await User.findOne({ email });
    console.log("USER FOUND:", user ? "YES" : "NO");

    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    console.log("HASH:", user.passwordHash);
    console.log("PASSWORD INPUT:", password);

    const ok = await bcrypt.compare(password, user.passwordHash);
    console.log("COMPARE RESULT:", ok);

    if (!ok) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

router.post("/google-login", async (req, res) => {
  const { email, name } = req.body;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name,
      email,
      password: "",
      role: "student"
    });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET
  );

  res.json({ token });
});


module.exports = router;
