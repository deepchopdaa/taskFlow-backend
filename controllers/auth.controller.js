const authService = require("../services/auth.service");

const asyncHandler = require("../middlewares/asyncHandler");

const signup = asyncHandler(async (req, res) => {
  const result = await authService.signupService(req.body);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.loginService(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
});

const refreshToken = asyncHandler(async (req, res) => {
  const token = req.body.refreshToken;

  const result = await authService.refreshTokenService(token);

  res.status(200).json({
    success: true,
    data: result,
  });
});

const logout = asyncHandler(async (req, res) => {
  await authService.logoutService(req.user.userId);

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
});

const verifyEmail = asyncHandler(async (req, res) => {
  await authService.verifyEmailService(req.params.token);

  res.status(200).json({
    success: true,
    message: "Email verified successfully",
  });
});

const forgotPassword = asyncHandler(async (req, res) => {
  await authService.forgotPasswordService(req.body.email);

  res.status(200).json({
    success: true,
    message: "Password reset email sent",
  });
});

const resetPassword = asyncHandler(async (req, res) => {
  await authService.resetPasswordService(req.body.token, req.body.password);

  res.status(200).json({
    success: true,
    message: "Password reset successful",
  });
});

module.exports = {
  signup,
  login,
  refreshToken,
  logout,
  verifyEmail,
  forgotPassword,
  resetPassword,
};
