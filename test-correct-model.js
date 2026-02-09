const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function testCorrectModel() {
  console.log("Testing with current Gemini model names...");

  const modelsToTry = [
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-pro",
    "models/gemini-1.5-flash",
    "models/gemini-1.5-pro",
    "models/gemini-pro"
  ];

  for (const modelName of modelsToTry) {
    try {
      console.log(`\nTrying model: ${modelName}`);
      const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: modelName });

      const result = await model.generateContent("Hello, please respond with 'API connection successful'");
      const response = await result.response;
      const text = response.text();

      console.log(`✅ SUCCESS with ${modelName}! Response:`, text);
      return modelName; // Return the working model name
    } catch (error) {
      console.log(`❌ Failed with ${modelName}: ${error.message}`);
    }
  }

  console.log("\n❌ None of the models worked. This might be an API key issue or regional restriction.");
  return null;
}

testCorrectModel();