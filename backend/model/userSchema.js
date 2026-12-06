const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    phno: String,
    pass: String
})

module.exports = userSchema