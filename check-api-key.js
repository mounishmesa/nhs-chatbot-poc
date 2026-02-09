const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function checkApiKeyAndModels() {
  console.log("Checking API key format and available models...");

  const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

  console.log("API Key exists:", !!apiKey);
  console.log("API Key length:", apiKey ? apiKey.length : 0);
  console.log("API Key starts with 'AIza':", apiKey ? apiKey.startsWith('AIza') : false);

  if (!apiKey || !apiKey.startsWith('AIza')) {
    console.log("❌ Invalid API key format. Gemini API keys should start with 'AIza'");
    return;
  }

  try {
    console.log("\nTesting direct HTTP request to verify API key...");

    const genAI = new GoogleGenerativeAI(apiKey);

    // Try the listModels API call to see what's available
    console.log("Attempting to list available models...");

    // Use a simple HTTP request to check the API key
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);

    if (response.ok) {
      const data = await response.json();
      console.log("✅ API Key is valid!");
      console.log("Available models:");

      if (data.models && data.models.length > 0) {
        data.models.forEach(model => {
          console.log(`- ${model.name} (supports: ${model.supportedGenerationMethods?.join(', ')})`);
        });

        // Find a model that supports generateContent
        const textModel = data.models.find(model =>
          model.supportedGenerationMethods?.includes('generateContent')
        );

        if (textModel) {
          console.log(`\n🎯 Recommended model for text generation: ${textModel.name}`);

          // Test the recommended model
          try {
            const model = genAI.getGenerativeModel({ model: textModel.name });
            const result = await model.generateContent("Hello! Please respond with 'Connection successful'");
            const response = await result.response;
            const text = response.text();
            console.log(`✅ SUCCESS! Response: ${text}`);
            console.log(`\n✅ Use this model in your app: ${textModel.name}`);
          } catch (testError) {
            console.log(`❌ Test failed: ${testError.message}`);
          }
        } else {
          console.log("❌ No models support generateContent");
        }
      } else {
        console.log("❌ No models returned");
      }
    } else {
      const errorText = await response.text();
      console.log(`❌ API Key validation failed: ${response.status} ${response.statusText}`);
      console.log("Error:", errorText);
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

checkApiKeyAndModels();