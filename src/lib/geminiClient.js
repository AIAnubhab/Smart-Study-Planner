import { GoogleGenerativeAI } from "@google/generative-ai";

// This line pulls the key from your .env file
const apiKey = import.meta.env.AIzaSyBy6st9sjxNHzKY1bFG712-GNgB205daP8;

if (!apiKey) {
  console.error("API Key is missing! Check your .env file.");
}

const genAI = new GoogleGenerativeAI(apiKey);
export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });