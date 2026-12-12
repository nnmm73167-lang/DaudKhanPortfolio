const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");
const AppError = require("../utils/appError");

const uploadBuffer = (file, folder = "general") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    Readable.from([file.buffer]).pipe(stream);
  });
};
const uploadSingle = async (file, folder) => {
  if (!file) {
    throw new AppError("plese select a file", 400);
  }
  const result = await uploadBuffer(file, folder);
  return { secure_url: result.secure_url, public_id: result.public_id };
};
const deleteImage = async (public_id) => {
  if (!public_id) return null;
  return cloudinary.uploader.destroy(public_id, {
    resource_type: "image",
    invalidate: true,
  });
};
const replaceImage = async (newFile, folder) => {
  return await uploadSingle(newFile, folder);
};
module.exports = { uploadBuffer, uploadSingle, deleteImage, replaceImage };
