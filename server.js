// Load environment variables from .env file
import dotenv from "dotenv";
// Import Express framework for building REST API
import express from "express";

// Import database connection function
import { connectDB } from "./config/db.js";
// Import API routes
import documentRoutes from "./routes/documentRoutes.js";

// Initialize environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Connect to MongoDB database
await connectDB();

// Register API routes
app.use("/", documentRoutes);

// Start the server
app.listen(process.env.PORT || 3000, () => console.log("listening"));
