const mongoose=require("mongoose");
const {Schema}=mongoose;
const TodoSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    priority:{
        type:String,
        enum:["high","medium","low"],
        default:"low"
    },
    category:{
        type:Schema.Types.ObjectId,
        ref:"Category",
        required:true
    },
    owener:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
})
module.exports=mongoose.model("Todo",TodoSchema)