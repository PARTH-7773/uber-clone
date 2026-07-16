import { validationResult } from "express-validator";
import { createUser } from "../services/user.service.js";
import userModel from "../models/user.model.js";
import BlackListToken from "../models/blackList.model.js";

const registerUser = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // console.log(errors.array());
        return res.status(400).json({ data: errors.array() })
    }

    // console.log(req.body)
    const { fullname, email, password } = req.body
    if (await userModel.findOne({ email })) {
        return res.status(400).json({
            success: false,
            message: "User already exist",
        })
    }
    const hasedPassword = await userModel.hashPassword(password)
    // console.log(hasedPassword);
    const user = await createUser({ fullname, email, hasedPassword })

    const token = await user.generateAuthToken()
    res.status(201).json({
        success: true,
        message: "User register success..",
        data: user,
        token
    })
}

const loginUser = async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    const { email, password } = req.body

    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
        return res.status(401).json({
            success: false,
            message: "User not found"
        })
    }

    const matchPassword = await user.comparePassword(password);
    // console.log(validPassword);
    if (!matchPassword) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password",
            data: null
        })
    }

    const token = await user.generateAuthToken()
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        samSite: "lax",
        maxAge: 60 * 60 * 24 * 1000
    })
    res.status(200).json({
        success: true,
        message: "User login success.",
        data: user,
        token
    })
}

const getUserProfile = async (req, res) => {
    // console.log('wait broo',req.user)

    return res.status(200).json({
        success: true,
        message: "User profile fetch success",
        data: req.user
    })
}

const logoutUser = async (req, res) => {

    const token = req.cookies.token || req.headers.authorization.split(" ")[1];
    console.log(token)

    await BlackListToken.create({ token :token})
    res.clearCookie('token');
    
    res.status(200).json({
        succes: true,
        message: "User logged out"
    })
}


export default { registerUser, loginUser, getUserProfile, logoutUser }