import fetch from "node-fetch";
import "dotenv/config";  // loads .env

const apiKey = process.env.GOOGLE_API_KEY;

async function testEmbed() {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "models/text-embedding-004",
          content: { parts: [{ text: "Hello Codemitra" }] },
        }),
      }
    );

    const data = await response.json();
    console.log("Response:", data);
  } catch (err) {
    console.error("Error:", err);
  }
}

testEmbed();
