import React, { useState, useEffect, useRef } from 'react';
import { MainContainer, ChatContainer, MessageList, Message, MessageInput, TypingIndicator } from '@chatscope/chat-ui-kit-react';
import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import { sendMessage, validateApiKey } from './services/geminiService';
import surgeryData from './data/surgery_data.json';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      message: `Hello! I'm the ${surgeryData.surgery_info.name} virtual assistant. I can help you with information about appointments, prescriptions, opening hours, and more. How can I help you today?`,
      sender: 'bot',
      direction: 'incoming'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const messageListRef = useRef(null);

  // Quick question buttons
  const quickQuestions = [
    "What are your opening hours?",
    "What time should I call for same-day appointments?",
    "How do I order repeat prescriptions?",
    "What documents do I need to register?",
    "Where can I park?",
    "What happens if I miss an appointment?"
  ];

  useEffect(() => {
    // Validate API key on mount
    if (!validateApiKey()) {
      setMessages(prev => [...prev, {
        message: "⚠️ Warning: Gemini API key not found. Please add REACT_APP_GEMINI_API_KEY to your .env file.",
        sender: 'system',
        direction: 'incoming'
      }]);
    }
  }, []);

  const handleSend = async (messageText) => {
    // Add user message to chat
    const userMessage = {
      message: messageText,
      sender: 'user',
      direction: 'outgoing'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Update conversation history
    const newHistory = [
      ...conversationHistory,
      { role: 'user', content: messageText }
    ];
    setConversationHistory(newHistory);

    try {
      // Get bot response from Gemini
      const botResponse = await sendMessage(messageText, newHistory);

      // Add bot message to chat
      const botMessage = {
        message: botResponse,
        sender: 'bot',
        direction: 'incoming'
      };

      setMessages(prev => [...prev, botMessage]);

      // Update conversation history with bot response
      setConversationHistory([
        ...newHistory,
        { role: 'assistant', content: botResponse }
      ]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        message: `Sorry, I'm having trouble right now. Please call the surgery on ${surgeryData.surgery_info.phone}.`,
        sender: 'bot',
        direction: 'incoming'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (question) => {
    handleSend(question);
  };

  return (
    <div className="App">
      <div className="chat-header">
        <h1>{surgeryData.surgery_info.name}</h1>
        <p>Virtual Assistant</p>
        <div className="surgery-info">
          <span>📞 {surgeryData.surgery_info.phone}</span>
          <span>🕐 Mon-Fri: 9:00 AM - 6:30 PM | Thu Clinic: 9:00 AM - 12:30 PM</span>
        </div>
      </div>

      <div className="quick-questions">
        <p>Quick questions:</p>
        <div className="quick-questions-grid">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              className="quick-question-btn"
              onClick={() => handleQuickQuestion(question)}
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <div className="chat-container">
        <MainContainer>
          <ChatContainer>
            <MessageList
              ref={messageListRef}
              typingIndicator={isTyping ? <TypingIndicator content="Assistant is thinking..." /> : null}
            >
              {messages.map((message, i) => (
                <Message
                  key={i}
                  model={{
                    message: message.message,
                    direction: message.direction,
                    position: 'single'
                  }}
                />
              ))}
            </MessageList>
            <MessageInput
              placeholder="Type your question here..."
              onSend={handleSend}
              attachButton={false}
            />
          </ChatContainer>
        </MainContainer>
      </div>

      <div className="disclaimer">
        <p>⚠️ This chatbot provides general information only. For medical advice, please book an appointment.</p>
        <p>🚨 In an emergency, call 999. For urgent medical help, call NHS 111.</p>
      </div>
    </div>
  );
}

export default App;