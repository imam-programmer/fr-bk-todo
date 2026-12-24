const Todo=require("../models/TodoModel")
const AllTodoController=async(req,res)=>{
    const allData=await Todo.find({}).populate(['category','owner'])
    res.status(200).json({
        success:true,
        message:"All todo get",
        data:allData
    })
}
module.exports=AllTodoController
