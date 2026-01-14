import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const HF_SPACE_URL =
  "https://lamhieu-lightweight-embeddings.hf.space/v1/embeddings";

export async function generateEmbedding(text) {
  try {
    const response = await axios.post(
      HF_SPACE_URL,
      {
        model: "bge-m3", // model name required by the Space
        input: text, // text to embed
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`, // your auth key
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    return response.data?.data?.[0]?.embedding;
  } catch (error) {
    console.error(
      "Error generating embedding:",
      error.response?.data || error.message
    );
    return null;
  }
}
