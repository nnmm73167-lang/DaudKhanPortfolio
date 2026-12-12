 const mongoose = require('mongoose');
 const skillSchema = new mongoose.Schema({
   title: {
     type: String,
     trim:true,
   },
   discription: {
     type: String,
   },
   skillPercent: {
     type: Number,
     default: 100,
   },
   image: {
     type: String,
     trim: true,
   },
 });
 module.exports = mongoose.model("Skill",skillSchema);