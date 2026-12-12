const AppError = require("../utils/appError");
const errorHandler = require("../middelware/errorHandler");
const catchAsync = require("../utils/catchAsync");
const Exprience = require("../model/Exprience.model");



const AddExprience = catchAsync(async (req, res, next) => {
  const {
    exprience,
    title,
    companyStudy,
    location,
    startTime,
    endTime,
    discription,
  } = req.body;
  if (!exprience || !title) {
    return next(new AppError("plese Enter All detail", 400));
  }
  const existExprience = await Exprience.findOne({ title, companyStudy });
  if (existExprience) {
    return next(new AppError("Exprinece alrey created", 409));
  }
  const creatExprience = await Exprience.create({
    exprience,
    title,
    companyStudy,
    location,
    startTime,
    endTime,
    discription,
  });
  res.status(201).json({
    message: "Exprience Added SuccesFully",
    data: creatExprience,
  });
});
const deleteExprience = catchAsync(async (req, res, next) => {
  const id = req.params.id;
  if (!id) {
    return next(new AppError("id is require"));
  }
  const delExprience = await Exprience.findByIdAndDelete(id);
  if (!delExprience) {
    return next(new AppError("can not deleted Exprience", 400));
  }
  res
    .status(200)
    .json({ message: "Delete Exprience Succesfully", data: delExprience });
});

const getExprience = catchAsync(async (req, res, next) => {
  const getExpriences = await Exprience.find();
  res.json({
    data: getExpriences,
  });
});
const updateExprience = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const {
    exprience,
    title,
    companyStudy,
    location,
    startTime,
    endTime,
    discription,
  } = req.body;
  const upExprience = await Exprience.findByIdAndUpdate(
    id,
    {
      exprience,
      title,
      companyStudy,
      location,
      startTime,
      endTime,
      discription,
    },
    {
      new: true,
      runValidaters: true,
      overwrite: true,
    },
  );
  if (!upExprience) {
    return next(new AppError("can not update exprience", 409));
  }
  res.status(200).json({
    message: "update Exprience SuccesFully",
    data: upExprience,
  });
});
module.exports = {
  AddExprience,
  deleteExprience,
  getExprience,
  updateExprience,
  getExprience,
};
