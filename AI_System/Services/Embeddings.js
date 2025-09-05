// filepath: AI_System/services/embedding.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import { User } from "../../Coder_Website_Backend/src/Model/user.model.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Ensure dotenv loads from AI_System/.env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (!process.env.GOOGLE_API_KEY) {
  console.error("❌ GOOGLE_API_KEY is missing — check AI_System/.env");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function updateUserEmbedding(userId) {
  console.log("🔑 Using key:", process.env.GOOGLE_API_KEY.slice(0, 8) + "...");

  const user = await User.findById(userId);
  if (!user?.bio) {
    console.log("⚠️ No bio found for user:", userId);
    return;
  }

  try {
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent(user.bio);

    user.embedding = result.embedding.values;
    await user.save();

    console.log(`✅ Updated embedding for ${user.username}`);
    return user.embedding;
  } catch (err) {
    console.error("❌ Gemini embedding error:", err.message);
    throw err;
  }
}
