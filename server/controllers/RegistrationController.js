const User=require("../models/UserModel")
const RegistrationController=async(req,res)=>{
    const {fullName,email,password,confirmPassword,}=req.body
    if(!fullName||!email||!password||!confirmPassword){
        return res.status(400).json({
            success:false,
            message:"all filds are required"
        })
    }

}
module.exports=RegistrationController