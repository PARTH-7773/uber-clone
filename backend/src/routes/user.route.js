import { Router } from "express";
import { body } from "express-validator";

import userController from "../controllers/user.controller.js";

const router = Router()
/**
 * POST - POST/api/user/register
 * @access - public
 * @description - user register OR create new user account
*/
router.post("/register", [
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({ min: 3 }).withMessage('First name is must be at least 3 charactors long.'),
    body('password').isLength({ min: 6 }).trim().withMessage('Password must be at least six charactors long')
],
    userController.registerUser);
/**
 * POST - POST/api/user/login
 * @access - public
 * @description - user login 
*/
router.post("/login", [
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({ min: 6 }).trim().withMessage('Password must be at least 6 charactors long')
], userController.loginUser)



export default router;