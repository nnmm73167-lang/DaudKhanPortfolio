const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const Skill = require("../model/skill.model");
const { uploadSingle, deleteImage } = require("../middelware/imageHANDLER");



const getSkills = catchAsync(async (req, res, next) => {
  const skills = await Skill.find();
  res.json({
    data: skills,
  });
});

const creatSkills = catchAsync(async (req, res, next) => {
  const { title, description, skillPercent } = req.body;
  if (!req.file) {
    return next(new AppError("plese select a Skill image", 400));
  }
  const image = await uploadSingle(req.file, "Skill");
  let creatSkill;
  try {
    creatSkill = await Skill.create({
      image: image.secure_url,
      imagePublicId: image.public_id,
      title,
      description,
      skillPercent,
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
    success:true,
    message: "Skill Created SuccesFully",
    data: creatSkill,
  });
});

const updateSkills = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { title, description, skillPercent } = req.body;
  const skill = await Skill.findById(id);
  if (!skill) {
    return next(new AppError("Skill Does Not Found", 404));
  }

  let newImage = null;
  const oldImagePublicId = skill.imagePublicId;
  if (req.file) {
    newImage = await uploadSingle(req.file, "Skill");
    skill.image = newImage.secure_url;
    skill.imagePublicId = newImage.public_id;
  }
  if (title !== undefined) {
    skill.title = title;
  }

  if (description !== undefined) {
    skill.description = description;
  }

  if (skillPercent !== undefined) {
    skill.skillPercent = skillPercent;
  }
  try {
    await skill.save();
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
    message: "Skill updated succesfuly",
    data: skill,
  });
});
const deleteSkill = catchAsync(async(req,res,next)=>{
  const {id} = req.params
  const skill = await Skill.findByIdAndDelete(id);
  if (!skill) {
    return next(new AppError("Skill does not found", 404));
  }
 try{ await deleteImage(skill.imagePublicId);}catch(err){
  console.log("cloudinar image deletetion failde in Skills",err)
 }
 res.status(200).json({
   success: true,
   message: "Skill delete succesFUlly",
   data: skill,
 });
})
module.exports = { creatSkills, updateSkills, deleteSkill, getSkills };
