 const mongoose = require('mongoose');
 const ExprienceSchema = new mongoose.Schema({
   Exprience: {
     type: String,
     default: "work",
   },
   title: {
     type: String,
   },
   companyStudy: {
     type: String,
   },
   location: {
     type: String,
   },
   startTime: {
     type: Date,
   },
   endTime: {
     type: Date,
   },
   discription: {
     type: String,
   },
 });
 module.exports = mongoose.model("Exprience",ExprienceSchema);
 