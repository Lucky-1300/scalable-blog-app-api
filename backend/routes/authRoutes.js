const express = require("express");
const {
  register,
  login,
  getCurrentUser,
  updateProfile,
  logout,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Private routes
router.get("/me", protect, getCurrentUser);
router.put("/update", protect, updateProfile);
router.post("/logout", protect, logout);

module.exports = router;
