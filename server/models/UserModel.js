const mongoose = require("mongoose");
const { Schema } = mongoose;
const UserSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  verify:{
    type:Boolean,
    default:false
  }
  ,
  role: {
    type: String,
    enum: ["admin", "viewer"],
    default: "viewer",
  },
});
module.exports=mongoose.model("User",UserSchema)
