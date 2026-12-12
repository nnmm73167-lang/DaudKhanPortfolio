const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const Profile = require("../model/profile.model");

const { uploadSingle, deleteImage } = require("../middelware/imageHANDLER");

// ===============================
// GET ALL PROFILES
// ===============================

const getProfiles = catchAsync(async (req, res, next) => {
  const profiles = await Profile.find();

  res.status(200).json({
    success: true,
    results: profiles.length,
    data: profiles,
  });
});

// ===============================
// CREATE PROFILE
// ===============================

const creatProfiles = catchAsync(async (req, res, next) => {
  const { totalProject, hourlyReply } = req.body;
  // Check image
  if (!req.file) {
    return next(new AppError("Please select a profile image", 400));
  }

  // Validate text fields

  let uploadedImage = null;

  try {
    // Upload image to Cloudinary
    uploadedImage = await uploadSingle(req.file, "profile");

    // Save profile in MongoDB
    const createdProfile = await Profile.create({
      image: uploadedImage.secure_url,
      imagePublicId: uploadedImage.public_id,
      totalProject: Number(totalProject),
      hourlyReply,
    });

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: createdProfile,
    });
  } catch (error) {
    // Cleanup uploaded image if database operation fails
    if (uploadedImage?.public_id) {
      try {
        await deleteImage(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }
    }

    throw error;
  }
});

// ===============================
// UPDATE PROFILE
// =

const updateProfiles = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const profile = await Profile.findById(id);

  if (!profile) {
    return next(new AppError("Profile does not exist", 404));
  }

  let newImage = null;
  const oldImagePublicId = profile.imagePublicId;

  try {
    // Update text fields
    if (req.body.totalProject !== undefined) {
      profile.totalProject = Number(req.body.totalProject);
    }

    if (req.body.hourlyReply !== undefined) {
      profile.hourlyReply = req.body.hourlyReply;
    }

    // Upload new image if selected
    if (req.file) {
      newImage = await uploadSingle(req.file, "profile");

      profile.image = newImage.secure_url;
      profile.imagePublicId = newImage.public_id;
    }

    // Save updated profile
    await profile.save();
  } catch (error) {
    if (newImage?.public_id) {
      try {
        await deleteImage(newImage.public_id);
      } catch (cleanupError) {
        console.error("New image cleanup failed:", cleanupError);
      }
    }

    throw error;
  }

  // Delete old image after successful update
  if (newImage && oldImagePublicId) {
    try {
      await deleteImage(oldImagePublicId);
    } catch (error) {
      console.error("Old image deletion failed:", error);
    }
  }

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: profile,
  });
});
const deleteProfile = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const profile = await Profile.findById(id);

  if (!profile) {
    return next(new AppError("Profile does not exist", 404));
  }

  // Cloudinary se image delete karein (agar imagePublicId maujood hai)
  if (profile.imagePublicId) {
    try {
      await deleteImage(profile.imagePublicId);
    } catch (error) {
      console.error("Cloudinary image deletion failed:", error);
    }
  }

  // MongoDB se profile delete karein
  await Profile.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: "Profile deleted successfully",
  });
});
module.exports = {
  creatProfiles,
  updateProfiles,
  getProfiles,
  deleteProfile,
};
