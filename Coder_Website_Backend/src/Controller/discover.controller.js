// filepath: backend/src/controllers/discover.controller.js
import { updateUserEmbedding } from "../../../AI_System/Services/Embeddings.js";
import { findMatches } from "../../../AI_System/Services/Matcher.js";

export async function getDiscoverSuggestions(req, res) {
  try {
    const { id } = req.params; // userId

    // ✅ Ensure the user has an embedding
    await updateUserEmbedding(id);

    // ✅ Get top matches
    const matches = await findMatches(id, 10);

    res.json({ matches });
  } catch (err) {
    console.error("❌ Discover error:", err);
    res.status(500).json({ error: err.message });
  }
}
