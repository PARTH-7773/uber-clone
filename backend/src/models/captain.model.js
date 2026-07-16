import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import config from "../config/ENV.config.js";


const captainSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: [true, 'First name is required'],
            minlength: [3, 'First name must be at least 3 charactors long']
        },
        lastname: {
            type: String,
            // minlength: [3, 'Lastname must be at at least 3 charactors long']
        }
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        unique: [true, "Email already exist"],
        lowerecase: true,
        minlength: [6, "Email must be 6 charactors long"],
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    socketId: {
        type: String
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'inactive'
    },
    vehical: {
        color: {
            type: String,
            required: true,
            minlength: [3, 'Color must be at least 3 charactors long']
        },
        plate: {
            type: String,
            require: true,
            minlength: [3, 'Plate must be at least 3 charactors long']
        },
        capacity: {
            type: Number,
            required: true,
            minlength: [1, 'Capacity must be at least 1']
        },
        vehicalType: {
            type: String,
            required: true,
            enum: ['car','motorcycle', 'auto']
        }
    },
    location: {
        lat: {
            type: Number
        },
        lng: {
            type: Number
        }
    }
})

captainSchema.methods.generateAuthToken = function () {
    const token = jwt.sign({ _id: this._id }, config.JWT_SECRET, { expiresIn: "24h" })
    return token
}

captainSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

captainSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10);
}

const captainModel = mongoose.model('captain', captainSchema)

export default captainModel

