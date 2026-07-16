import captainModel from "../models/captain.model.js";


const createCaptain = async (fullname, email, password, vehical) => {

    const { firstname, lastname } = fullname;
    const { color, capacity, plate, vehicalType } = vehical;

    if (!firstname || !email || !password || !color || !capacity || !plate || !vehicalType) {
        throw new Error("All fields are required");
    }

    try {
        const hashPassword = await captainModel.hashPassword(password);
        const captain = await captainModel.create({
            fullname: {
                firstname,
                lastname
            },
            email,
            password: hashPassword,
            vehical: {
                color,
                plate,
                capacity,
                vehicalType
            }
        })

        return captain;
    } catch (error) {
        throw new Error(error);
    }
}

export { createCaptain }