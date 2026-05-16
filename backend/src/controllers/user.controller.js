import { validationResult } from "express-validator";
import { createUser } from "../services/user.service.js";
import userModel from "../models/user.model.js";

const registerUser = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // console.log(errors.array());
        return res.status(400).json({ errors: errors.array() })
    }

    const { fullname, email, password } = req.body
    if (await userModel.findOne({email})) {
        return res.status(400).json({
            success:false,
            message:"User already exist in this email.",
            data:null
        })
    }
    const hasedPassword = await userModel.hashPassword(password)
    // console.log(hasedPassword);
    const user = await createUser({fullname,email,hasedPassword})

    const token = await user.generateAuthToken()
    res.status(201).json({
        success:true,
        message:"User register success..",
        data:{
            _id:user.id,
            fullname:user.fullname,
            email:user.email,
        },
        token
    })
}

export default { registerUser, }