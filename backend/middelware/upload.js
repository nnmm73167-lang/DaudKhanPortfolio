const multer = require("multer");
const storeg = multer.memoryStorage();
const upload = multer({
  storage: storeg,
});
module.exports = upload;
