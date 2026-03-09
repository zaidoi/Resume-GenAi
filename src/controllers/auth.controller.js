const userModel = require("../models/user.model")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.model')

/**
 * @name registerUserController
 * @description Register a new user,expects username,email and password
 * @access Public
 */

async function registerUserController(req,res){
     
    const {username,email,password} = req.body

    if (!username || !email || !password){
        return res.status.json({
            message:"Please provide username,email and password"
        })
    }

   const isUserAlreadyExists = await  userModel.findOne({
    $or: [{username},{email}]
   })

   if(isUserAlreadyExists){
    return res.status(400).json({
        message:"Account already exists with this email address or username"
    })
   }

   const hash = await bcrypt.hash(password,10)

  const user =  await userModel.create({
    username:username,
    email:email,
    password:hash
   })

   const token = jwt.sign(
    {id:user._id,username:username},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
   )

   res.cookie("token",token)
   
   res.status(201).json({
    message:"User registered successfully",
    user:{
        id:user._id,
        username:user._username,
        email:user.email
    }
   })

}

/**
 * @name loginInUserController
 * @description loginin the user takes email and password in the body
 * @access Public
 */
async function loginUserController(req,res){
    const {email,password} = req.body

    const findUser = await userModel.findOne({email:email})
    if(!findUser){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const isPasswordValid= await bcrypt.compare(password,findUser.password)

    if(!isPasswordValid)
         return res.status(400).json({
            message:"Invalid email or password"
        })
    

    const token = jwt.sign(
        { id:findUser._id, username:findUser.username},
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
    )
    res.cookie("token",token)

     res.status(200).json({
        message:"User logged in Succesfully",
        user:{
            id: findUser._id,
            email: findUser.email,
            username: findUser.username
        }
    })
}

/**
 * @name logOutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */
async function logoutUserController(req,res){
    const token = req.cookie.token;
    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token")

    res.status(200).json({
        message:"User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get current logged in user details, expects token in the request cookie
 * @access Private
 */
async function getMeController (req,res){
    const user = await userModel.findById(req.user.id);

    res.status(200).json({
        message:"User detailed fetched successfully",
        user:{
            id:user.id,
            username:user.username,
            email:user.email
        }
    })
}

module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}