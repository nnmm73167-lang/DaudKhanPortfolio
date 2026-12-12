const multer = require("multer");
const path = require("path");
const AppError = require("../utils/appError");

const storage = multer.memoryStorage()


const fileFilter = (req,file,cb)=>{
    const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg",
    ]
    if (allowedTypes.includes(file.mimetype)){
        return cb(null,true)
    }
    cb(new AppError("ivalid file type"))
}
const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize:5 * 1024 * 1024}
})
module.exports = upload