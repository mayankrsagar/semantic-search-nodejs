import dotenv from "dotenv";

import { generateEmbedding } from "./embedding.js";

// dotenv.config({ path: path.resolve(process.cwd(), ".env") });
dotenv.config();

const run = async () => {
  try {
    const vector = await generateEmbedding("How do I reset my password?");
    if (vector) {
      console.log(vector.length);
      console.log("Embedding length:", vector.length);
    } else {
      console.log("No embedding returned.");
    }
  } catch (err) {
    console.error("Error in run():", err.message);
  }
};

run();
