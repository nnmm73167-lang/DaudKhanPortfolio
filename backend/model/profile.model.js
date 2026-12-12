 const mongoose = require('mongoose');
 const profileSchema = new mongoose.Schema({
   image: {
     type: String,
     trim: true,
   },

   totalProject: {
     type: Number,
   },
   hourlyReply: {
     type: Number,
   },
   imagePublicId: {
     type: String,
     required: true,
   },
 });
 module.exports = mongoose.model("profile",profileSchema);