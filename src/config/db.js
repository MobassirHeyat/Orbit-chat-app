import { MONGO_URI } from "./env.js";
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("DB is connected");
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}