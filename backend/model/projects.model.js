const mongoose = require("mongoose");
const projectsSchema = new mongoose.Schema({
  // projects
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  tags: {
    type: [String],
    default: [],
  },
  link: {
    type: String,
  },
  image: {
    type: String,
  },
  imagePublicId: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("Projects", projectsSchema);
