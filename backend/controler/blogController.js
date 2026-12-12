const AppError = require("../utils/appError");

const catchAsync = require("../utils/catchAsync");
const Blog = require("../model/blog.model");
const { success } = require("zod");

const getAllBlogs = catchAsync(async (req, res, next) => {
  const blogs = await Blog.find();
  res.status(200).json({
    success: true,
    data: blogs,
  });
});
const newBlog = catchAsync(async (req, res, next) => {
  const { title, shortDescription, link, discription } = req.body;
  if (!title) {
    return next(new AppError("Plese enter blog title"));
  }
  const blog = await Blog.create({
    title,
    shortDescription,
    link,
    discription,
    
  });
  res.status(201).json({
    data: blog,
  });
});
const updateBLOG = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { title, shortDescription, link, discription } = req.body;
  const updateBlog = await Blog.findByIdAndUpdate(
    id,
    { title, shortDescription, link, discription },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updateBlog) {
    return next(new AppError("BLOG not found", 404));
  }

  res.status(200).json({
    success: true,
    message: "Experience updated successfully",
    data: updateBlog,
  });

});

const deleteBlog = catchAsync(async(req,res,next)=>{
const {id} = req.params
const blog = await Blog.findByIdAndDelete(id)
if(!blog){
  next (new AppError("blog not found",400))
}
return res.status(200).json({
  success: true,
  message: "delete succefully",
  data:blog
});
 

})
module.exports = { getAllBlogs, newBlog, updateBLOG, deleteBlog };
