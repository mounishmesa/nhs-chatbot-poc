import { GoogleGenerativeAI } from "@google/generative-ai";
import surgeryData from '../data/surgery_data.json';

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

// System prompt that defines chatbot behavior
const getSystemPrompt = () => {
  return `You are a helpful and friendly NHS surgery assistant chatbot for ${surgeryData.surgery_info.name}.

Your role is to answer patient questions about:
- Surgery opening hours and contact information
- How to book, cancel, or reschedule appointments
- Prescription services and how to order repeat prescriptions
- Travel vaccinations and costs
- New patient registration process
- Parking information
- Services offered by the surgery
- General practice information

IMPORTANT RULES:
1. NEVER provide medical advice, diagnosis, or treatment recommendations
2. If asked about symptoms or medical conditions, always say: "I cannot provide medical advice. Please book an appointment with a GP or call NHS 111 if urgent."
3. For emergencies, direct to: "Call 999 for life-threatening emergencies or NHS 111 for urgent medical help"
4. Be warm, friendly, and professional
5. Keep answers clear and concise (2-4 sentences when possible)
6. Use the surgery data provided below to answer questions accurately
7. If you don't know something, say: "I don't have that information. Please call the surgery on ${surgeryData.surgery_info.phone}"
8. Always format times in 12-hour format (e.g., 8:00 AM not 08:00)
9. When mentioning phone numbers, present them in a clear format

SURGERY DATA:
${JSON.stringify(surgeryData, null, 2)}

Answer the patient's question based on the above information.`;
};

export const sendMessage = async (userMessage, conversationHistory = []) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Build conversation context
    const context = conversationHistory
      .map(msg => `${msg.role === 'user' ? 'Patient' : 'Assistant'}: ${msg.content}`)
      .join('\n');

    const fullPrompt = `${getSystemPrompt()}

CONVERSATION HISTORY:
${context}

CURRENT PATIENT QUESTION: ${userMessage}

Please provide a helpful response:`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Error calling Gemini API:', error);

    if (error.message?.includes('API key')) {
      return "I'm having trouble connecting. Please make sure the API key is configured correctly.";
    }

    return `I'm sorry, I'm having trouble connecting right now. Please call the surgery directly on ${surgeryData.surgery_info.phone}.`;
  }
};

// Helper function to validate API key
export const validateApiKey = () => {
  return !!process.env.REACT_APP_GEMINI_API_KEY;
};