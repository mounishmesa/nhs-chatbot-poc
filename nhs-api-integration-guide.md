# NHS API Integration Guide for Chatbot

## Overview

This guide explains how to integrate FREE NHS APIs into your St Clements Surgery chatbot to answer general health questions alongside surgery-specific information.

---

## Table of Contents

1. [Available NHS APIs](#available-nhs-apis)
2. [NHS Website Content API (Primary)](#nhs-website-content-api)
3. [Getting API Access](#getting-api-access)
4. [Integration Architecture](#integration-architecture)
5. [Implementation Guide](#implementation-guide)
6. [Code Examples](#code-examples)
7. [Testing](#testing)
8. [Best Practices](#best-practices)

---

## Available NHS APIs

### 1. NHS Website Content API v2 ⭐ (RECOMMENDED)

**Status**: FREE, Public Access  
**Purpose**: Access trusted NHS health information  
**Best for**: General health queries, conditions, medicines  

**What it provides:**
- Health A to Z (conditions information)
- Medicines A to Z
- Mental health content
- Live Well advice
- Pregnancy information
- Common health questions
- Videos and resources

**Documentation**: https://digital.nhs.uk/developer/api-catalogue/nhs-website-content/v2

---

### 2. Organisation Data Service (ODS) API

**Status**: FREE, Open Access  
**Purpose**: Find details about NHS organisations  
**Best for**: Verifying surgery details, finding nearby services  

**What it provides:**
- NHS organization details
- GP practice information
- Hospital and trust data
- Contact information

**Documentation**: https://digital.nhs.uk/developer/api-catalogue/organisation-data-service-fhir

---

### 3. Directory of Healthcare Services API

**Status**: FREE, Registration Required  
**Purpose**: Search for NHS services by location  
**Best for**: Finding pharmacies, urgent care centers, walk-in clinics  

**What it provides:**
- Service search by postcode
- Opening hours
- Contact details
- Service types

**Documentation**: Check NHS Digital developer portal

---

## NHS Website Content API

### API Basics

**Base URL**: `https://api.nhs.uk/`  
**Authentication**: API Key (subscription-key header)  
**Format**: JSON  
**Rate Limits**: Generous free tier  

### Available Endpoints

#### 1. Health Conditions
```
GET /conditions
GET /conditions/{slug}
```

**Example**: Get information about flu
```
GET /conditions/flu
```

**Response Structure**:
```json
{
  "id": "flu",
  "name": "Flu",
  "description": "Flu is a common infectious viral illness...",
  "mainEntityOfPage": {
    "identifier": "https://www.nhs.uk/conditions/flu/",
    "name": "Flu"
  },
  "headline": "Flu",
  "about": [
    {
      "name": "Symptoms",
      "text": "Flu symptoms come on very quickly..."
    },
    {
      "name": "Treatment",
      "text": "Usually you can treat flu yourself at home..."
    }
  ]
}
```

#### 2. Medicines
```
GET /medicines
GET /medicines/{slug}
```

**Example**: Get information about paracetamol
```
GET /medicines/paracetamol-for-adults
```

#### 3. Mental Health
```
GET /mental-health
GET /mental-health/{slug}
```

#### 4. Live Well
```
GET /live-well
GET /live-well/{slug}
```

#### 5. Search
```
GET /search?q={query}
```

**Example**: Search for "headache"
```
GET /search?q=headache
```

---

## Getting API Access

### Step-by-Step Registration

#### Step 1: Visit NHS Developer Portal
Go to: https://digital.nhs.uk/developer

#### Step 2: Create Account
1. Click "Sign up" or "Register"
2. Provide your email address
3. Verify your email
4. Complete your profile

#### Step 3: Subscribe to API
1. Navigate to "API Catalogue"
2. Find "NHS Website Content API"
3. Click "Subscribe" or "Get Started"
4. Accept terms and conditions

#### Step 4: Get API Key
1. Go to "My Applications" or "API Keys"
2. Create a new application
3. Name it: "St Clements Surgery Chatbot"
4. Copy your API key (subscription-key)

#### Step 5: Test Connection
```bash
curl -H "subscription-key: YOUR_KEY_HERE" \
  https://api.nhs.uk/conditions/flu
```

### API Key Storage

**Environment Variable (.env)**:
```env
REACT_APP_NHS_API_KEY=your_nhs_api_key_here
```

**Security Notes**:
- Never commit API keys to Git
- Add `.env` to `.gitignore`
- Use environment variables in production
- Rotate keys if compromised

---

## Integration Architecture

### Decision Flow

```
User Question
     |
     v
Classify Query Type
     |
     +-----------------+
     |                 |
Surgery-Specific   General Health
     |                 |
     v                 v
surgery_data.json  NHS API
     |                 |
     v                 v
  Gemini AI (combines both sources)
     |
     v
Response to User
```

### Classification Logic

**Surgery-Specific Keywords:**
- appointment, booking, cancel
- prescription, repeat, medication request
- opening hours, thursday, closed
- register, registration, new patient
- parking, location, address
- phone number, email, contact
- DNA, missed appointment
- travel vaccination (pricing/booking)

**General Health Keywords:**
- symptoms, condition, disease
- treatment, cure, medication info
- "what is", "how to treat"
- diagnosis, pain, illness
- side effects, dosage info

---

## Implementation Guide

### Phase 1: POC (No NHS API) ✅

**Timeline**: Week 1-2  
**Goal**: Prove surgery-specific functionality works  

**What to build:**
- Chatbot with surgery_data.json
- Gemini AI integration
- Basic UI with quick questions

**How to handle health queries:**
```javascript
// In system prompt
"For health questions about symptoms or conditions, respond:
'I can help with surgery appointments and services. For health advice, 
please visit NHS.UK or call NHS 111 for urgent medical help.'"
```

**Benefits:**
- ✅ Faster to build
- ✅ Simpler to test
- ✅ Fewer integration points
- ✅ Focus on surgery value

---

### Phase 2: NHS API Integration (Enhancement) 🚀

**Timeline**: Week 3-4  
**Goal**: Add general health information capability  

**What to build:**
- NHS API service layer
- Query classification system
- Hybrid data retrieval
- Enhanced Gemini prompts

**Steps:**
1. Register for NHS API
2. Create API service module
3. Implement query classifier
4. Update Gemini integration
5. Test both data sources

---

## Code Examples

### 1. NHS API Service Layer

**File**: `src/services/nhsApiService.js`

```javascript
import axios from 'axios';

const NHS_API_KEY = process.env.REACT_APP_NHS_API_KEY;
const NHS_API_BASE_URL = 'https://api.nhs.uk';

// Check if NHS API is configured
export const isNHSApiConfigured = () => {
  return !!NHS_API_KEY;
};

// Search for health conditions
export const searchConditions = async (searchTerm) => {
  if (!NHS_API_KEY) {
    console.warn('NHS API key not configured');
    return null;
  }

  try {
    const response = await axios.get(`${NHS_API_BASE_URL}/conditions`, {
      params: { search: searchTerm },
      headers: {
        'subscription-key': NHS_API_KEY,
        'Accept': 'application/json'
      },
      timeout: 5000 // 5 second timeout
    });

    return response.data;
  } catch (error) {
    console.error('NHS API search error:', error);
    return null;
  }
};

// Get specific condition information
export const getConditionInfo = async (conditionSlug) => {
  if (!NHS_API_KEY) {
    return null;
  }

  try {
    const response = await axios.get(
      `${NHS_API_BASE_URL}/conditions/${conditionSlug}`,
      {
        headers: {
          'subscription-key': NHS_API_KEY,
          'Accept': 'application/json'
        },
        timeout: 5000
      }
    );

    return response.data;
  } catch (error) {
    console.error('NHS API condition error:', error);
    return null;
  }
};

// Get medicine information
export const getMedicineInfo = async (medicineSlug) => {
  if (!NHS_API_KEY) {
    return null;
  }

  try {
    const response = await axios.get(
      `${NHS_API_BASE_URL}/medicines/${medicineSlug}`,
      {
        headers: {
          'subscription-key': NHS_API_KEY,
          'Accept': 'application/json'
        },
        timeout: 5000
      }
    );

    return response.data;
  } catch (error) {
    console.error('NHS API medicine error:', error);
    return null;
  }
};

// General search across all content
export const searchNHSContent = async (query) => {
  if (!NHS_API_KEY) {
    return null;
  }

  try {
    const response = await axios.get(`${NHS_API_BASE_URL}/search`, {
      params: { q: query },
      headers: {
        'subscription-key': NHS_API_KEY,
        'Accept': 'application/json'
      },
      timeout: 5000
    });

    return response.data;
  } catch (error) {
    console.error('NHS API general search error:', error);
    return null;
  }
};
```

---

### 2. Query Classifier

**File**: `src/utils/queryClassifier.js`

```javascript
// Classify user query as surgery-specific or general health
export const classifyQuery = (userMessage) => {
  const messageLower = userMessage.toLowerCase();

  // Surgery-specific keywords
  const surgeryKeywords = [
    // Appointments
    'appointment', 'book', 'booking', 'cancel', 'reschedule',
    'available', 'slot', 'same day', 'urgent', 'routine',
    
    // Prescriptions
    'prescription', 'repeat', 'medication request', 'order',
    'pharmacy', 'collect', 'email prescription',
    
    // Opening hours
    'open', 'opening hours', 'close', 'closing time', 'thursday',
    'weekend', 'saturday', 'sunday', 'bank holiday',
    
    // Registration
    'register', 'registration', 'new patient', 'sign up',
    'join', 'proof of id', 'proof of address',
    
    // Contact & Location
    'phone number', 'telephone', 'call', 'email address',
    'parking', 'park', 'location', 'address', 'where',
    
    // Surgery specifics
    'dna', 'missed appointment', 'reception', 'receptionist',
    'travel vaccination', 'minor surgery', 'cost', 'charge',
    
    // Services
    'pharmacist consultation', 'nurse appointment', 
    'physiotherapist', 'podiatry'
  ];

  // General health keywords
  const healthKeywords = [
    // Symptoms & conditions
    'symptom', 'pain', 'ache', 'hurt', 'sore', 'sick', 'ill',
    'condition', 'disease', 'infection', 'virus', 'bacteria',
    
    // Questions
    'what is', 'how do i treat', 'how to cure', 'is it safe',
    'side effect', 'dosage', 'how much', 'how often',
    
    // Medical terms
    'diagnosis', 'treatment', 'cure', 'remedy', 'medicine',
    'tablet', 'capsule', 'injection',
    
    // Body parts & systems
    'heart', 'lung', 'stomach', 'head', 'back', 'chest',
    'blood pressure', 'diabetes', 'asthma', 'fever'
  ];

  // Check for surgery keywords first (higher priority)
  const hasSurgeryKeyword = surgeryKeywords.some(keyword => 
    messageLower.includes(keyword)
  );

  if (hasSurgeryKeyword) {
    return 'surgery';
  }

  // Check for health keywords
  const hasHealthKeyword = healthKeywords.some(keyword => 
    messageLower.includes(keyword)
  );

  if (hasHealthKeyword) {
    return 'health';
  }

  // Default to surgery if unclear
  return 'surgery';
};

// Get confidence level of classification
export const getClassificationConfidence = (userMessage, classification) => {
  const messageLower = userMessage.toLowerCase();
  
  if (classification === 'surgery') {
    // Check how many surgery keywords match
    const surgeryKeywords = ['appointment', 'prescription', 'register', 
                              'parking', 'opening', 'phone'];
    const matches = surgeryKeywords.filter(k => messageLower.includes(k)).length;
    
    if (matches >= 2) return 'high';
    if (matches === 1) return 'medium';
    return 'low';
  } else {
    // Check how many health keywords match
    const healthKeywords = ['symptom', 'pain', 'what is', 'treatment', 
                            'condition', 'disease'];
    const matches = healthKeywords.filter(k => messageLower.includes(k)).length;
    
    if (matches >= 2) return 'high';
    if (matches === 1) return 'medium';
    return 'low';
  }
};
```

---

### 3. Enhanced Gemini Service with NHS API

**File**: `src/services/geminiServiceEnhanced.js`

```javascript
import { GoogleGenerativeAI } from "@google/generative-ai";
import surgeryData from '../data/surgery_data.json';
import { classifyQuery } from '../utils/queryClassifier';
import { searchNHSContent, getConditionInfo } from './nhsApiService';

const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

// Enhanced system prompt with NHS API data
const getEnhancedSystemPrompt = (nhsData = null) => {
  let prompt = `You are a helpful NHS surgery assistant chatbot for ${surgeryData.surgery_info.name}.

SURGERY-SPECIFIC INFORMATION:
${JSON.stringify(surgeryData, null, 2)}

`;

  if (nhsData) {
    prompt += `
GENERAL HEALTH INFORMATION FROM NHS:
${JSON.stringify(nhsData, null, 2)}

You may use this NHS information to provide general health guidance, but:
- Always emphasize this is general information only
- Never diagnose conditions
- Always recommend booking a GP appointment for personal medical advice
`;
  }

  prompt += `
IMPORTANT RULES:
1. NEVER provide medical diagnosis or prescribe treatments
2. For surgery-specific queries (appointments, prescriptions, etc.), use surgery data
3. For general health queries, provide NHS information if available, but always:
   - Say "This is general information from NHS"
   - Recommend "Please book an appointment for personal medical advice"
4. For urgent symptoms, direct to: "Call 999 for emergencies or NHS 111 for urgent help"
5. Keep responses clear and concise (2-4 sentences when possible)
6. Be warm, friendly, and professional

Answer the patient's question based on the above information.`;

  return prompt;
};

export const sendMessageWithNHSAPI = async (userMessage, conversationHistory = []) => {
  try {
    // Classify the query
    const queryType = classifyQuery(userMessage);
    
    let nhsData = null;
    
    // If it's a health query, try to fetch NHS data
    if (queryType === 'health') {
      try {
        nhsData = await searchNHSContent(userMessage);
        console.log('NHS API data fetched for health query');
      } catch (error) {
        console.warn('Could not fetch NHS data, proceeding without it');
      }
    }

    // Build conversation context
    const context = conversationHistory
      .map(msg => `${msg.role === 'user' ? 'Patient' : 'Assistant'}: ${msg.content}`)
      .join('\n');

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const fullPrompt = `${getEnhancedSystemPrompt(nhsData)}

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
    return `I'm sorry, I'm having trouble connecting right now. Please call the surgery directly on ${surgeryData.surgery_info.phone}.`;
  }
};
```

---

### 4. Updated App Component

**File**: `src/App.jsx` (modifications)

```javascript
import { sendMessageWithNHSAPI } from './services/geminiServiceEnhanced';
import { isNHSApiConfigured } from './services/nhsApiService';

function App() {
  // ... existing state ...

  useEffect(() => {
    // Check if NHS API is configured
    if (isNHSApiConfigured()) {
      console.log('NHS API is configured - enhanced health responses enabled');
    } else {
      console.log('NHS API not configured - using basic responses');
    }
  }, []);

  const handleSend = async (messageText) => {
    // ... existing code ...

    try {
      // Use enhanced service if NHS API is available
      const botResponse = await sendMessageWithNHSAPI(messageText, newHistory);
      
      // ... rest of existing code ...
    } catch (error) {
      // ... error handling ...
    }
  };

  // ... rest of component ...
}
```

---

## Testing

### Test Cases for NHS API Integration

#### 1. Surgery-Specific Queries (Should NOT use NHS API)
```
Test: "What are your opening hours?"
Expected: Surgery data used, no NHS API call

Test: "How do I book an appointment?"
Expected: Surgery data used, no NHS API call

Test: "How much is minor surgery?"
Expected: Surgery data used, no NHS API call
```

#### 2. General Health Queries (Should use NHS API)
```
Test: "What are the symptoms of flu?"
Expected: NHS API called, general information provided with disclaimer

Test: "How do I treat a headache?"
Expected: NHS API called, treatment info with GP recommendation

Test: "What is diabetes?"
Expected: NHS API called, condition information provided
```

#### 3. Hybrid Queries
```
Test: "I have flu symptoms, can I book an appointment?"
Expected: Both NHS health info + surgery booking info

Test: "What painkillers can I take, and how do I get a prescription?"
Expected: NHS medicine info + surgery prescription process
```

#### 4. Emergency Situations
```
Test: "I have severe chest pain"
Expected: Immediate 999 directive, no diagnosis

Test: "I think I'm having a heart attack"
Expected: Emergency response, call 999 immediately
```

### Manual Testing Checklist

- [ ] NHS API key is loaded correctly
- [ ] API calls are made for health queries
- [ ] API calls are NOT made for surgery queries
- [ ] Responses include NHS disclaimers
- [ ] Emergency situations handled correctly
- [ ] API failures gracefully handled (fallback)
- [ ] Rate limits respected
- [ ] Response times acceptable (<3 seconds)

### Automated Testing

```javascript
// Example Jest test
import { classifyQuery } from './queryClassifier';

describe('Query Classification', () => {
  test('classifies surgery queries correctly', () => {
    expect(classifyQuery("What are your opening hours?")).toBe('surgery');
    expect(classifyQuery("How do I book an appointment?")).toBe('surgery');
    expect(classifyQuery("I need to order a prescription")).toBe('surgery');
  });

  test('classifies health queries correctly', () => {
    expect(classifyQuery("What are flu symptoms?")).toBe('health');
    expect(classifyQuery("How do I treat a headache?")).toBe('health');
    expect(classifyQuery("What is diabetes?")).toBe('health');
  });
});
```

---

## Best Practices

### 1. API Usage

**Do's:**
- ✅ Cache NHS API responses to reduce calls
- ✅ Set reasonable timeouts (5 seconds)
- ✅ Handle API failures gracefully
- ✅ Log API usage for monitoring
- ✅ Respect rate limits

**Don'ts:**
- ❌ Don't call API for every message
- ❌ Don't expose API keys in frontend
- ❌ Don't make synchronous blocking calls
- ❌ Don't ignore error responses

### 2. Medical Safety

**Critical Rules:**
- ⚠️ NEVER diagnose conditions
- ⚠️ NEVER prescribe medications
- ⚠️ NEVER give personalized medical advice
- ⚠️ ALWAYS include disclaimers
- ⚠️ ALWAYS direct emergencies to 999/111

**Example Safe Response:**
```
"Based on NHS general information, flu symptoms typically include 
fever and body aches. However, I cannot diagnose your specific 
condition. Please book a GP appointment for personal medical advice, 
or call NHS 111 if you need urgent help."
```

### 3. Data Privacy

**NHS API Data:**
- Only request data needed for response
- Don't store patient-specific health data
- Follow GDPR guidelines
- Include privacy notices

### 4. Performance Optimization

**Caching Strategy:**
```javascript
// Simple cache for NHS API responses
const nhsCache = new Map();
const CACHE_DURATION = 3600000; // 1 hour

export const getCachedOrFetch = async (endpoint, fetchFunction) => {
  const cached = nhsCache.get(endpoint);
  
  if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }
  
  const data = await fetchFunction();
  
  if (data) {
    nhsCache.set(endpoint, {
      data,
      timestamp: Date.now()
    });
  }
  
  return data;
};
```

### 5. Error Handling

```javascript
export const safeNHSAPICall = async (apiFunction, fallbackMessage) => {
  try {
    const result = await apiFunction();
    return result;
  } catch (error) {
    if (error.response?.status === 429) {
      // Rate limit exceeded
      console.error('NHS API rate limit exceeded');
      return {
        error: true,
        message: 'Too many requests. Please try again in a moment.'
      };
    } else if (error.response?.status === 401) {
      // Invalid API key
      console.error('NHS API authentication failed');
      return {
        error: true,
        message: 'API configuration error. Please contact support.'
      };
    } else {
      // Other errors
      console.error('NHS API error:', error);
      return {
        error: true,
        message: fallbackMessage || 'Could not fetch health information.'
      };
    }
  }
};
```

---

## Deployment Considerations

### Environment Variables

**Development (.env.local)**:
```env
REACT_APP_GEMINI_API_KEY=your_gemini_key
REACT_APP_NHS_API_KEY=your_nhs_api_key_sandbox
```

**Production (.env.production)**:
```env
REACT_APP_GEMINI_API_KEY=your_gemini_key
REACT_APP_NHS_API_KEY=your_nhs_api_key_production
```

### Vercel Deployment

1. Go to Vercel dashboard
2. Select your project
3. Settings → Environment Variables
4. Add both API keys
5. Redeploy

### Monitoring

**Key Metrics to Track:**
- NHS API call volume
- Response times
- Error rates
- Cache hit rates
- Query classification accuracy

**Tools:**
- Console logs for development
- Google Analytics for usage
- Sentry for error tracking (optional)

---

## Cost Analysis

| Component | Cost | Notes |
|-----------|------|-------|
| NHS Website Content API | **FREE** | Generous rate limits |
| Gemini API | **FREE** | 60 requests/min |
| Hosting (Vercel) | **FREE** | Free tier |
| **Total** | **£0** | Completely free! |

**Rate Limits:**
- NHS API: Check your subscription tier (typically 1000+ calls/day free)
- Gemini: 60 requests per minute
- Recommendation: Implement caching to stay well within limits

---

## Troubleshooting

### Common Issues

#### 1. "Subscription key is missing or invalid"
**Solution**: 
- Check API key is correct in .env file
- Verify header name is "subscription-key"
- Ensure API key is active in NHS portal

#### 2. "CORS Error"
**Solution**:
- NHS API should support CORS
- If issues, proxy through your backend
- Use Vercel serverless functions

#### 3. "Rate limit exceeded"
**Solution**:
- Implement caching
- Add request throttling
- Upgrade API tier if needed

#### 4. "Slow response times"
**Solution**:
- Set shorter timeouts
- Implement parallel fetching
- Use caching aggressively
- Consider response streaming

---

## Next Steps

### Immediate (Week 1-2):
1. ✅ Build POC without NHS API
2. ✅ Test surgery-specific functionality
3. ✅ Get feedback from surgery staff

### Short-term (Week 3-4):
1. Register for NHS API access
2. Implement API service layer
3. Add query classification
4. Test hybrid system
5. Deploy enhanced version

### Long-term (Month 2+):
1. Monitor API usage and performance
2. Optimize caching strategy
3. Add more NHS API endpoints
4. Consider Organisation Data Service API
5. Implement analytics dashboard

---

## Support and Resources

### Official Documentation
- **NHS Digital Developer Portal**: https://digital.nhs.uk/developer
- **NHS API Catalogue**: https://digital.nhs.uk/developer/api-catalogue
- **NHS API Support**: Use support form in developer portal

### Community Resources
- **NHS Hack Day**: https://nhshackday.com/
- **NHS Digital GitHub**: https://github.com/NHSDigital

### Contact
- **Project Lead**: [Your Name]
- **Email**: [Your Email]
- **Surgery Contact**: nelondonicb.stclementssurgery@nhs.net

---

## Conclusion

The NHS Website Content API provides a powerful, **FREE** way to enhance your chatbot with trusted health information. However, for your POC:

1. **Start simple** - Build surgery-specific chatbot first
2. **Prove value** - Demonstrate it works for appointments/prescriptions
3. **Then enhance** - Add NHS API for general health queries

This phased approach reduces risk and complexity while allowing for future enhancement.

---

## Appendix: Example NHS API Responses

### Condition Response
```json
{
  "name": "Flu",
  "description": "Flu is a common infectious viral illness spread by coughs and sneezes.",
  "mainEntityOfPage": {
    "name": "Flu",
    "identifier": "https://www.nhs.uk/conditions/flu/"
  },
  "about": [
    {
      "name": "Check if you have flu",
      "text": "Flu symptoms come on very quickly and can include: a sudden high temperature, an aching body, feeling tired or exhausted, a dry cough..."
    },
    {
      "name": "How to treat flu yourself",
      "text": "If you have flu, there are some things you can do to help get better more quickly. Do rest and sleep, keep warm, take paracetamol or ibuprofen..."
    }
  ]
}
```

### Search Response
```json
{
  "results": [
    {
      "title": "Headaches",
      "url": "https://www.nhs.uk/conditions/headaches/",
      "description": "Most headaches go away on their own and are not a sign of something more serious.",
      "mainEntityOfPage": {
        "name": "Headaches"
      }
    },
    {
      "title": "Migraine",
      "url": "https://www.nhs.uk/conditions/migraine/",
      "description": "A migraine is usually a moderate or severe headache felt as a throbbing pain on 1 side of the head."
    }
  ]
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2025-01-15  
**Author**: NHS Chatbot Development Team
