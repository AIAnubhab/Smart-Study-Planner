// src/services/llmService.js

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
if (!GROQ_API_KEY || GROQ_API_KEY.length < 10) {
  console.warn("GROQ_API_KEY is not set or looks invalid.");
}

// This uses Groq's OpenAI-compatible chat completions endpoint [web:262][web:264]
export async function getTopicSummary(topic) {
  if (!topic?.trim()) {
    throw new Error("Topic is empty");
  }

  const url = "https://api.groq.com/openai/v1/chat/completions";

  const body = {
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "You are a helpful study assistant for a college student. " +
          "Explain topics in simple language with bullet points and a short example.",
      },
      {
        role: "user",
        content:
          "Summarize this topic in 2–4 short paragraphs, plus 3–5 bullet points and one small example:\n\n" +
          topic,
      },
    ],
    temperature: 0.5,
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    console.error("Groq error body:", errData);
    throw new Error(errData.error?.message || "Groq request failed");
  }

  const data = await res.json();

  // OpenAI-style structure: choices[0].message.content [web:262][web:264]
  const text =
    data.choices?.[0]?.message?.content || "No response text from Groq.";

  return text;
}