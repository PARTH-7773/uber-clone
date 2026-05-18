import { validationResult } from "express-validator";
import { createUser, findUserDB } from "../services/user.service.js";
import userModel from "../models/user.model.js";

const registerUser = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // console.log(errors.array());
        return res.status(400).json({ errors: errors.array() })
    }

    const { fullname, email, password } = req.body
    if (await userModel.findOne({ email })) {
        return res.status(400).json({
            success: false,
            message: "User already exist in this email.",
            data: null
        })
    }
    const hasedPassword = await userModel.hashPassword(password)
    // console.log(hasedPassword);
    const user = await createUser({ fullname, email, hasedPassword })

    const token = await user.generateAuthToken()
    res.status(201).json({
        success: true,
        message: "User register success..",
        data: {
            _id: user.id,
            fullname: `${user.fullname.firstname} ${user.fullname.lastname ? user.fullname.lastname : ''}`,
            email: user.email,
        },
        token
    })
}

const loginUser = async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    const { email, password } = req.body
    const user = await findUserDB(email);
    // console.log(user);

    if (!user) {
        return res.status(400).json({
            success: false,
            message: "User not found",
            data: null
        })
    }
    const validPassword = await user.comparePassword(password);
    // console.log(validPassword);
    if (!validPassword) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials",
            data: null
        })
    }

    const token = await user.generateAuthToken()

    res.status(200).json({
        success: true,
        message: "User login success.",
        data: {
            data: {
                _id: user.id,
                fullname: `${user.fullname.firstname} ${user.fullname.lastname ? user.fullname.lastname : ''}`,
                email: user.email,
            },
        },
        token
    })
}


export default { registerUser, loginUser }