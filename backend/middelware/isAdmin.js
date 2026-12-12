const JWT = require("jsonwebtoken");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

const isAdmin = catchAsync(async (req, res, next) => {
  // Get access token from cookie
  const token = req.cookies?.accessToken;

  if (!token) {
    return next(new AppError("Please login first", 401));
  }

  // Verify JWT
  const decoded = JWT.verify(token, process.env.ACCESS_TOKEN_SECRET);

  // Check admin role
  if (decoded.role !== "admin" || decoded.email !== process.env.ADMIN_EMAIL) {
    return next(new AppError("Unauthorized access", 403));
  }

  // Store authenticated admin information
  req.admin = {
    email: decoded.email,
    role: decoded.role,
  };

  next();
});

module.exports = isAdmin;
