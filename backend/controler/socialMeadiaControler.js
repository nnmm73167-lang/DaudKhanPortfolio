const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const SocialMeadia = require("../model/SocialMeadia.model")
const { uploadSingle, deleteImage } = require("../middelware/imageHANDLER");


const getSocialMeadia = catchAsync(async (req, res, next) => {
  const SocialMeadia = await Skill.find();
  res.json({
    data: SocialMeadia,
  });
});


const creatsocialMeadias = catchAsync(async (req, res, next) => {
  const { title, description, socialMeadiaPercent } = req.body;
  if (!req.file) {
    return next(new AppError("plese select a socialMeadia image", 400));
  }
  const image = await uploadSingle(req.file, "socialMeadia");
  let creatSocialMeadia;
  try {
    creatSocialMeadia = await SocialMeadia.create({
      image: image.secure_url,
      imagePublicId: image.public_id,
      title,
      description,
      socialMeadiaPercent,
    });
  } catch (err) {
    try {
      await deleteImage(image.public_id);
    } catch (error) {
      console.log("cloudinary cleanup failed", error);
    }
    throw err;
  }
  res.status(201).json({
    success: true,
    message: "socialMeadia Created SuccesFully",
    data: creatSocialMeadia,
  });
});

const updatesocialMeadias = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { title, description, socialMeadiaPercent } = req.body;
  const socialMeadia = await SocialMeadia.findById(id);
  if (!socialMeadia) {
    return next(new AppError("socialMeadia Does Not Found", 404));
  }

  let newImage = null;
  const oldImagePublicId = socialMeadia.imagePublicId;
  if (req.file) {
    newImage = await uploadSingle(req.file, "socialMeadia");
    socialMeadia.image = newImage.secure_url;
    socialMeadia.imagePublicId = newImage.public_id;
  }
  if (title !== undefined) {
    socialMeadia.title = title;
  }

  if (description !== undefined) {
    socialMeadia.description = description;
  }

  if (socialMeadiaPercent !== undefined) {
    socialMeadia.socialMeadiaPercent = socialMeadiaPercent;
  }
  try {
    await socialMeadia.save();
  } catch (err) {
    if (newImage) {
      try {
        await deleteImage(newImage.public_id);
      } catch (CleanupError) {
        console.log(CleanupError);
      }
    }
    throw err;
  }
  // delete old image after updated image and save new image in database
  if (newImage && oldImagePublicId) {
    try {
      await deleteImage(oldImagePublicId);
    } catch (err) {
      console.log("oldImage deletion failed", err);
    }
  }
  res.status(200).json({
    success: true,
    message: "socialMeadia updated succesfuly",
    data: socialMeadia,
  });
});
const deletesocialMeadia = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const socialMeadia = await SocialMeadia.findByIdAndDelete(id);
  if (!socialMeadia) {
    return next(new AppError("socialMeadia does not found", 404));
  }
  try {
    await deleteImage(socialMeadia.imagePublicId);
  } catch (err) {
    console.log("cloudinar image deletetion failde in socialMeadias", err);
  }
  res.status(200).json({
    success: true,
    message: "socialMeadia delete succesFUlly",
    data: socialMeadia,
  });
});
module.exports = {
  creatsocialMeadias,
  updatesocialMeadias,
  deletesocialMeadia,
  getSocialMeadia,
};
