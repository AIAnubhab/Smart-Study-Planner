// src/services/llmService.js

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

if (!API_KEY) {
  console.warn(
    "VITE_GROQ_API_KEY is not defined. Set it in your .env and on Vercel."
  );
}

export async function getTopicSummary(topic) {
  const prompt = `Explain the following topic in a simple, student-friendly way with a clear summary and key points:\n\n"${topic}"`;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful study assistant. Explain topics clearly for students, with simple language and short explanations.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_completion_tokens: 512,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      console.error("Groq API error:", response.status, errBody);
      throw new Error(
        errBody?.error?.message ||
          `Groq API request failed with status ${response.status}`
      );
    }

    const data = await response.json();

    const content =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response.";

    return content;
  } catch (err) {
    console.error("getTopicSummary error:", err);
    throw err;
  }
}