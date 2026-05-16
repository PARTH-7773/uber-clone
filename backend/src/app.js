import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"

import userRouter from "./routes/user.route.js";

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173"
}))

app.get("/", (req, res) => {
    res.status(200).json({
        message: "hello world",
        success: true
    })
});

app.use("/api/user", userRouter)




export default app;