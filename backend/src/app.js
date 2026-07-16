import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"

import userRouter from "./routes/user.route.js";
import captainRouter from "./routes/captain.route.js";

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))

app.get("/", (req, res) => {
    res.status(200).json({
        message: "hello world",
        success: true
    })
});

app.use("/api/user", userRouter)
app.use("/api/captain", captainRouter)




export default app;