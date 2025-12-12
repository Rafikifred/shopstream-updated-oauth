const express = require("express");
const passport = require("../config/passport");

const router = express.Router();

// Google Auth URL
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

// Google OAuth callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,            // 🔥 important (fixes session error)
    failureRedirect: "/auth/google/failure",
  }),
  (req, res) => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication failed" });
    }

    res.json({
      message: "Google OAuth successful",
      token: req.user.token,   // JWT created in passport.js
      user: {
        id: req.user.user._id,
        email: req.user.user.email,
        fullName:
          req.user.user.fullName ||
          req.user.user.username ||
          "",
      },
    });
  }
);

// Failure route
router.get("/google/failure", (req, res) => {
  res.status(401).json({ error: "Google authentication failed" });
});

module.exports = router;
