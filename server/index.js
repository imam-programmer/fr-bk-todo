require('dotenv').config()
const express=require("express");
const RegistrationController = require('./controllers/RegistrationController');
const mongoDbConfiguration = require('./config/mongoDbConfig');
const app=express()
let port=process.env.PORT || 8000
mongoDbConfiguration()

app.post("/registration",RegistrationController)
app.listen(port,()=>{
    console.log("server is running",port)
})


// 