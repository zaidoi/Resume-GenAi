const userModel = require("../models/user.model")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

/**
 * @route registerUserController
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
 * @route loginInUserController
 * @description loginin the user takes email and password in the body
 * @access Public
 */
async function loginInUserController(req,res){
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
module.exports = {
    registerUserController,
    loginInUserController
}