const mongoose=require("mongoose");
const {Schema}=mongoose;
const CategorySchema=new Schema({
    title:{
        type:String,
        unique:true,
        required:true
    },
    creator:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
})
module.exports=mongoose.model("Category",CategorySchema)