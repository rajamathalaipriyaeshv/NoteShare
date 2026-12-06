const User = require("../model/userSchema")
const bcrypt = require("bcrypt")

const register = async(req,res)=>{
    try{
        const {name,email,phno,pass,cpass} = req.body
        if(!name || !email || !phno || !pass){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        if(pass!==cpass){
            return res.status(400).json({
                success: false,
                message: "Password do not match"
            })
        }

        const isexist = await User.findOne({email})
        if(isexist){
            return res.status(409).json({
                success: false,
                message: "Email already exist"
            })
        }

        const hpass = await bcrypt.hash(pass,10)

        const user= new User({
            name,email,phno,pass:hpass
        })

        await user.save()

        res.status(200).json({
            success: true,
            message: "Registration Successfull"
        })
    }
    catch(error){
        if(error.name === "ValidationError"){
            return res.status(400).json({
                success: false,
                message: "Validation Error"
            })
        }
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const login = async(req,res)=>{
    try{
        const {email,pass} = req.body
        const userdata = await User.findOne({email})
        if(!userdata){
            return res.status(400).json({
                success: false,
                message: "User Not Found"
            })
        }
        const vpass = await bcrypt.compare(pass, userdata.pass)
        
        if(!vpass){
            return res.status(400).json({
                success: false,
                message: "Wrong Password"
            })
        }
        res.status(200).json({
            success: true,
            message: "Login Successful"
        })

    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

module.exports = {register, login}