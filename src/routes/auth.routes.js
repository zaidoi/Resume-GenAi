const { Router } = require('express')
const authMiddleware = require('../middlewares/auth.middleware')
const authController = require("../controllers/auth.controller")
const authRouter = Router()



/**
 * @route POST/api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post('/register',authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description Login user with email and password
 * @access Public
 */
authRouter.post("/login",authController.loginUserController)

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add it to blacklist
 * @access Public
 */
authRouter.get('/logout',authController.logoutUserController)

/** 
 * @route GET
 * @description get the current logged in user details
 * @access Private
*/
authRouter.get('/get-me',authMiddleware.authUser,authController.getMeController)
module.exports = authRouter