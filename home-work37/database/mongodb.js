import mongoose from "mongoose";
import { MONGO_URI } from "../config/dotenv.config.js";

const connectDB = async () =>{
    try{
        await mongoose.connect(MONGO_URI)
        console.log("Mongodb connected successfully");
    } catch(e){
        console.error("MongoDB connection failed:", e);
    }
}

export default connectDB