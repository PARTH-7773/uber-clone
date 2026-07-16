import { validationResult } from "express-validator";

import BlackListToken from "../models/blackList.model.js";
import captainModel from "../models/captain.model.js";
import { createCaptain } from "../services/capain.service.js";

async function registerCaptain(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array()
        });
    }

    const { fullname, email, password, vehical } = req.body;
    try {

        const captainExist = await captainModel.findOne({ email });
        if (captainExist) {
            return res.status(401).json({
                success: false,
                message: "Captain already exist"
            })
        }

        if (!fullname || !email || !password || !vehical) {
            return res.status(401).json({
                success: false,
                message: "All fields are required"
            });
        }

        const captain = await createCaptain(fullname, email, password, vehical);
        const token = await captain.generateAuthToken();

        res.status(201).json({
            success: true,
            message: "Captain create successfully",
            data: captain,
            token
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success: false,
            messsage: error.message
        })
    }
}

async function loginCaptain(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array()
        })
    }

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(401).json({
            success: false,
            message: "All fields are required"
        })
    }

    try {

        const captain = await captainModel.findOne({ email }).select("+password");

        if (!captain) {
            return res.status(401).json({
                success: false,
                message: "Captain not found"
            });
        }

        const matchPassword = await captain.comparePassword(password);
        if (!matchPassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const token = await captain.generateAuthToken()
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            samSite: "lax",
            maxAge: 60 * 60 * 24 * 1000
        })

        res.status(200).json({
            success: true,
            message: 'Captain login success',
            data: captain,
            token
        })

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success: false,
            messsage: error.message
        })
    }
}

async function getCaptainProfile(req, res) {
    return res.status(200).json({
        success: true,
        message: 'Captain profile fetch successfully',
        data: req.captain
    })
}

async function logoutCaptain(req, res) {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    await BlackListToken.create({ token: token })
    res.clearCookie('token');

    res.status(200).json({
        success: true,
        message: "Captain logged out"
    })
}

export { registerCaptain, loginCaptain, getCaptainProfile, logoutCaptain }



