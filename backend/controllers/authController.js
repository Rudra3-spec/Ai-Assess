const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  token: generateToken(user._id, user.role),
});

exports.registerUser = async (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  const role = req.body.role === "teacher" ? "teacher" : "student";

  if (name.length < 2 || !EMAIL_PATTERN.test(email) || password.length < 8) {
    return res.status(400).json({
      message: "Enter a valid name, email, and password of at least 8 characters.",
    });
  }

  try {
    if (await User.exists({ email })) {
      return res.status(409).json({ message: "An account already exists for this email." });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
      role,
    });

    return res.status(201).json(publicUser(user));
  } catch (error) {
    return res.status(500).json({ message: "Registration failed." });
  }
};

exports.loginUser = async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    return res.json(publicUser(user));
  } catch (error) {
    return res.status(500).json({ message: "Login failed." });
  }
};
