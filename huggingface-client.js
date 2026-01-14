// huggingface-client.js
import axios from "axios";
import dotenv from "dotenv";

// import { generateEmbedding } from "./huggingface-client.js";

dotenv.config();

const HF_SPACE_URL =
  process.env.HF_SPACE_URL ||
  "https://lamhieu-lightweight-embeddings.hf.space/v1/embeddings";
const HF_API_KEY = process.env.HF_API_KEY;
if (!HF_API_KEY) {
  console.warn("Warning: HF_API_KEY not set in env");
}

const axiosInstance = axios.create({
  baseURL: HF_SPACE_URL,
  timeout: 20_000, // 20s
  headers: {
    Authorization: `Bearer ${HF_API_KEY}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// simple exponential backoff retry
async function retry(fn, { retries = 3, baseDelay = 500 } = {}) {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      attempt++;
      if (attempt > retries) throw err;
      const delay =
        baseDelay * 2 ** (attempt - 1) + Math.floor(Math.random() * 200);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}

/**
 * generateEmbedding
 * - accepts string or array of strings
 * - supports optional batching
 * - returns single vector or array of vectors (matching input order)
 */
export async function generateEmbedding(
  input,
  { model = "bge-m3", batchSize = 8 } = {}
) {
  const inputs = Array.isArray(input) ? input : [input];

  // basic validation / trimming
  const safeInputs = inputs.map((s) =>
    typeof s === "string" ? s.trim() : String(s)
  );

  const batches = [];
  for (let i = 0; i < safeInputs.length; i += batchSize) {
    batches.push(safeInputs.slice(i, i + batchSize));
  }

  const results = [];

  for (const batch of batches) {
    const payload = {
      model,
      input: batch,
    };

    const res = await retry(() =>
      axiosInstance.post("", payload).then((r) => r.data)
    );

    // Many Spaces return { data: [ { embedding: [...] }, ... ] }
    if (!res || !res.data) {
      throw new Error("Unexpected HF response shape: " + JSON.stringify(res));
    }

    // normalize different possible response shapes:
    for (const item of res.data) {
      // try common paths
      const emb = item?.embedding ?? item?.vector ?? item?.data ?? null;
      if (!emb || !Array.isArray(emb)) {
        throw new Error(
          "No embedding found in HF response item: " +
            JSON.stringify(item).slice(0, 200)
        );
      }
      results.push(emb);
    }
  }

  return Array.isArray(input) ? results : results[0];
}

// (async () => {
//   const v1 = await generateEmbedding("Hello world");
//   console.log("vector length:", v1.length);

//   const batch = await generateEmbedding(
//     ["first text", "second text", "third text"],
//     { batchSize: 2 }
//   );
//   console.log("batch vectors:", batch.length);
// })();
