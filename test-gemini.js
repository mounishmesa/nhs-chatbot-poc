const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function testGeminiConnection() {
  console.log("Testing Gemini API connection...");
  console.log("API Key exists:", !!process.env.REACT_APP_GEMINI_API_KEY);
  console.log("API Key (first 10 chars):", process.env.REACT_APP_GEMINI_API_KEY?.substring(0, 10) + "...");

  try {
    const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    console.log("Sending test prompt...");
    const result = await model.generateContent("Hello, can you respond with 'API connection successful'?");
    const response = await result.response;
    const text = response.text();

    console.log("✅ Success! Response:", text);
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error("Full error:", error);
  }
}

testGeminiConnection();