import mongoose from "mongoose";
import env from "../config/env.ts";

const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI, {
      dbName: "byte-nest-db",
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    throw new Error("MongoDB connection failed");
  }
};

export default connectDB;
