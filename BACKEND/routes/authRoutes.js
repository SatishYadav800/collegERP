import express from "express";
import passport from "passport";
import {
  register,
  login,
  sendOtp,
  verifyOtp,
} from "../Controllers/authController.js";

const router = express.Router();

// ================= AUTH =================
router.post("/register", register);
router.post("/login", login);

// ================= OTP =================
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

// ================= GOOGLE LOGIN =================

// 🔵 Start Google Auth
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// 🔵 Callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
  }),
  (req, res) => {
    res.redirect("http://localhost:5173/dashboard");
  }
);

export default router;