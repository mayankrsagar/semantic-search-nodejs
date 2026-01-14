// Import the Document model to interact with MongoDB
import Doc from "../models/Document.js";
// Import function to convert text into vector embeddings
import { generateEmbedding } from "../huggingface-client.js";

// Controller to create a new document with its embedding
export const createDocument = async (req, res) => {
  try {
    const { text, metadata } = req.body;
    if (!text) return res.status(400).send({ error: "text required" });

    // Convert text to vector embedding (array of numbers)
    // This embedding captures the semantic meaning of the text
    const embedding = await generateEmbedding(text);
    
    // Save document with text, metadata, and embedding to database
    const doc = await Doc.create({ text, metadata: metadata || {}, embedding });
    res.send({ insertedId: doc._id });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
};

// Controller to retrieve all documents (without embeddings to reduce response size)
export const getAllDocuments = async (req, res) => {
  try {
    // Find all documents but exclude the embedding field
    const docs = await Doc.find({}).select("-embedding");
    res.send(docs);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
};

// Controller for vector search - finds documents similar to the query
export const searchDocuments = async (req, res) => {
  try {
    const { query, k = 5 } = req.body;
    if (!query) return res.status(400).send({ error: "query required" });

    // Convert search query to vector embedding
    const qVec = await generateEmbedding(query);

    // MongoDB aggregation pipeline for vector search
    const pipeline = [
      {
        // $vectorSearch: MongoDB Atlas operator for semantic search
        // It compares the query vector against all document embeddings
        $vectorSearch: {
          index: "semanticVectorSearch", // Name of the Atlas Search index
          path: "embedding", // Field containing the vector embeddings
          queryVector: qVec, // The query converted to vector
          numCandidates: Number(k) * 10, // Number of candidates to consider
          limit: Number(k), // Return top k results
        },
      },
      {
        // Project only the fields we want to return
        $project: {
          text: 1,
          metadata: 1,
          score: { $meta: "vectorSearchScore" }, // Similarity score
        },
      },
    ];

    const results = await Doc.aggregate(pipeline);
    res.send(results);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
};

// Controller for ranked search - boosts results based on metadata
// Example: boost documents with specific category or author
export const searchRanked = async (req, res) => {
  try {
    const { query, k = 5, boostField, boostValue, boostMultiplier = 1.5 } = req.body;
    if (!query) return res.status(400).send({ error: "query required" });

    // Convert query to vector
    const qVec = await generateEmbedding(query);

    const pipeline = [
      {
        // Get more candidates than needed for re-ranking
        $vectorSearch: {
          index: "semanticVectorSearch",
          path: "embedding",
          queryVector: qVec,
          numCandidates: Number(k) * 20,
          limit: Number(k) * 2,
        },
      },
      {
        // Add fields for ranking logic
        $addFields: {
          vectorScore: { $meta: "vectorSearchScore" },
          // Check if document matches the boost criteria
          boosted: boostField && boostValue ? { $eq: [`$metadata.${boostField}`, boostValue] } : false,
        },
      },
      {
        // Calculate final score: boost matching documents
        $addFields: {
          finalScore: {
            $cond: {
              if: "$boosted",
              then: { $multiply: ["$vectorScore", boostMultiplier] }, // Multiply score
              else: "$vectorScore", // Keep original score
            },
          },
        },
      },
      { $sort: { finalScore: -1 } }, // Sort by final score
      { $limit: Number(k) }, // Return top k results
      { $project: { text: 1, metadata: 1, score: "$finalScore" } },
    ];

    const results = await Doc.aggregate(pipeline);
    res.send(results);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: err.message });
  }
};
