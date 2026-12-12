 const mongoose = require('mongoose');
 const SocialSchema = new mongoose.Schema({
    image:{
        type:String,
    },
    title:{
        type:String,
    },
    link:{
        type:String,
    }
 })
 module.exports = mongoose.model("Social", SocialSchema);