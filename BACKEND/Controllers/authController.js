import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// 🔥 OTP STORE (ADD THIS AT TOP)
let otpStore = {};


// ================= REGISTER =================
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Prevent Admin registration through public endpoint
    if (!["Student", "Faculty", "Admin"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    // Only allow Student and Faculty roles
    if (!["Student", "Faculty"].includes(role)) {
      return res.status(400).json({
        error: "Invalid role. Only Student and Faculty roles are allowed",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await user.save();

    res
      .status(201)
      .json({ message: "User registered successfully", userId: user._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ error: "User not found" });

    // Validate role
    if (role && user.role !== role) {
      return res.status(401).json({
        error: `This account is a ${user.role} account, not a ${role} account`,
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role, userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ================= SEND OTP =================
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const otp = Math.floor(100000 + Math.random() * 900000);

    otpStore[email] = otp;

    console.log("OTP:", otp); // 👉 terminal me milega

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to send OTP" });
  }
};


// ================= VERIFY OTP =================
export const verifyOtp = (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] == otp) {
    return res.json({ success: true });
  } else {
    return res.status(400).json({ error: "Invalid OTP" });
  }
};