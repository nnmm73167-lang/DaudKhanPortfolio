const AdminOTP = require("../model/Admin");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");

const JWT = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

// ================= EMAIL TRANSPORTER =================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ================= HASH OTP =================

const hashOTP = (otp) => {
  return crypto
    .createHmac("sha256", process.env.OTP_SECRET)
    .update(otp)
    .digest("hex");
};

// ================= EMAIL VALIDATION =================

const verifyAdminEmail = (email) => {
  if (!email || !process.env.ADMIN_EMAIL) {
    return false;
  }

  return (
    email.trim().toLowerCase() === process.env.ADMIN_EMAIL.trim().toLowerCase()
  );
};

// ================= SEND OTP =================

const sendOtp = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  // Check admin email
  if (!verifyAdminEmail(email)) {
    return next(new AppError("Unauthorized email", 401));
  }

  // Check environment variables
  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    !process.env.OTP_SECRET
  ) {
    return next(
      new AppError("Email authentication configuration is missing", 500),
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Find existing OTP
  const existingOTP = await AdminOTP.findOne({
    email: normalizedEmail,
  });

  // Resend cooldown: 60 seconds
  if (existingOTP && Date.now() - existingOTP.updatedAt.getTime() < 60000) {
    return next(
      new AppError("Please wait 60 seconds before requesting another OTP", 429),
    );
  }

  // Generate six digit OTP
  const otp = crypto.randomInt(100000, 1000000).toString();

  // Hash OTP
  const otpHash = hashOTP(otp);

  // Save OTP in database
  await AdminOTP.findOneAndUpdate(
    { email: normalizedEmail },
    {
      email: normalizedEmail,
      otpHash,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      attempts: 0,
      verified: false,
    },
    {
      upsert: true,
      returnDocument: "after",
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  // Send email
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: normalizedEmail,
      subject: "Portfolio Admin Login OTP",
      text: `Your login OTP is ${otp}. It will expire in 5 minutes.`,
      html: `
        <div style="font-family:Arial;padding:20px">
          <h2>Portfolio Admin Login</h2>
          <p>Your one-time password is:</p>
          <h1 style="letter-spacing:8px">${otp}</h1>
          <p>This OTP will expire in 5 minutes.</p>
          <p>If you did not request this OTP, ignore this email.</p>
        </div>
      `,
    });
  } catch (error) {
    await AdminOTP.deleteOne({
      email: normalizedEmail,
    });

    throw error;
  }

  res.status(200).json({
    success: true,
    message: "OTP sent successfully",
  });
});

// ================= VERIFY OTP =================

const verifyOtp = catchAsync(async (req, res, next) => {
  const { email, otp } = req.body;

  // Verify admin email
  if (!verifyAdminEmail(email)) {
    return next(new AppError("Unauthorized email", 401));
  }

  // Validate OTP format
  if (!/^\d{6}$/.test(String(otp))) {
    return next(new AppError("Enter a valid 6 digit OTP", 400));
  }

  if (
    !process.env.OTP_SECRET ||
    !process.env.ACCESS_TOKEN_SECRET ||
    !process.env.REFRESH_TOKEN_SECRET
  ) {
    return next(new AppError("Authentication configuration is missing", 500));
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Find OTP
  const adminOTP = await AdminOTP.findOne({
    email: normalizedEmail,
  });

  if (!adminOTP) {
    return next(new AppError("OTP not found. Please request a new OTP", 400));
  }

  // Check expiry
  if (adminOTP.expiresAt.getTime() <= Date.now()) {
    await AdminOTP.deleteOne({ _id: adminOTP._id });

    return next(new AppError("OTP has expired", 400));
  }

  // Maximum attempts
  if (adminOTP.attempts >= 5) {
    await AdminOTP.deleteOne({ _id: adminOTP._id });

    return next(
      new AppError("Maximum OTP attempts exceeded. Request a new OTP", 429),
    );
  }

  // Hash submitted OTP
  const submittedHash = hashOTP(String(otp));

  // Compare hashes safely
  const isValid = crypto.timingSafeEqual(
    Buffer.from(submittedHash, "hex"),
    Buffer.from(adminOTP.otpHash, "hex"),
  );

  // Wrong OTP
  if (!isValid) {
    adminOTP.attempts += 1;

    await adminOTP.save();

    return next(new AppError("Invalid OTP", 400));
  }

  // Delete used OTP
  await AdminOTP.deleteOne({
    _id: adminOTP._id,
  });

  // ================= GENERATE TOKENS =================

  const accessToken = JWT.sign(
    {
      email: normalizedEmail,
      role: "admin",
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    },
  );

  const refreshToken = JWT.sign(
    {
      email: normalizedEmail,
      role: "admin",
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: "7d",
    },
  );

  // ================= COOKIE OPTIONS =================

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  };

  // Access token cookie
  res.cookie("accessToken", accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  // Refresh token cookie
  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    success: true,
    message: "Admin login successful",
  });
});

// ================= EXPORT =================

module.exports = {
  sendOtp,
  verifyOtp,
};
