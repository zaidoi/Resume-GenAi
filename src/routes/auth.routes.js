const { Router } = require('express')

const authController = require("../controllers/auth.controller")
const authRouter = Router()



/**
 * @route Post /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post('/register',authController.registerUserController)

/**
 * @route Post /api/auth/login
 * @description Login user with email and password
 * @access Public
 */
authRouter.post("/login",authController.loginInUserController)
module.exports = authRouter