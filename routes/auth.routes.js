const express = require("express");

const router = express.Router();

const authController = require("../controllers/auth.controller");

const validate = require("../middlewares/validate.middleware");

const { signupSchema, loginSchema } = require("../validators/auth.validator");

const authenticate = require("../middlewares/auth.middleware");

router.post("/signup", validate(signupSchema), authController.signup);

router.post("/login", validate(loginSchema), authController.login);

router.post("/refresh-token", authController.refreshToken);

router.post("/logout", authenticate, authController.logout);

router.post("/forgot-password", authController.forgotPassword);

router.post("/reset-password", authController.resetPassword);

router.get("/verify-email/:token", authController.verifyEmail);

module.exports = router;
