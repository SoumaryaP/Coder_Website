import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import UserRouter from "./Routes/user.router.js"
import PostRouter from "./Routes/post.router.js"
import ConnectionRouter from "./Routes/connection.router.js"
import MessageRouter from "./Routes/message.router.js"
import discoverRoutes from "./routes/discover.router.js";

const app=express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

app.use("/api/user",UserRouter)
app.use("/api/post",PostRouter)
app.use("/api/connection",ConnectionRouter)
app.use("/api/message",MessageRouter)
app.use("/api/discover",discoverRoutes)

export {app}