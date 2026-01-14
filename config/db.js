// Import mongoose to interact with MongoDB
import mongoose from "mongoose";

// Function to establish connection to MongoDB
export const connectDB = async () => {
  // Connect to MongoDB using connection string from environment variables
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
};
