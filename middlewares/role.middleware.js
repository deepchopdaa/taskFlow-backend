const ApiError = require("../utils/ApiError");

const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new ApiError("Access denied", 403);
    }

    next();
  };

module.exports = authorize;
