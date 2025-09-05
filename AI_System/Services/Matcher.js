import { User } from "../../Coder_Website_Backend/src/Model/user.model.js";

/**
 * Find top N similar users using MongoDB Atlas vector search
 */
export async function findMatches(userId, limit = 10) {
  const user = await User.findById(userId);
  if (!user?.embedding) throw new Error("User has no embedding");

  try {
    const matches = await User.aggregate([
      {
        $search: {
          index: "embedding_index", // create in MongoDB Atlas
          knnBeta: {
            vector: user.embedding,
            path: "embedding",
            k: limit,
          },
        },
      },
      { $match: { _id: { $ne: user._id } } }, // exclude self
      {
        $project: {
          username: 1,
          fullName: 1,
          bio: 1,
          avatar: 1,
          score: { $meta: "searchScore" },
        },
      },
    ]);

    return matches;
  } catch (err) {
    console.error("❌ Error finding matches:", err);
    throw err;
  }
}
