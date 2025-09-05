import mongoose from "mongoose";
import { DB_NAME } from "../Constant.js";

const connectDB=async()=>{
    try {
        const ConnectionDB=await mongoose.connect(process.env.MONGO_DB_URI)
        console.log(`MongoDB connected !! HOST:${ConnectionDB.connection.host}`)
    } catch (error) {
        console.log("error",error)
        process.exit(1);
    }
}

export default connectDB