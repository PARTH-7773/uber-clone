import express from "express";
import { body } from "express-validator";
import { loginCaptainValidation, registerCaptainValidation } from "../validation/capain.validation.js";
import { registerCaptain, loginCaptain, getCaptainProfile, logoutCaptain } from "../controllers/captain.controller.js";
import { captainMiddleware } from "../middlewares/auth.middleware.js";

const captainRouter = express.Router()

captainRouter.post('/register', registerCaptainValidation, registerCaptain);
captainRouter.post('/login', loginCaptainValidation, loginCaptain);
captainRouter.get('/profile', captainMiddleware, getCaptainProfile);
captainRouter.get('/logout',captainMiddleware,logoutCaptain)


export default captainRouter;