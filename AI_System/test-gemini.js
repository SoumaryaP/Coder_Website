import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

async function run() {
  console.log("API Key loaded:", process.env.GOOGLE_API_KEY);

  const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
  const result = await model.embedContent("Hello Codemitra, testing embeddings!");

  console.log("✅ Got embedding of length:", result.embedding.values.length);
}

run().catch(console.error);
