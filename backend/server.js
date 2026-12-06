const express = require("express")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const app = express()


app.listen(5000,()=>{
    console.log("Server running in port 5000")
})