import { body } from "express-validator";

export const registerCaptainValidation = [
    body("email").trim().isEmail().withMessage("Invalid email"),
    body("fullname.firstname").trim().isLength({min:3}).withMessage("First name must be at least 3 charactors long"),
    body("password").trim().isLength({min:6}).withMessage("Password must be at least 6 charactors long"),
    body("vehical.color").trim().isLength({min:3}).withMessage("Color must be at least 3 charactors long"),
    body("vehical.plate").trim().isLength({min:3}).withMessage("Plate must be at least 3 charactors long"),
    body("vehical.capacity").trim().isLength({min:1}).withMessage("Capacity at least 1 charactors"),
    body("vehical.vehicalType").trim().isIn(['car','motorcycle','auto']).withMessage("Invalid vehical type"),
]

export const loginCaptainValidation = [
    body('email').trim().isEmail().withMessage("Invalid email"),
    body('password').notEmpty().withMessage("password is requires")
]
