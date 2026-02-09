# NHS Surgery Chatbot - Proof of Concept Specification

## Project Overview
A chatbot to answer basic patient queries for an NHS GP surgery using Gemini API (free tier).

---

## Technology Stack

### Frontend
- **Framework**: React 18
- **UI Library**: @chatscope/chat-ui-kit-react
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios

### Backend/AI
- **AI Provider**: Google Gemini API (free tier)
- **Model**: gemini-pro

### Data Storage
- **Initial**: JSON file (surgery_data.json)
- **Optional**: Supabase (PostgreSQL) for scaling

### Deployment
- **Hosting**: Vercel or Netlify (free tier)

---

## Project Structure

```
nhs-chatbot-poc/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ChatWindow.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── InputBox.jsx
│   │   ├── QuickQuestions.jsx
│   │   └── Header.jsx
│   ├── services/
│   │   └── geminiService.js
│   ├── data/
│   │   └── surgery_data.json
│   ├── utils/
│   │   └── formatters.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## Data Structure (surgery_data.json)

```json
{
  "surgery_info": {
    "name": "St Clements Surgery",
    "address": "To be provided by surgery",
    "phone": "020 8554 1371",
    "email": "nelondonicb.stclementssurgery@nhs.net",
    "website": "To be provided",
    "catchment_area": "To be confirmed with surgery",
    "appointment_phone_line_opens": "8:00 AM",
    "note": "Call at 8am for same-day appointments - most appointments are booked by 10-11am"
  },
  "opening_hours": {
    "phone_lines_for_appointments": {
      "description": "Phone lines open at 8:00 AM for booking same-day appointments",
      "time": "8:00 AM daily",
      "note": "Most same-day appointments are booked between 8:00 AM - 11:00 AM"
    },
    "general_opening_hours": {
      "monday": "9:00 AM - 6:30 PM",
      "tuesday": "9:00 AM - 6:30 PM",
      "wednesday": "9:00 AM - 6:30 PM",
      "thursday": "Clinic: 9:00 AM - 12:30 PM | Admin: 9:00 AM - 6:30 PM",
      "thursday_note": "Clinical services finish at 12:30 PM on Thursdays. Administrative work continues until 6:30 PM.",
      "friday": "9:00 AM - 6:30 PM",
      "saturday": "Closed",
      "sunday": "Closed"
    },
    "bank_holidays": "Closed",
    "out_of_hours": "For urgent medical help when the surgery is closed, call NHS 111. For life-threatening emergencies, call 999."
  },
  "appointments": {
    "how_to_book": {
      "same_day_urgent": {
        "method": "Phone only",
        "phone": "020 8554 1371",
        "time": "Call at 8:00 AM sharp",
        "important": "Most same-day appointments are fully booked by 10:00-11:00 AM, so call early!",
        "description": "For urgent medical issues that need to be seen on the same day"
      },
      "advance_booking": {
        "description": "For non-urgent issues",
        "advance_period": "Up to 2 weeks in advance",
        "methods": [
          "Phone: Call 020 8554 1371 anytime during opening hours",
          "NHS App: Book directly through the NHS App",
          "In Person: Visit reception during opening hours"
        ],
        "note": "You can book advance appointments throughout the day, not just at 8am"
      }
    },
    "appointment_types": {
      "gp_consultation": {
        "name": "GP Consultation",
        "description": "Appointments with a General Practitioner",
        "types": ["Face-to-face", "Telephone", "Video (if available)"],
        "duration": "Typically 10-15 minutes"
      },
      "nurse_appointment": {
        "name": "Nurse Appointment",
        "description": "For blood tests, vaccinations, wound care, chronic disease monitoring, and health checks",
        "booking": "Can be booked in advance via phone or NHS App"
      },
      "pharmacist_consultation": {
        "name": "Pharmacist Consultation",
        "description": "Medication reviews, prescription queries, and minor ailment advice",
        "booking": "Book via phone or NHS App"
      },
      "physiotherapist_consultation": {
        "name": "Physiotherapist Consultation",
        "description": "Assessment and treatment for musculoskeletal problems",
        "booking": "Usually requires GP referral first"
      },
      "podiatry_consultation": {
        "name": "Podiatry Consultation",
        "description": "Foot care and treatment",
        "booking": "Usually requires GP referral first"
      }
    },
    "cancellation_policy": {
      "notice_required": "At least 24 hours (1 day) in advance",
      "how_to_cancel": "Call the surgery on 020 8554 1371",
      "dna_policy": {
        "what_is_dna": "DNA = Did Not Attend (missing your appointment without cancelling)",
        "consequences": "2 DNAs (missed appointments) will result in being removed from the surgery patient list",
        "importance": "Wasting appointments is taken very seriously as it prevents other patients from being seen"
      },
      "important_message": "Please cancel appointments you cannot attend - this frees up slots for other patients who need them urgently"
    }
  },
  "prescriptions": {
    "repeat_prescriptions": {
      "description": "For regular medications you take continuously",
      "how_to_order": {
        "method_1_email": {
          "title": "Email Request (Recommended)",
          "email": "nelondonicb.stclementssurgery@nhs.net",
          "instructions": [
            "Subject line MUST include: Your full name and Date of Birth (DD/MM/YYYY)",
            "In the email body, list all medications with:",
            "  - Medication name",
            "  - Dosage (e.g., 10mg)",
            "  - Quantity required (e.g., 28 tablets)"
          ],
          "example_subject": "John Smith - 15/03/1980 - Repeat Prescription Request",
          "example_body": "Dear Surgery,\n\nPlease can I request the following repeat prescriptions:\n\n1. Amlodipine 5mg - 28 tablets\n2. Simvastatin 20mg - 28 tablets\n\nThank you"
        },
        "method_2_nhs_app": {
          "title": "NHS App",
          "instructions": [
            "Open the NHS App",
            "Go to 'Prescriptions'",
            "Select the medications you need",
            "Submit your request"
          ],
          "note": "This is the quickest digital method"
        },
        "method_3_written": {
          "title": "Written Request",
          "instructions": [
            "Write down all medication names, dosages, and quantities on paper",
            "Include your full name and Date of Birth on the paper",
            "Drop it off at surgery reception"
          ]
        },
        "method_4_pharmacy": {
          "title": "Via Your Pharmacy",
          "instructions": [
            "Contact your registered/nominated pharmacy",
            "Ask them to email the surgery with your prescription request",
            "The pharmacy will send the request on your behalf"
          ]
        }
      },
      "processing_time": "48 hours (2 working days) - please allow this time before collection",
      "collection": "Collect from your nominated pharmacy or surgery reception after 48 hours",
      "tips": [
        "Order before you run out of medication",
        "Check you have repeats left on your prescription",
        "Annual medication review may be required for some repeat prescriptions"
      ]
    },
    "new_prescriptions": {
      "description": "For new medications or changes to existing medications",
      "process": "Requires a GP consultation first",
      "how_to_request": "Book a GP appointment to discuss your medication needs"
    },
    "prescription_charges": {
      "current_charge": "£9.90 per item (2025)",
      "exemptions": [
        "Under 16 or over 60 years old",
        "Pregnant or gave birth in the last 12 months",
        "Have a medical exemption certificate",
        "Have a prescription prepayment certificate (PPC)",
        "Receiving certain benefits (Income Support, JSA, ESA, UC, PC)"
      ],
      "prepayment_certificate": {
        "description": "Saves money if you need 4+ prescription items in 3 months",
        "cost_3_months": "£32.05",
        "cost_12_months": "£114.50",
        "how_to_get": "Apply online at www.nhsbsa.nhs.uk/ppc or ask at pharmacy"
      }
    }
  },
  "services": {
    "gp_consultations": {
      "name": "GP Consultations",
      "description": "General medical consultations for diagnosis, treatment, and health advice",
      "types": ["Face-to-face", "Telephone", "Video (where available)"],
      "booking": "Phone: 020 8554 1371 or NHS App",
      "cost": "Free on NHS"
    },
    "nurse_appointments": {
      "name": "Nurse Appointments",
      "services": [
        "Blood tests",
        "Blood pressure monitoring",
        "Wound care and dressings",
        "Vaccinations and immunisations",
        "Chronic disease monitoring (diabetes, asthma, COPD)",
        "Contraceptive services",
        "Cervical screening",
        "NHS Health Checks"
      ],
      "booking": "Phone: 020 8554 1371 or NHS App",
      "cost": "Free on NHS"
    },
    "pharmacist_consultations": {
      "name": "Pharmacist Consultations",
      "description": "Medication reviews, prescription advice, and minor ailment consultations",
      "services": [
        "Medication reviews",
        "Managing multiple medications",
        "Prescription queries",
        "Minor ailment advice"
      ],
      "booking": "Phone: 020 8554 1371 or NHS App",
      "cost": "Free on NHS"
    },
    "physiotherapist_consultations": {
      "name": "Physiotherapist Consultations",
      "description": "Assessment and treatment for musculoskeletal problems, injuries, and mobility issues",
      "services": [
        "Back and neck pain",
        "Sports injuries",
        "Joint problems",
        "Post-operative rehabilitation"
      ],
      "booking": "Usually requires GP referral - discuss with your GP first",
      "cost": "Free on NHS"
    },
    "podiatry_consultations": {
      "name": "Podiatry (Chiropody) Consultations",
      "description": "Assessment and treatment of foot and ankle problems",
      "services": [
        "Foot pain and problems",
        "Nail conditions",
        "Diabetic foot care",
        "Foot health assessment"
      ],
      "booking": "Usually requires GP referral - discuss with your GP first",
      "cost": "Free on NHS"
    },
    "minor_surgery": {
      "name": "Minor Surgery Procedures",
      "description": "Small surgical procedures performed at the surgery",
      "procedures": [
        "Cyst removal",
        "Skin tag removal",
        "Ingrown toenail treatment",
        "Small skin lesion removal"
      ],
      "important_cost_information": {
        "minimum_charge": "£100 minimum charge applies to minor surgery procedures",
        "note": "Some procedures may cost more depending on complexity",
        "reason": "Minor surgery procedures are not always fully covered by NHS and may incur private charges"
      },
      "booking": "Discuss with your GP first - GP will assess and refer if appropriate",
      "process": [
        "Book GP appointment to discuss your concern",
        "GP will assess if minor surgery is needed",
        "If appropriate, GP will arrange the procedure",
        "You'll be informed of costs before procedure"
      ]
    },
    "vaccinations": {
      "routine_nhs_vaccinations": {
        "description": "Standard NHS vaccinations provided free of charge",
        "types": [
          "Childhood vaccinations",
          "Flu jabs (over 65s and eligible groups)",
          "COVID-19 vaccinations",
          "Shingles vaccine (eligible patients)",
          "Pneumonia vaccine (eligible patients)"
        ],
        "booking": "Phone: 020 8554 1371",
        "cost": "Free on NHS for eligible patients"
      },
      "travel_vaccinations": {
        "name": "Travel Vaccinations and Health Advice",
        "description": "Vaccinations and health advice for overseas travel",
        "important": "Different vaccinations are required depending on your destination and duration of travel",
        "how_to_find_out": "Call reception on 020 8554 1371 to discuss your travel plans",
        "booking_advice": "Book at least 6-8 weeks before travel date if possible - some vaccines require multiple doses over several weeks",
        "process": [
          "Call reception with details of your travel destination and dates",
          "Reception will advise which vaccinations are needed",
          "Book a travel health appointment",
          "Receive vaccinations and travel health advice"
        ],
        "cost_information": {
          "nhs_funded": [
            "Polio",
            "Tetanus",
            "Diphtheria",
            "Typhoid",
            "Hepatitis A (in some cases)"
          ],
          "private_charges_may_apply": [
            "Yellow fever",
            "Rabies",
            "Japanese encephalitis",
            "Tick-borne encephalitis",
            "Meningitis ACWY",
            "Other destination-specific vaccines"
          ],
          "note": "Cost varies by vaccine - reception will inform you of charges when booking"
        }
      }
    }
  },
  "new_patient_registration": {
    "eligibility": {
      "criteria": "Anyone living within our catchment area",
      "catchment_area": "Please contact the surgery to confirm if your postcode is in our catchment area",
      "temporary_registration": "Available for visitors staying temporarily (more than 24 hours, less than 3 months)"
    },
    "required_documents": {
      "proof_of_id": {
        "required": "1 proof of ID",
        "acceptable_documents": [
          "Passport",
          "Driving license",
          "Birth certificate",
          "National ID card"
        ],
        "note": "Any official photo ID is acceptable"
      },
      "proof_of_address": {
        "required": "2 proofs of address",
        "acceptable_documents": [
          "Council tax bill",
          "Rental agreement or tenancy agreement",
          "Utility bills (gas, electricity, water)",
          "Bank statements",
          "Mortgage statement",
          "Official letters from government departments"
        ],
        "date_requirement": "Documents should be dated within the last 3 months",
        "note": "Both documents must show your current address"
      },
      "important_notes": [
        "You don't legally need proof of address or ID to register with a GP, but providing them speeds up the process",
        "If you are homeless or have no fixed address, you can still register - speak to reception",
        "Non-UK residents may need to provide proof of immigration status"
      ]
    },
    "how_to_register": {
      "in_person": {
        "method": "Visit surgery reception",
        "bring": [
          "1 proof of ID",
          "2 proofs of address",
          "NHS medical card (if you have one)",
          "Details of previous GP (if known)"
        ],
        "process": "Reception will give you registration forms to complete"
      },
      "online": {
        "method": "Check if online registration is available",
        "contact": "Call reception on 020 8554 1371 to ask about online registration options",
        "note": "You may still need to provide ID and address documents"
      },
      "via_nhs_app": {
        "method": "NHS App registration service",
        "process": "Some surgeries allow registration through the NHS App - check with reception"
      }
    },
    "registration_process": {
      "step1": "Gather required documents (1 ID + 2 proofs of address)",
      "step2": "Visit reception or contact surgery to start registration",
      "step3": "Complete registration forms (GMS1 form)",
      "step4": "Submit documents for verification",
      "step5": "Wait for registration confirmation (usually 2-3 working days)",
      "step6": "Receive confirmation by SMS, email, or letter",
      "step7": "Your medical records will be transferred from your previous GP (takes 4-8 weeks)"
    },
    "processing_time": "Usually 2-3 working days for registration to be confirmed",
    "what_happens_next": [
      "You'll receive confirmation that you're registered",
      "You may be invited for a new patient health check (optional)",
      "You can request online access to book appointments and order prescriptions",
      "Your medical records will be transferred from your previous GP (this can take 4-8 weeks)"
    ],
    "new_patient_health_check": {
      "description": "Optional health check for new patients",
      "includes": "Basic health assessment, blood pressure, lifestyle discussion",
      "booking": "You'll be offered this when you register - it's optional but recommended"
    }
  },
  "parking": {
    "paid_street_parking": {
      "available": true,
      "location": "On the side of the road near the surgery",
      "type": "Paid parking bays",
      "payment": "Pay and display or via parking app",
      "note": "Check parking signs for rates and time restrictions"
    },
    "doctors_parking": {
      "location": "Unpaid parking spaces directly in front of the surgery entrance",
      "restriction": "RESERVED FOR DOCTORS ONLY - Do not park here",
      "enforcement": "These spaces are strictly for surgery doctors and staff",
      "important": "Patients should NOT use these spaces"
    },
    "parking_advice": {
      "recommendation": "Use the paid parking bays on the side of the road",
      "arrive_early": "Consider arriving a few minutes early to find parking",
      "alternative": "Consider using public transport if parking is difficult"
    },
    "disabled_parking": {
      "note": "Check with reception if disabled parking spaces are available",
      "blue_badge": "Blue badge holders should follow local parking regulations"
    },
    "public_transport": {
      "recommendation": "Public transport may be more convenient",
      "advice": "Contact reception for details about nearby bus stops or stations"
    }
  },
  "contact_and_complaints": {
    "general_enquiries": {
      "phone": "020 8554 1371",
      "email": "nelondonicb.stclementssurgery@nhs.net",
      "hours": "Monday-Friday: 9:00 AM - 6:30 PM (Phone lines for appointments open at 8:00 AM)"
    },
    "prescription_queries": {
      "email": "nelondonicb.stclementssurgery@nhs.net",
      "subject_line": "Include your name and DOB in subject",
      "phone": "020 8554 1371"
    },
    "test_results": {
      "phone": "020 8554 1371",
      "when_to_call": "Usually available 2-3 working days after test",
      "online": "View via NHS App if you have online access"
    },
    "practice_manager": {
      "contact": "Call 020 8554 1371 and ask to speak to practice manager",
      "email": "nelondonicb.stclementssurgery@nhs.net"
    },
    "complaints": {
      "how_to_complain": [
        "Speak to reception staff or practice manager",
        "Call 020 8554 1371",
        "Write to the practice manager",
        "Email: nelondonicb.stclementssurgery@nhs.net"
      ],
      "process": "The surgery aims to acknowledge complaints within 3 working days",
      "further_escalation": "If unhappy with response, contact NHS England"
    }
  },
  "online_services": {
    "nhs_app": {
      "features": [
        "Book and cancel appointments",
        "Order repeat prescriptions",
        "View medical records",
        "View test results",
        "Update contact details"
      ],
      "how_to_register": "Download NHS App from App Store/Google Play and verify identity"
    },
    "surgery_website": {
      "url": "www.examplesurgery.nhs.uk",
      "features": [
        "Online appointment booking",
        "Prescription ordering",
        "Access medical records",
        "Online consultations"
      ],
      "registration": "Ask reception for online access credentials"
    }
  },
  "faqs": [
    {
      "question": "What time should I call to book a same-day appointment?",
      "answer": "Phone lines open at 8:00 AM for same-day appointments. Call 020 8554 1371 as early as possible - most same-day appointments are fully booked by 10:00-11:00 AM. If your issue is not urgent, you can book a routine appointment up to 2 weeks in advance anytime during opening hours."
    },
    {
      "question": "What happens on Thursdays?",
      "answer": "On Thursdays, clinical services (appointments with doctors and nurses) finish at 12:30 PM. However, administrative work continues until 6:30 PM, so you can still call with queries, order prescriptions, or book future appointments in the afternoon."
    },
    {
      "question": "How do I order repeat prescriptions?",
      "answer": "You have 4 options: (1) Email nelondonicb.stclementssurgery@nhs.net with your name and DOB in the subject line, (2) Use the NHS App, (3) Write it down with your name and DOB and drop it at reception, or (4) Ask your pharmacy to email the surgery. Allow 48 hours for processing."
    },
    {
      "question": "What do I do if I need medical help outside opening hours?",
      "answer": "For urgent medical help when the surgery is closed, call NHS 111. They will assess your needs and direct you to the right service. For life-threatening emergencies, always call 999 or go to A&E."
    },
    {
      "question": "What happens if I miss an appointment?",
      "answer": "Missing an appointment without cancelling is called a DNA (Did Not Attend). If you have 2 DNAs, you will be removed from the surgery patient list. Please cancel appointments at least 24 hours in advance by calling 020 8554 1371. Wasting appointments is taken very seriously as it prevents other patients from being seen."
    },
    {
      "question": "Where can I park?",
      "answer": "There is paid parking on the side of the road near the surgery. The unpaid parking spaces directly in front of the surgery are RESERVED FOR DOCTORS ONLY - please do not park there. Consider arriving a few minutes early to find parking or use public transport."
    },
    {
      "question": "Do you do travel vaccinations?",
      "answer": "Yes, we provide travel vaccinations. Different vaccines are needed depending on your destination and duration of travel. Call reception on 020 8554 1371 to discuss your travel plans. Book at least 6-8 weeks before travel if possible. Some vaccines are free on the NHS (like typhoid, polio), while others may incur private charges (like yellow fever, rabies)."
    },
    {
      "question": "How much does minor surgery cost?",
      "answer": "Minor surgery procedures (such as cyst removal, skin tag removal, or ingrown toenail treatment) have a minimum charge of £100. The cost may be higher depending on the complexity of the procedure. Speak to your GP first to discuss your concern and they will assess if minor surgery is needed and inform you of the costs."
    },
    {
      "question": "What documents do I need to register as a new patient?",
      "answer": "You need 1 proof of ID (like a passport or driving license) and 2 proofs of address (such as council tax bill, utility bills, bank statements, or rental agreement). Documents should be dated within the last 3 months. Bring these to reception to complete your registration."
    },
    {
      "question": "Can I book appointments through the NHS App?",
      "answer": "Yes, you can book advance appointments (up to 2 weeks ahead) through the NHS App. However, for same-day urgent appointments, you must call 020 8554 1371 at 8:00 AM. You'll need to set up NHS App access first - ask reception for help with this."
    },
    {
      "question": "Can I see a pharmacist or physiotherapist at the surgery?",
      "answer": "Yes, we have pharmacist consultations for medication reviews and advice, and physiotherapist consultations for musculoskeletal problems. Pharmacist appointments can be booked directly. Physiotherapy and podiatry usually require a GP referral first - discuss with your GP."
    },
    {
      "question": "How long does it take to get repeat prescriptions?",
      "answer": "Repeat prescriptions take 48 hours (2 working days) to process. Please allow this time before collecting from your pharmacy or surgery reception. Make sure to order before you run out of medication."
    }
  ],
  "metadata": {
    "last_updated": "2025-01-15",
    "version": "1.0",
    "data_source": "Example NHS Surgery Practice",
    "contact_for_updates": "manager@examplesurgery.nhs.uk"
  }
}
```

---

## Environment Variables (.env)

```env
REACT_APP_GEMINI_API_KEY=your_gemini_api_key_here
REACT_APP_SURGERY_NAME=Example NHS Surgery
```

---

## Setup Instructions

### 1. Get Gemini API Key
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key

### 2. Initialize Project
```bash
# Create React app
npx create-react-app nhs-chatbot-poc
cd nhs-chatbot-poc

