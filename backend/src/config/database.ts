
import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is missing from environment variables"
    );
  }

  try {
    console.log("Connecting to MongoDB Atlas...");

    const options = {
      serverSelectionTimeoutMS: 15000,
    };
    await mongoose.connect(mongoUri, options);

    console.log("MongoDB database connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
}
