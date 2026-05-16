import dotenv from "dotenv";
dotenv.config()
import http from "http";

import config from "./src/config/ENV.config.js";
import connectDB from "./src/config/db.config.js";
import app from "./src/app.js";

const server = http.createServer(app)
server.listen(config.PORT, ()=>{
    console.log(`Server is running port http://localhost:${config.PORT}`)
    connectDB()
})
