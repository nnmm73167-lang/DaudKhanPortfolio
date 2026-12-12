const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const Project = require("../model/projects.model");
const { uploadSingle, deleteImage } = require("../middelware/imageHANDLER");


const getProjects = catchAsync(async (req, res, next) => {
  const projects = await Project.find();
  res.json({
    data: projects,
  });
});
const creatProjects = catchAsync(async (req, res, next) => {
  const { title, description, link } = req.body;
  if (!req.file) {
    return next(new AppError("plese select a Project image", 400));
  }
  const image = await uploadSingle(req.file, "Project");
  let creatProject;
  try {
    creatProject = await Project.create({
      image: image.secure_url,
      imagePublicId: image.public_id,
      title,
      description,
      link,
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
    message: "Project Created SuccesFully",
    data: creatProject,
  });
});

const updateProjects = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { title, description, link } = req.body;
  const project = await Project.findById(id);
  if (!project) {
    return next(new AppError("Project Does Not Found", 404));
  }

  let newImage = null;
  const oldImagePublicId = project.imagePublicId;
  if (req.file) {
    newImage = await uploadSingle(req.file, "Project");
    project.image = newImage.secure_url;
    project.imagePublicId = newImage.public_id;
  }
  if (title !== undefined) {
    project.title = title;
  }

  if (description !== undefined) {
    project.description = description;
  }

  if (link !== undefined) {
    project.link = link;
  }
  try {
    await project.save();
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
    message: "Project updated succesfuly",
    data: project,
  });
});
const deleteProject = catchAsync(async(req,res,next)=>{
  const {id} = req.params
  const project = await Project.findByIdAndDelete(id)
  if(!project){
    return next(new AppError("project does not found",404))
  }
 try{ await deleteImage(project.imagePublicId)}catch(err){
  console.log("cloudinar image deletetion failde in projects",err)
 }
 res.status(200).json({
  success:true,
  message:"project delete succesFUlly",
  data:project,

 })
})
module.exports = { creatProjects, updateProjects, deleteProject, getProjects };
