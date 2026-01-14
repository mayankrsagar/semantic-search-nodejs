// Import mongoose to define database schema
import mongoose from "mongoose";

// Define the schema for documents that will be stored in MongoDB
const docSchema = new mongoose.Schema({
  // The actual text content of the document
  text: { type: String, required: true },
  // Optional metadata (category, author, date, etc.)
  metadata: { type: Object, default: {} },
  // Vector embedding: array of numbers representing the text semantically
  // This is what enables semantic search - similar texts have similar embeddings
  embedding: [Number],
});

// Export the model to use in controllers
// Collection name is "docs" in the database
export default mongoose.model("Doc", docSchema, "docs");
