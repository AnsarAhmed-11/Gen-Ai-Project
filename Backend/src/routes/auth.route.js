import { Router } from "express";
import {loginController, registerController,logoutController, getMeController} from "../controllers/auth.controller.js"
import { authUser } from "../middleware/auth.middleware.js";
const authRouter = Router();
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access public
 */
authRouter.post("/register",registerController)
/**
 * @route POST /api/auth/login
 * @description login with email & password
 * @access public
 */
authRouter.post("/login",loginController)
/**
 * @route GET /api/auth/logout
 * @description clear token from user and added in blacklist
 * @access public
 */
authRouter.get("/logout",logoutController)
/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
authRouter.get("/get-me",authUser,getMeController)

export default authRouter;
