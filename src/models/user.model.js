const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        unique:[true,"username already exits"],
        required: true
    },
    email:{
        type:String,
        unique:[true,"Email already there"],
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const userModel = mongoose.model('Users',userSchema)

module.exports = userModel