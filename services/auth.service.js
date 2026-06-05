const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/user.model");
const sendEmail = require("../utils/sendEmail");

const { generateToken } = require("../utils/crypto");

const ApiError = require("../utils/ApiError");

const generateAccessToken = require("../utils/generateAccessToken");

const generateRefreshToken = require("../utils/generateRefreshToken");

const signupService = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError("User already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  // await sendVerificationEmail(user._id);
  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;

  await user.save();

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  };
};

const loginService = async ({ email, password }) => {
  const user = await User.findOne({
    email,
  }).select("+password");

  if (!user) {
    throw new ApiError("Invalid credentials", 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new ApiError("Invalid credentials", 401);
  }

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;

  await user.save();

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  };
};

const refreshTokenService = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError("Refresh token missing", 401);
  }

  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

  const user = await User.findById(decoded.userId);

  if (!user || user.refreshToken !== refreshToken) {
    throw new ApiError("Invalid refresh token", 401);
  }

  const accessToken = generateAccessToken(user);

  return {
    accessToken,
  };
};

const logoutService = async (userId) => {
  await User.findByIdAndUpdate(userId, {
    refreshToken: null,
  });

  return true;
};

/* email section */

const sendVerificationEmail = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError("User not found", 404);
  }

  const token = generateToken();

  user.emailVerificationToken = token;

  await user.save();

  const url = `${process.env.CLIENT_URL}/verify-email/${token}`;

  await sendEmail({
    to: user.email,

    subject: "Verify Email",

    html: `
      <h2>Email Verification</h2>

      <a href="${url}">
        Verify Account
      </a>
    `,
  });

  return true;
};

const verifyEmailService = async (token) => {
  const user = await User.findOne({
    emailVerificationToken: token,
  });

  if (!user) {
    throw new ApiError("Invalid token", 400);
  }

  user.isVerified = true;

  user.emailVerificationToken = null;

  await user.save();

  return true;
};

const forgotPasswordService = async (email) => {
  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new ApiError("User not found", 404);
  }

  const token = generateToken();

  user.passwordResetToken = token;

  user.passwordResetExpires = Date.now() + 15 * 60 * 1000;

  await user.save();

  const url = `${process.env.CLIENT_URL}/reset-password/${token}`;

  await sendEmail({
    to: user.email,

    subject: "Reset Password",

    html: `
      <h2>Reset Password</h2>

      <a href="${url}">
        Reset Password
      </a>
    `,
  });

  return true;
};

const resetPasswordService = async (token, password) => {
  const user = await User.findOne({
    passwordResetToken: token,

    passwordResetExpires: {
      $gt: Date.now(),
    },
  }).select("+password");

  if (!user) {
    throw new ApiError("Invalid or expired token", 400);
  }

  const bcrypt = require("bcrypt");

  user.password = await bcrypt.hash(password, 12);

  user.passwordResetToken = null;

  user.passwordResetExpires = null;

  await user.save();

  return true;
};

module.exports = {
  signupService,
  loginService,
  refreshTokenService,
  logoutService,
  sendVerificationEmail,
  verifyEmailService,
  forgotPasswordService,
  resetPasswordService,
};
