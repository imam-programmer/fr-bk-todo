require('dotenv').config()
const express=require("express");
const RegistrationController = require('./controllers/RegistrationController');
const mongoDbConfiguration = require('./config/mongoDbConfig');
const CreateTodoController = require('./controllers/CreateTodoController');
const CategoryController = require('./controllers/CategoryController');
const AllTodoController = require('./controllers/AllTodoController');
const app=express()
app.use(express.json())
let port=process.env.PORT || 8000
mongoDbConfiguration()

app.post("/registration",RegistrationController)
app.post("/create-todo",CreateTodoController)
app.post("/create-todo/category",CategoryController)
app.get("/all-todo",AllTodoController)
app.listen(port,()=>{
    console.log("server is running",port)
})
