# 🔍 Semantic Search with Vector Embeddings

A production-ready semantic search API built with Node.js, MongoDB Atlas, and HuggingFace embeddings. This project demonstrates how to implement vector search for finding semantically similar documents, not just keyword matches.

## 🌟 What is Semantic Search?

Traditional search looks for exact keyword matches. Semantic search understands the **meaning** behind your query:

- Query: "artificial intelligence" → Finds documents about "machine learning", "neural networks", "AI"
- Query: "web development" → Finds documents about "JavaScript", "HTML", "frontend"

This is powered by **vector embeddings** - converting text into arrays of numbers that capture semantic meaning.

## 🚀 Features

- ✅ **Vector Embeddings**: Convert text to semantic vectors using HuggingFace models
- ✅ **Semantic Search**: Find similar documents by meaning, not just keywords
- ✅ **Ranked Search**: Boost results based on metadata (category, author, date, etc.)
- ✅ **MongoDB Atlas Vector Search**: Efficient vector similarity search at scale
- ✅ **MVC Architecture**: Clean, maintainable code structure
- ✅ **RESTful API**: Easy-to-use endpoints

## 📋 Prerequisites

- Node.js (v18+)
- MongoDB Atlas account (free tier works)
- HuggingFace API token (free)

## 🛠️ Installation

1. **Clone the repository**

```bash
git clone https://github.com/mayankrsagar/semantic-search-nodejs
cd semantic-search
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file:

```env
MONGO_URI=your_mongodb_atlas_connection_string
HUGGINGFACE_API_KEY=your_huggingface_api_key
PORT=3000
```

4. **Set up MongoDB Atlas Vector Search Index**

In MongoDB Atlas, create a search index named `semanticVectorSearch`:

```json
{
  "fields": [
    {
      "type": "vector",
      "path": "embedding",
      "numDimensions": 768,
      "similarity": "cosine"
    }
  ]
}
```

5. **Start the server**

```bash
npm start
```

## 📚 API Endpoints

### 1. Create Document

**POST** `/documents`

Store a document with its vector embedding.

```json
{
  "text": "Machine learning is a subset of artificial intelligence",
  "metadata": {
    "category": "AI",
    "author": "John Doe"
  }
}
```

### 2. Get All Documents

**GET** `/documents`

Retrieve all documents (without embeddings).

### 3. Semantic Search

**POST** `/search`

Find documents similar to your query.

```json
{
  "query": "artificial intelligence and neural networks",
  "k": 5
}
```

**Response:**

```json
[
  {
    "_id": "...",
    "text": "Deep learning uses neural networks...",
    "metadata": { "category": "AI" },
    "score": 0.89
  }
]
```

### 4. Ranked Search

**POST** `/search-ranked`

Search with metadata-based ranking boost.

```json
{
  "query": "programming languages",
  "k": 5,
  "boostField": "category",
  "boostValue": "Programming",
  "boostMultiplier": 2.0
}
```

## 🧠 How It Works

### 1. **Text to Vector Embedding**

```
"Machine learning is AI"
    ↓ HuggingFace Model
[0.12, 0.84, 0.33, ..., 0.91] (768 numbers)
```

### 2. **Storing Documents**

- Text is converted to a vector embedding
- Both text and embedding are stored in MongoDB
- Embedding captures the semantic meaning

### 3. **Searching**

- Query is converted to a vector
- MongoDB compares query vector with all document vectors
- Returns documents with highest similarity scores

### 4. **Why This Works**

- Similar texts have similar vector representations
- "AI" and "artificial intelligence" get similar embeddings
- Search finds semantic matches, not just keyword matches

## 📁 Project Structure

```
semantic-search/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   └── Document.js           # Document schema with embedding field
├── controllers/
│   └── documentController.js # Business logic for CRUD and search
├── routes/
│   └── documentRoutes.js     # API route definitions
├── server.js                 # Express app entry point
├── huggingface-client.js     # Embedding generation
└── .env                      # Environment variables
```

## 🎯 Use Cases

- **Knowledge Base Search**: Find relevant documentation
- **E-commerce**: Product search by description
- **Content Discovery**: Recommend similar articles
- **Customer Support**: Find similar support tickets
- **Research**: Find related papers and documents

## 🔧 Technologies Used

- **Node.js & Express**: Backend framework
- **MongoDB Atlas**: Database with vector search
- **Mongoose**: ODM for MongoDB
- **HuggingFace**: Text embedding models
- **Vector Search**: Semantic similarity matching

## 📖 Learning Resources

- [MongoDB Vector Search Docs](https://www.mongodb.com/docs/atlas/atlas-vector-search/vector-search-overview/)
- [HuggingFace Embeddings](https://huggingface.co/docs/transformers/main_classes/feature_extractor)
- [What are Vector Embeddings?](https://www.mongodb.com/basics/vector-embeddings)

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📝 License

MIT License - feel free to use this project for learning or production.

## ⭐ Show Your Support

If this project helped you understand vector search and embeddings, give it a star! ⭐

---

**Built with ❤️ for developers learning semantic search and vector embeddings**
