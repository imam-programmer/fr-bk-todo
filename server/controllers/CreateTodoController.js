const Todo=require("../models/TodoModel")
const CreateTodoController=async(req,res)=>{
    const {title,description,category,priority,owner}=req.body
    if(!title||!category||!owner){
        return res.status(400).json({
            success:false,
            message:"All fild's are required"
        })
    }

    const data=new Todo({
        title:title,
        category:category,
        description:description,
        priority:priority,
        owner:owner
    }).save()
    res.status(201).json({
        success:true,
        message:"todo Created"
    })
}
module.exports=CreateTodoController