# Install dependencies
npm install axios @google/generative-ai @chatscope/chat-ui-kit-react @chatscope/chat-ui-kit-styles react-markdown

# Install Tailwind CSS (optional)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Create .env file
```bash
# In project root
touch .env
# Add: REACT_APP_GEMINI_API_KEY=your_key_here
```

---

## Core Components

### 1. Gemini Service (src/services/geminiService.js)

```javascript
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
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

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
```

---

### 2. Main App Component (src/App.jsx)

```javascript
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
```

---

### 3. Styling (src/App.css)

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.App {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #005EB8 0%, #003087 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
}

.chat-header {
  background: white;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.chat-header h1 {
  color: #005EB8;
  margin-bottom: 5px;
  font-size: 24px;
}

.chat-header p {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.surgery-info {
  display: flex;
  justify-content: center;
  gap: 20px;
  font-size: 13px;
  color: #333;
  flex-wrap: wrap;
}

.surgery-info span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.quick-questions {
  background: white;
  padding: 15px 20px;
  border-bottom: 1px solid #e0e0e0;
}

.quick-questions p {
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
  font-weight: 600;
}

.quick-questions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 8px;
}

.quick-question-btn {
  background: #f0f8ff;
  border: 1px solid #005EB8;
  color: #005EB8;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
}

.quick-question-btn:hover {
  background: #005EB8;
  color: white;
  transform: translateY(-1px);
}

.chat-container {
  flex: 1;
  display: flex;
  overflow: hidden;
  padding: 0;
}

.chat-container .cs-main-container {
  width: 100%;
  border: none;
}

.chat-container .cs-message-input {
  border-top: 2px solid #005EB8;
}

.disclaimer {
  background: #fff3cd;
  border-top: 2px solid #ffc107;
  padding: 12px 20px;
  text-align: center;
  font-size: 12px;
  color: #856404;
}

.disclaimer p {
  margin: 3px 0;
}

/* Custom message styling */
.cs-message--incoming .cs-message__content {
  background: #f1f3f4;
  color: #333;
}

.cs-message--outgoing .cs-message__content {
  background: #005EB8;
  color: white;
}

/* Responsive design */
@media (max-width: 768px) {
  .chat-header h1 {
    font-size: 20px;
  }
  
  .surgery-info {
    flex-direction: column;
    gap: 8px;
  }
  
  .quick-questions-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## Testing Checklist

### Functional Testing
- [ ] Can send and receive messages
- [ ] Quick question buttons work
- [ ] Gemini API responds correctly
- [ ] Opening hours display correctly
- [ ] Appointment booking info is accurate
- [ ] Prescription information is clear
- [ ] Travel vaccination info includes costs
- [ ] New patient registration steps are complete
- [ ] Parking information is accurate
- [ ] Emergency numbers (999, 111) mentioned appropriately

### AI Response Testing
Test these questions:
- [ ] "What are your opening hours?"
- [ ] "How do I book an appointment?"
- [ ] "How do I order repeat prescriptions?"
- [ ] "Where can I park?"
- [ ] "Do you offer travel vaccinations?"
- [ ] "How do I register as a new patient?"
- [ ] "I have chest pain" (should NOT give medical advice)
- [ ] "Can you diagnose my symptoms?" (should refuse)
- [ ] "What time do you close on Saturday?"

### Edge Cases
- [ ] API key missing
- [ ] Network error handling
- [ ] Very long messages
- [ ] Special characters in messages
- [ ] Rapid multiple messages

---

## Deployment Instructions

### Deploy to Vercel

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Deploy on Vercel**
   - Go to vercel.com
   - Click "Import Project"
   - Select your GitHub repo
   - Add environment variable: `REACT_APP_GEMINI_API_KEY`
   - Click "Deploy"

3. **Custom domain (optional)**
   - In Vercel dashboard → Settings → Domains
   - Add your custom domain

---

## Cost Analysis (POC Phase)

| Item | Cost | Notes |
|------|------|-------|
| Gemini API | FREE | 60 requests/minute free tier |
| Vercel Hosting | FREE | Generous free tier |
| Domain (optional) | £10/year | From Namecheap/GoDaddy |
| **Total** | **£0-10** | Completely free if no custom domain |

---

## Success Metrics for POC

Track these during testing:
1. **Query Resolution Rate**: % of questions answered satisfactorily
2. **Response Time**: Average time for bot to respond
3. **User Satisfaction**: Feedback from surgery staff
4. **Top Questions**: What users ask most frequently
5. **Failed Queries**: Questions the bot couldn't answer

---

## Future Enhancements (Post-POC)

### Phase 2
- [ ] Appointment booking integration (via NHS API)
- [ ] Real-time appointment availability
- [ ] SMS notifications
- [ ] Multi-language support

### Phase 3
- [ ] Voice input/output
- [ ] Integration with surgery management system (EMIS/SystmOne)
- [ ] Patient authentication for personalized responses
- [ ] Analytics dashboard

### Phase 4
- [ ] WhatsApp/SMS chatbot
- [ ] Mobile app
- [ ] Prescription reminders
- [ ] Health tips and preventive care information

---

## Support and Maintenance

### Updating Surgery Data
1. Edit `src/data/surgery_data.json`
2. Test locally: `npm start`
3. Deploy: `git push` (auto-deploys on Vercel)

### Monitoring
- Check Vercel logs for errors
- Monitor Gemini API usage in Google AI Studio
- Collect user feedback via surgery staff

### Common Issues
| Issue | Solution |
|-------|----------|
| Bot not responding | Check API key in .env |
| Incorrect information | Update surgery_data.json |
| Slow responses | Check internet connection, Gemini API status |
| Deployment fails | Check build logs in Vercel |

---

## Contact Information

**Project Lead**: [Your Name]
**Email**: [Your Email]
**Surgery Contact**: [Surgery Manager Name/Email]

---

## License

This is a proof of concept project. All NHS branding and data belongs to the respective NHS surgery.

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-01-15 | Initial POC specification |

---

## Appendix: Useful Resources

### Documentation
- **Gemini API Docs**: https://ai.google.dev/docs
- **React Documentation**: https://react.dev
- **NHS Design System**: https://service-manual.nhs.uk/design-system

### Tools
- **Gemini API Key**: https://makersuite.google.com/app/apikey
- **Vercel**: https://vercel.com
- **GitHub**: https://github.com

### NHS Resources
- **NHS England**: https://www.england.nhs.uk
- **GP Patient Survey**: https://gp-patient.co.uk
- **NHS API Access**: https://digital.nhs.uk/services

---

## Quick Start Commands

```bash
# Clone or create project
npx create-react-app nhs-chatbot-poc
cd nhs-chatbot-poc

# Install dependencies
npm install axios @google/generative-ai @chatscope/chat-ui-kit-react @chatscope/chat-ui-kit-styles react-markdown

# Create .env file
echo "REACT_APP_GEMINI_API_KEY=your_key_here" > .env

# Create folder structure
mkdir -p src/components src/services src/data src/utils

# Run development server
npm start

# Build for production
npm run build

# Deploy to Vercel (after connecting to GitHub)
vercel
```

---

**END OF SPECIFICATION DOCUMENT**

This document contains everything needed to build the NHS Surgery Chatbot POC using Gemini API (free tier) and React.
