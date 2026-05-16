import { connect } from "mongoose";
import config from "./ENV.config.js";

async function connectDB() {

    await connect(config.MONGO_URI)
        .then(() => {
            console.log("Connect ot DB");
        }).catch((err)=>{
            console.log(`Error in database connection ${err.message}`);
        });
}

export default connectDB;