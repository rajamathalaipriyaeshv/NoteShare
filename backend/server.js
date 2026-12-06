const express = require("express")
const connectDB = require("./config/db")
const cors = require("cors")
const dotenv = require("dotenv")
const authRoute = require("./routes/authRoutes")

dotenv.config()
connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth",authRoute)

app.listen(5000,()=>{
    console.log("Server running in port 5000")
})