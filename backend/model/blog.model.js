 const mongoose = require('mongoose');
 const blogSchama = new mongoose.Schema({
   title: {
     type: String,
   },
   shortDescription: {
     type: String,
   },
   date: {
     type: Date,
     default: Date.now,
   },
   link: {
     type: String,
   },
   discription: {
     type: String,
   },
 });
 module.exports = mongoose.model("Blog",blogSchama);