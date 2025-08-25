import mongoose from "mongoose";


const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/nalanda'

export const connectDB = async() => {
    try {
        await mongoose.connect(MONGODB_URL)
        console.log('Database connected');
    } catch (error) {
        console.error("❌ Database Connection Error:", error);
        process.exit(1)
    }
}

