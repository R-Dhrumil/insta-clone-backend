const express = require("express");
const userModel = require("../models/user.model");
const blacklistModel = require("../models/blacklist.model");
const authRouter = express.Router();
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middleware/auth.middleware");



/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerController);



/** * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */ 
authRouter.post("/login", authController.loginController);

/**
 * @route GET /api/auth/getme
 * @desc Get the authenticated user's details
 * @access Private
 */
authRouter.get("/getme", identifyUser,authController.getmeController);  
 

/**
 * @route GET /api/auth/logout
 * @desc Logout a user
 * @access Private
 */
authRouter.get("/logout", identifyUser, authController.logoutController);   
 

module.exports = authRouter;
