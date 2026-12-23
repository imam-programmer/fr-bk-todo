const mongoose=require("mongoose");
const mongoDbConfiguration=()=>{
    mongoose.connect(process.env.MONGODB).then(()=>console.log("database connected"))
}
module.exports=mongoDbConfiguration