const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function listAvailableModels() {
  console.log("Listing available Gemini models...");

  try {
    const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

    // Try to list models
    const models = await genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log("Testing gemini-1.5-flash model...");

    const result = await models.generateContent("Hello, can you respond with 'API connection successful with gemini-1.5-flash'?");
    const response = await result.response;
    const text = response.text();

    console.log("✅ Success with gemini-1.5-flash! Response:", text);
  } catch (error) {
    console.error("❌ Error with gemini-1.5-flash:", error.message);

    // Try alternative model
    try {
      console.log("Trying gemini-1.5-pro model...");
      const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
      const models = await genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

      const result = await models.generateContent("Hello, can you respond with 'API connection successful with gemini-1.5-pro'?");
      const response = await result.response;
      const text = response.text();

      console.log("✅ Success with gemini-1.5-pro! Response:", text);
    } catch (error2) {
      console.error("❌ Error with gemini-1.5-pro:", error2.message);
    }
  }
}

listAvailableModels();