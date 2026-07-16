import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

import userModel from "../models/user.model.js";
import config from "../config/ENV.config.js";
import BlackListToken from "../models/blackList.model.js";
import captainModel from "../models/captain.model.js";


export const authMiddleware = async (req, res, next) => {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    // console.log(token)
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        })
    }

    try {
        const isBlackListed = await BlackListToken.findOne({ token })
        if (isBlackListed) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            })
        }

        const decode = jwt.verify(token, config.JWT_SECRET);
        const user = await userModel.findById(decode._id);
        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        })
    }
}

export const captainMiddleware =async (req, res, next) => {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        })
    }

    try {
        const isBlackListToken = await BlackListToken.findOne({ token });
        if (isBlackListToken) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            })
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);
        const captain = await captainModel.findById(decoded._id);
        req.captain = captain;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        })
    }

}