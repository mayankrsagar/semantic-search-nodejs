// Import Express router to define API routes
import express from "express";
// Import controller functions that handle the business logic
import { createDocument, getAllDocuments, searchDocuments, searchRanked } from "../controllers/documentController.js";

const router = express.Router();

// POST /documents - Create a new document with embedding
router.post("/documents", createDocument);

// GET /documents - Retrieve all documents
router.get("/documents", getAllDocuments);

// POST /search - Semantic search using vector similarity
router.post("/search", searchDocuments);

// POST /search-ranked - Semantic search with metadata-based ranking boost
router.post("/search-ranked", searchRanked);

export default router;
