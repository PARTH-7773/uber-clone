import userModel from "../models/user.model.js";

export const createUser = async ({ fullname, email, hasedPassword }) => {
    if (!fullname.firstname || !email || !hasedPassword) {
        throw new Error("All fields are required.");
    }
    const user = await userModel.create({
        fullname: {
            firstname: fullname.firstname,
            lastname: fullname?.lastname
        },
        email,
        password: hasedPassword
    });

    return user
}

export const findUserDB = async (email) => {
    if (!email) {
        throw new Error("Email not exixst");
    }
    return await userModel.findOne({email}).select("+password")
}
