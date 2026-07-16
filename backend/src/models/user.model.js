import mongoose from "mongoose";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";
import config from "../config/ENV.config.js";

const userSchema = new mongoose.Schema({

    fullname: {
        firstname: {
            type: String,
            required: true,
            minlength: [3, "First name must be at least 3 charactors long"],
        },
        lastname: {
            type: String,
        }
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowarecase:true,
        minlength: [5, "Email must be at least 5 charactors long"]
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    socketId: {
        type: String
    },
    types:{
        type:String,
        enum:['seeker','employer','admin'],
        default:'seeker'
    },
    phone_no:{
        type:String,
        default:''
    }

}, { timestamps: true })

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
};

userSchema.methods.generateAuthToken = function () {
    const token = JWT.sign({ _id: this._id }, config.JWT_SECRET,{expiresIn:"24h"});
    return token;
};
userSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10);
};

const userModel = mongoose.model("user", userSchema);

export default userModel;

