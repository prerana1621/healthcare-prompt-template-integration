import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  BookOpen,
  Info,
  ExternalLink,
  Trash2,
  Upload,
  FileSpreadsheet,
  CheckCircle,
  Plus,
} from "lucide-react";
import toast from "react-hot-toast";
import { getAgent, confirmAgent } from "../../../services/agentService";
import api from "../../../services/apiClient";
import useAgentStore from "../../../store/agentStore";
import { PROMPT_TEMPLATES } from "../../../constants/promptTemplates";

const LANGUAGE_OPTIONS = [
  { label: "English (India)", value: "en-IN" },
  { label: "Hinglish (India)", value: "hi-Latn" },
  { label: "Hindi (India)", value: "hi-IN" },
  { label: "Marathi (India)", value: "mr-IN" },
  { label: "Tamil (India)", value: "ta-IN" },
  { label: "Malayalam (India)", value: "ml-IN" },
  { label: "Telugu (India)", value: "te-IN" },
  { label: "Kannada (India)", value: "kn-IN" },
  { label: "Punjabi (India)", value: "pa-IN" },
  { label: "Bengali (India)", value: "bn-IN" },
  { label: "Odia (India)", value: "or-IN" },
  { label: "Gujarati (India)", value: "gu-IN" },
];

// Gemini Multimodal Live Official 30 Native Voices Catalog
const GEMINI_LIVE_VOICES = [
  // Female Voices (13)
  {
    value: "Aoede",
    label: "Aoede (Female - Warm & Expressive)",
    name: "Aoede",
    gender: "female",
    voiceType: "Warm & Expressive",
    language: "hi-IN",
  },
  {
    value: "Kore",
    label: "Kore (Female - Calm & Focused)",
    name: "Kore",
    gender: "female",
    voiceType: "Calm & Focused",
    language: "hi-IN",
  },
  {
    value: "Ursa",
    label: "Ursa (Female - Friendly & Bright)",
    name: "Ursa",
    gender: "female",
    voiceType: "Friendly & Bright",
    language: "hi-IN",
  },
  {
    value: "Leda",
    label: "Leda (Female - Youthful & Fresh)",
    name: "Leda",
    gender: "female",
    voiceType: "Youthful & Fresh",
    language: "hi-IN",
  },
  {
    value: "Zephyr",
    label: "Zephyr (Female - Breathy & Expressive)",
    name: "Zephyr",
    gender: "female",
    voiceType: "Breathy & Expressive",
    language: "hi-IN",
  },
  {
    value: "Autonoe",
    label: "Autonoe (Female - Bright & Clear)",
    name: "Autonoe",
    gender: "female",
    voiceType: "Bright & Clear",
    language: "hi-IN",
  },
  {
    value: "Callirhoe",
    label: "Callirhoe (Female - Smooth & Versatile)",
    name: "Callirhoe",
    gender: "female",
    voiceType: "Smooth & Versatile",
    language: "hi-IN",
  },
  {
    value: "Despina",
    label: "Despina (Female - Natural & Conversational)",
    name: "Despina",
    gender: "female",
    voiceType: "Natural & Conversational",
    language: "hi-IN",
  },
  {
    value: "Erinome",
    label: "Erinome (Female - Clear & Articulate)",
    name: "Erinome",
    gender: "female",
    voiceType: "Clear & Articulate",
    language: "hi-IN",
  },
  {
    value: "Galatia",
    label: "Galatia (Female - Warm & Inviting)",
    name: "Galatia",
    gender: "female",
    voiceType: "Warm & Inviting",
    language: "hi-IN",
  },
  {
    value: "Orus",
    label: "Orus (Female - Confident & Assertive)",
    name: "Orus",
    gender: "female",
    voiceType: "Confident & Assertive",
    language: "hi-IN",
  },
  {
    value: "Sulafat",
    label: "Sulafat (Female - Energetic & Upbeat)",
    name: "Sulafat",
    gender: "female",
    voiceType: "Energetic & Upbeat",
    language: "hi-IN",
  },
  {
    value: "Vela",
    label: "Vela (Female - Soft & Empathetic)",
    name: "Vela",
    gender: "female",
    voiceType: "Soft & Empathetic",
    language: "hi-IN",
  },

  // Male Voices (17)
  {
    value: "Puck",
    label: "Puck (Male - Warm & Energetic)",
    name: "Puck",
    gender: "male",
    voiceType: "Warm & Energetic",
    language: "hi-IN",
  },
  {
    value: "Charon",
    label: "Charon (Male - Deep & Authoritative)",
    name: "Charon",
    gender: "male",
    voiceType: "Deep & Authoritative",
    language: "hi-IN",
  },
  {
    value: "Fenrir",
    label: "Fenrir (Male - Strong & Confident)",
    name: "Fenrir",
    gender: "male",
    voiceType: "Strong & Confident",
    language: "hi-IN",
  },
  {
    value: "Orpheus",
    label: "Orpheus (Male - Clear & Articulate)",
    name: "Orpheus",
    gender: "male",
    voiceType: "Clear & Articulate",
    language: "hi-IN",
  },
  {
    value: "Achird",
    label: "Achird (Male - Friendly & Clear)",
    name: "Achird",
    gender: "male",
    voiceType: "Friendly & Clear",
    language: "hi-IN",
  },
  {
    value: "Algenib",
    label: "Algenib (Male - Crisp & Professional)",
    name: "Algenib",
    gender: "male",
    voiceType: "Crisp & Professional",
    language: "hi-IN",
  },
  {
    value: "Algieba",
    label: "Algieba (Male - Smooth & Balanced)",
    name: "Algieba",
    gender: "male",
    voiceType: "Smooth & Balanced",
    language: "hi-IN",
  },
  {
    value: "Alnilam",
    label: "Alnilam (Male - Warm & Conversational)",
    name: "Alnilam",
    gender: "male",
    voiceType: "Warm & Conversational",
    language: "hi-IN",
  },
  {
    value: "Rasalgethi",
    label: "Rasalgethi (Male - Clear & Articulate)",
    name: "Rasalgethi",
    gender: "male",
    voiceType: "Clear & Articulate",
    language: "hi-IN",
  },
  {
    value: "Sadachbia",
    label: "Sadachbia (Male - Dynamic & Expressive)",
    name: "Sadachbia",
    gender: "male",
    voiceType: "Dynamic & Expressive",
    language: "hi-IN",
  },
  {
    value: "Sadaltager",
    label: "Sadaltager (Male - Confident & Forward)",
    name: "Sadaltager",
    gender: "male",
    voiceType: "Confident & Forward",
    language: "hi-IN",
  },
  {
    value: "Schedar",
    label: "Schedar (Male - Deep & Resonant)",
    name: "Schedar",
    gender: "male",
    voiceType: "Deep & Resonant",
    language: "hi-IN",
  },
  {
    value: "Umbriel",
    label: "Umbriel (Male - Measured & Calm)",
    name: "Umbriel",
    gender: "male",
    voiceType: "Measured & Calm",
    language: "hi-IN",
  },
  {
    value: "Zubenelgenubi",
    label: "Zubenelgenubi (Male - Authoritative & Formal)",
    name: "Zubenelgenubi",
    gender: "male",
    voiceType: "Authoritative & Formal",
    language: "hi-IN",
  },
  {
    value: "Rigel",
    label: "Rigel (Male - Confident & Upbeat)",
    name: "Rigel",
    gender: "male",
    voiceType: "Confident & Upbeat",
    language: "hi-IN",
  },
  {
    value: "Pollux",
    label: "Pollux (Male - Resonant & Warm)",
    name: "Pollux",
    gender: "male",
    voiceType: "Resonant & Warm",
    language: "hi-IN",
  },
  {
    value: "Castor",
    label: "Castor (Male - Clear & Smooth)",
    name: "Castor",
    gender: "male",
    voiceType: "Clear & Smooth",
    language: "hi-IN",
  },
];

const SMALLEST_FALLBACK_VOICES = GEMINI_LIVE_VOICES;
const SMALLEST_VOICE_LIST = GEMINI_LIVE_VOICES;

const SMALLEST_VOICE_IDS = new Set(
  GEMINI_LIVE_VOICES.map((v) => v.value.toLowerCase()),
);

const SMALLEST_MALE_VOICES = new Set([
  "puck",
  "charon",
  "fenrir",
  "orpheus",
  "achird",
  "algenib",
  "algieba",
  "alnilam",
  "rasalgethi",
  "sadachbia",
  "sadaltager",
  "schedar",
  "umbriel",
  "zubenelgenubi",
  "rigel",
  "pollux",
  "castor",
]);

const groupVoicesByLanguage = (voicesList) => {
  const grouped = {};
  const list =
    voicesList && voicesList.length > 0 ? voicesList : SMALLEST_FALLBACK_VOICES;
  LANGUAGE_OPTIONS.forEach((langOpt) => {
    grouped[langOpt.value] = list;
  });
  return grouped;
};

let ALL_VOICES_CATALOG = SMALLEST_VOICE_LIST;

// All Gemini voices support all languages natively — same list regardless of language
const getVoiceOptionsForLanguage = (lang) => {
  if (ALL_VOICES_CATALOG && ALL_VOICES_CATALOG.length > 0) {
    return ALL_VOICES_CATALOG;
  }
  return SMALLEST_FALLBACK_VOICES;
};

const VOICE_GENDER_MAP = Object.fromEntries(
  SMALLEST_FALLBACK_VOICES.map((v) => [v.value.toLowerCase(), v.gender]),
);

const PREVIEW_TEXT_BY_LANGUAGE = {
  "en-IN": "Hello! I am your AI assistant. How can I help you today?",
  "hi-Latn":
    "Hi! Main aapka AI assistant hoon. Aaj main aapki kaise help karun?",
  "hi-IN": "नमस्ते! मैं आपका AI सहायक हूँ। मैं आपकी कैसे मदद कर सकता हूँ?",
  "mr-IN": "नमस्कार! मी आपला एआय सहाय्यक आहे. मी आज आपल्याला कशी मदत करू शकतो?",
  "ta-IN":
    "வணக்கம்! நான் உங்கள் ஏஐ உதவியாளர். இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
  "ml-IN":
    "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ എഐ സഹായിയാണ്. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?",
  "te-IN": "నమస్కారం! నేను మీ ఏఐ సహాయకుడిని. ఈరోజు నేను మీకు ఎలా సహాయపడగలను?",
  "kn-IN": "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಎಐ ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
  "pa-IN":
    "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਏਆਈ ਸਹਾਇਕ ਹਾਂ। ਮੈਂ ਅੱਜ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
  "bn-IN":
    "নমস্কার! আমি আপনার এআই সহকারী। আমি আজ আপনাকে কীভাবে সাহায্য করতে পারি?",
  "or-IN":
    "ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କର ଏଆଇ ସହାୟକ। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସହାୟତ କରିପାରିବି?",
  "gu-IN":
    "નમસ્તે! હું તમારો એઆઈ સહાયક છું. હું આજે તમને કેવી રીતે મદદ કરી શકું?",
};

const ROLE_OPTIONS = [
  "AI Receptionist - customer service agent",
  "AI Sales Agent",
  "Appointment Booking - AI booking agent",
  "Lead Qualification",
  "Candidate Screening Call",
  "Service Reminder",
  "Promotional Campaign",
  "Policy Renewal & Upselling",
  "Data Collection & Verification",
  "Customer Support",
  "Sales Outreach",
  "Appointment Booking",
  "Lead Generation",
  "Payment Collection",
  "Customer Feedback",
];

const PROMPT_TONES = [
  "Professional",
  "Friendly",
  "Casual",
  "Conversational",
  "Empathetic",
];
const CALL_TYPES = ["Inbound", "Outbound", "Both"];
const RETRY_FREQUENCY = ["Once", "Twice", "Thrice"];
const RETRY_REASONS = [
  "No answer",
  "Call dropped",
  "Busy",
  "User requested callback",
];
const INTENTS = [
  "Order status",
  "Refund request",
  "Complaint",
  "General inquiry",
];
const ENTITIES = ["Name", "Order ID", "Date", "Issue type"];
const API_INTEGRATIONS = ["CRM", "Ticketing system", "Order database"];

const DEFAULT_TOOLS = [
  {
    key: "calendarAvailability",
    name: "Calendar Availability",
    description: "Check open meeting slots",
    enabled: false,
    configured: false,
  },
  {
    key: "bookAppointment",
    name: "Book Appointment",
    description: "Create calendar booking",
    enabled: false,
    configured: false,
  },
  {
    key: "transferCall",
    name: "Transfer Call",
    description: "Route call to human",
    enabled: false,
    configured: false,
  },
  {
    key: "customFunction",
    name: "Custom Function",
    description: "Connect any API endpoint",
    enabled: false,
    configured: false,
  },
];

const ROLE_DEFAULTS = {
  "Customer Support": {
    promptTone: "Professional",
    callType: "Inbound",
    openingLine: "Hi! Thanks for calling. How can I help you today?",
    humanHandoff: true,
    hangupOnSilence: 10,
    totalCallTimeout: 300,
    retryFrequency: "Once",
    retryReasons: ["No answer"],
    inboundSettings: {
      intentHandlingRules:
        "Identify intent before answering. Ask clarifying question when intent is ambiguous.",
      faqs: "Business hours: 9 AM to 9 PM. Returns accepted within 7 days with valid order ID.",
      callFlow: "Greeting -> Identify intent -> Resolve -> Close",
      escalationLogic:
        "If user is angry or two failed attempts happen, transfer to human.",
      logicExamples:
        "If user asks about order status -> call Order API. If user is angry -> escalate to human. If user wants refund -> collect order ID -> trigger refund flow.",
      intents: [
        "Order status",
        "Refund request",
        "Complaint",
        "General inquiry",
      ],
      entities: ["Name", "Order ID", "Date", "Issue type"],
      fallbackResponses: ["Sorry, I didn't understand that. Could you repeat?"],
      escalationRules: ["Angry user -> human", "2 failed attempts -> human"],
      apiIntegrations: ["CRM", "Ticketing system", "Order database"],
    },
  },
  "Sales Outreach": {
    promptTone: "Friendly",
    callType: "Outbound",
    openingLine:
      "Hi! I'm calling from {company}. Do you have a moment to talk?",
    humanHandoff: false,
    hangupOnSilence: 8,
    totalCallTimeout: 180,
    retryFrequency: "Twice",
    retryReasons: ["No answer", "Busy"],
    inboundSettings: {
      intentHandlingRules:
        "Qualify lead with 3 key questions. Stay on pitch. Offer demo if interested.",
      faqs: "Use the knowledge base for product and pricing information. Never invent pricing.",
      callFlow: "Greeting -> Pitch -> Qualify -> Demo offer -> Close",
      escalationLogic:
        "If lead requests to speak to sales rep, transfer immediately.",
      logicExamples:
        "If lead asks pricing -> share pricing. If interested -> book demo. If not interested -> log and end politely.",
      intents: [
        "Pricing inquiry",
        "Demo request",
        "Not interested",
        "Callback request",
      ],
      entities: ["Name", "Company", "Budget", "Timeline"],
      fallbackResponses: [
        "That's a great question. Let me get back to you on that.",
      ],
      escalationRules: [
        "Interested lead -> transfer to sales",
        "Hot lead -> priority callback",
      ],
      apiIntegrations: ["CRM", "Calendar"],
    },
  },
  "Appointment Booking": {
    promptTone: "Professional",
    callType: "Outbound",
    openingLine:
      "Hello! I'm calling to help schedule your appointment. Is now a good time?",
    humanHandoff: false,
    hangupOnSilence: 10,
    totalCallTimeout: 240,
    retryFrequency: "Twice",
    retryReasons: ["No answer", "Busy"],
    inboundSettings: {
      intentHandlingRules:
        "Collect preferred date, time, and confirm availability before booking.",
      faqs: "Appointments available Monday to Saturday, 10 AM to 6 PM.",
      callFlow:
        "Greeting -> Collect date/time preference -> Check availability -> Confirm booking -> Send confirmation",
      escalationLogic:
        "If slot unavailable, offer next 3 available slots. If user wants to reschedule existing appointment, transfer to human.",
      logicExamples:
        "If user gives date -> check calendar API. If slot available -> confirm. If not -> offer alternatives.",
      intents: [
        "Book appointment",
        "Reschedule",
        "Cancel",
        "Confirm availability",
      ],
      entities: ["Name", "Date", "Time", "Service type"],
      fallbackResponses: [
        "I didn't catch that. Could you please repeat your preferred date and time?",
      ],
      escalationRules: ["Reschedule request -> human", "Complaint -> human"],
      apiIntegrations: ["Calendar", "Booking system"],
    },
  },
  "Lead Generation": {
    promptTone: "Conversational",
    callType: "Outbound",
    openingLine:
      "Hi there! I'm reaching out to understand your business needs better. Do you have 2 minutes?",
    humanHandoff: false,
    hangupOnSilence: 8,
    totalCallTimeout: 180,
    retryFrequency: "Twice",
    retryReasons: ["No answer", "Busy"],
    inboundSettings: {
      intentHandlingRules:
        "Collect contact info and qualify lead with BANT questions (Budget, Authority, Need, Timeline).",
      faqs: "We help businesses automate calls with AI voice agents.",
      callFlow:
        "Greeting -> Qualify -> Collect info -> Schedule callback -> Close",
      escalationLogic:
        "Hot leads (budget confirmed + need identified) -> transfer to sales immediately.",
      logicExamples:
        "If lead has budget -> mark hot lead. If no budget now -> schedule callback in 30 days. If not interested -> mark cold.",
      intents: [
        "Interested",
        "Not interested now",
        "Request info",
        "Callback request",
      ],
      entities: ["Name", "Company", "Budget", "Decision timeline"],
      fallbackResponses: [
        "No worries! Could you share your best contact for a follow-up?",
      ],
      escalationRules: [
        "Hot lead -> sales transfer",
        "Budget confirmed -> priority",
      ],
      apiIntegrations: ["CRM", "Lead tracking"],
    },
  },
  "Payment Collection": {
    promptTone: "Professional",
    callType: "Outbound",
    openingLine:
      "Hello! I'm calling regarding a pending payment on your account. Could I have a moment?",
    humanHandoff: true,
    hangupOnSilence: 10,
    totalCallTimeout: 300,
    retryFrequency: "Thrice",
    retryReasons: ["No answer", "Busy", "Call dropped"],
    inboundSettings: {
      intentHandlingRules:
        "Confirm identity first. Then share payment details. Offer payment link via SMS.",
      faqs: "Payments can be made online via UPI, card, or bank transfer.",
      callFlow:
        "Greeting -> Identity verification -> Payment details -> Payment link -> Confirm -> Close",
      escalationLogic:
        "If user disputes the amount or requests waiver, transfer to billing team.",
      logicExamples:
        "If user confirms payment -> mark paid in CRM. If dispute -> transfer to billing. If promises to pay -> log promise date.",
      intents: [
        "Confirm payment",
        "Dispute amount",
        "Request extension",
        "Payment link request",
      ],
      entities: ["Name", "Account ID", "Amount", "Due date"],
      fallbackResponses: [
        "I understand. Let me connect you with our billing team for further assistance.",
      ],
      escalationRules: ["Dispute -> billing team", "Waiver request -> manager"],
      apiIntegrations: ["Payment gateway", "CRM", "SMS service"],
    },
  },
  "Customer Feedback": {
    promptTone: "Friendly",
    callType: "Outbound",
    openingLine:
      "Hi! I'm calling to gather quick feedback about your recent experience. It'll take just 2 minutes.",
    humanHandoff: false,
    hangupOnSilence: 8,
    totalCallTimeout: 180,
    retryFrequency: "Once",
    retryReasons: ["No answer"],
    inboundSettings: {
      intentHandlingRules:
        "Ask NPS score first. Then follow up with 2 open-ended questions based on score.",
      faqs: "This is a feedback call. No purchase required. Responses are anonymous.",
      callFlow:
        "Greeting -> NPS score -> Reason -> Improvement suggestion -> Thank you -> Close",
      escalationLogic:
        "If user has complaint or NPS < 6, offer callback from support team.",
      logicExamples:
        "NPS 9-10 -> ask for referral. NPS 7-8 -> ask what could be better. NPS 0-6 -> offer support callback.",
      intents: [
        "Give rating",
        "Lodge complaint",
        "Compliment",
        "Suggest improvement",
      ],
      entities: ["Name", "NPS score", "Product used", "Issue type"],
      fallbackResponses: [
        "No problem at all. Your feedback means a lot to us!",
      ],
      escalationRules: [
        "NPS < 6 -> support callback",
        "Complaint -> priority ticket",
      ],
      apiIntegrations: ["Survey tool", "CRM", "Analytics"],
    },
  },
};

const ROLE_GOAL_TEMPLATES = {
  "Sales Outreach": (company) =>
    `Convert leads by presenting ${company}'s value proposition, qualifying prospects, and booking demos or follow-up calls.`,
  "Customer Support": (company) =>
    `Resolve customer queries quickly and professionally, representing ${company} with accurate product and service information.`,
  "Appointment Booking": (company) =>
    `Help callers schedule, reschedule, or cancel appointments with ${company} efficiently and accurately.`,
  "Lead Generation": (company) =>
    `Qualify inbound leads for ${company} by gathering key details, assessing fit, and routing to the right team.`,
  "Lead Qualification": (company) =>
    `Qualify inbound leads for ${company} by gathering key details, assessing fit, and routing to the right team.`,
  "Inbound Support": (company) =>
    `Handle inbound calls for ${company}, answer FAQs, troubleshoot issues, and escalate complex cases to human agents.`,
  "Payment Collection": (company) =>
    `Collect outstanding payments for ${company} professionally, confirm payment details, and offer payment link options.`,
  "Customer Feedback": (company) =>
    `Conduct customer satisfaction surveys on behalf of ${company} and collect structured feedback.`,
  "Follow-up": (company) =>
    `Follow up with ${company}'s existing contacts, check satisfaction, and identify upsell or renewal opportunities.`,
  Survey: (company) =>
    `Conduct customer satisfaction surveys on behalf of ${company} and collect structured feedback.`,
};

const DEFAULT_GOAL = (role, company) =>
  `${role} calls for ${company || "the business"}.`;

const normalizeLanguage = (language) => {
  if (!language || typeof language !== "string") return "en-IN";
  const normalized = language.trim();
  const lower = normalized.toLowerCase();
  if (lower === "en" || lower === "en-in") return "en-IN";
  if (lower === "hi-latn") return "hi-Latn";
  if (lower === "hi" || lower === "hi-in") return "hi-IN";
  if (lower === "mr" || lower === "mr-in") return "mr-IN";
  if (lower === "ta" || lower === "ta-in") return "ta-IN";
  if (lower === "ml" || lower === "ml-in") return "ml-IN";
  if (lower === "te" || lower === "te-in") return "te-IN";
  if (lower === "kn" || lower === "kn-in") return "kn-IN";
  if (lower === "pa" || lower === "pa-in") return "pa-IN";
  if (lower === "bn" || lower === "bn-in") return "bn-IN";
  if (lower === "or" || lower === "or-in") return "or-IN";
  if (lower === "gu" || lower === "gu-in") return "gu-IN";
  return "en-IN";
};

const getDefaultVoiceForLanguage = (lang) => {
  return "Aoede";
};

const isValidVoiceId = (voiceId) => {
  if (!voiceId || typeof voiceId !== "string") return false;
  // Cloned voices (voice_* prefix) are always valid
  if (voiceId.trim().startsWith("voice_")) return true;
  const target = voiceId.trim().toLowerCase();
  return (
    SMALLEST_VOICE_IDS.has(target) ||
    SMALLEST_VOICE_LIST.some((v) => v.value.toLowerCase() === target)
  );
};

const resolveVoiceGender = (voiceId) => {
  const target = (voiceId || "").trim().toLowerCase();
  if (VOICE_GENDER_MAP[target]) return VOICE_GENDER_MAP[target];
  if (SMALLEST_MALE_VOICES.has(target)) return "male";
  return "female";
};

function buildDefaultOutboundSettings(role = "") {
  const map = {
    "Sales Outreach": {
      callObjective:
        "Identify qualified prospects and book a product demo or meeting.",
      introScript: "",
      followUpQuestions: ["", , "", , ""],
      closingStatement: "",
      objectionHandling:
        "Acknowledge the concern, then redirect to the knowledge base for accurate information.",
    },
    "Appointment Booking": {
      callObjective:
        "Confirm or schedule an appointment at the customer's preferred time.",
      introScript:
        "Hi, I'm calling from {company} to help schedule your appointment. Is now a good time?",
      followUpQuestions: [
        "What day works best for you — this week or next?",
        "Do you prefer morning or afternoon?",
        "Is there a specific service you would like?",
      ],
      closingStatement:
        "Perfect! Your appointment is confirmed. You will receive a confirmation message shortly.",
      objectionHandling:
        "No problem at all. Can I suggest a few alternative slots that might work better for you?",
    },
    "Lead Generation": {
      callObjective:
        "Qualify the lead with BANT questions and schedule a callback or demo.",
      introScript:
        "Hi {contactName}, I'm calling from {company}. We help businesses like yours grow with AI automation. Do you have 2 minutes?",
      followUpQuestions: [
        "What's your biggest challenge with customer communication right now?",
        "How many customer calls does your team handle each week?",
        "Do you have budget allocated for improving outreach this quarter?",
        "Who else is involved in decisions like this at your company?",
      ],
      closingStatement:
        "I'll send over some resources. Shall I schedule a follow-up call with our team?",
      objectionHandling:
        "Totally understand. Could I send you a quick case study to review at your convenience?",
    },
    "Payment Collection": {
      callObjective:
        "Remind the customer about a pending payment and collect a commitment or confirmation.",
      introScript:
        "Hi, I'm calling from {company} regarding a pending payment on your account. Is this a good time?",
      followUpQuestions: [
        "Can you confirm the account holder name for me?",
        "Are you aware of the outstanding amount due?",
        "Would you be able to make the payment today, or would you prefer a payment link via SMS?",
      ],
      closingStatement:
        "Thank you for confirming. Your account will be updated. Have a great day!",
      objectionHandling:
        "I understand your concern. Let me note this and have our billing team reach out to assist you.",
    },
    "Customer Feedback": {
      callObjective:
        "Collect NPS score and open-ended feedback about the recent experience.",
      introScript:
        "Hi {contactName}, I'm calling from {company} to get your quick feedback. It will only take 2 minutes — is that okay?",
      followUpQuestions: [
        "On a scale of 0 to 10, how likely are you to recommend us to a friend or colleague?",
        "What's the main reason for your score?",
        "Is there anything specific we could do to improve your experience?",
      ],
      closingStatement:
        "Thank you so much for your feedback! It really helps us improve. Have a wonderful day!",
      objectionHandling:
        "Of course, I respect your time. Could I send you a quick 3-question survey via SMS instead?",
    },
  };
  return (
    map[role] || {
      callObjective: "",
      introScript: "",
      followUpQuestions: [],
      closingStatement: "",
      objectionHandling: "",
    }
  );
}

function buildDynamicOpeningLine({
  agentName,
  agentRole,
  companyName,
  language,
  callType,
  voiceId,
  callerName,
  callerFrom,
  callPurpose,
}) {
  const safeAgentName = (agentName || "Assistant").trim();
  const safeRole = (agentRole || "voice assistant").trim();
  const safeCompany = (companyName || "our team").trim();
  const safeName = (callerName || "").trim();
  const safeFrom = (callerFrom || "").trim();
  const safePurpose = (callPurpose || "").trim();
  const gender = resolveVoiceGender(voiceId);
  const introVerb = gender === "male" ? "bol raha hoon" : "bol rahi hoon";
  const helpVerb = gender === "male" ? "kar sakta hoon" : "kar sakti hoon";
  const namePart = safeName ? ` ${safeName}` : "";
  const fromPart = safeFrom ? ` from ${safeFrom}` : "";

  if (callType === "Outbound") {
    if ((language || "").startsWith("hi")) {
      const purposePart = safePurpose ? ` ${safePurpose} ke baare mein` : "";
      return `Namaste${namePart}. Main ${safeAgentName} ${introVerb}, ${safeCompany}${fromPart} se${purposePart}. Kya abhi baat karne ka sahi samay hai?`;
    }
    const purposePart = safePurpose ? ` about ${safePurpose}` : "";
    return `Hi${namePart}. This is ${safeAgentName} from ${safeCompany}${fromPart}. I am calling${purposePart}. Is this a good time to talk?`;
  }

  if ((language || "").startsWith("hi")) {
    const purposePart = safePurpose ? ` ${safePurpose} mein` : "";
    return `Namaste${namePart}. ${safeCompany} ko call karne ke liye dhanyavaad. Main ${safeAgentName}, aapka ${safeRole} hoon. Main aaj aapki kaise madad ${helpVerb}${purposePart}?`;
  }

  const purposePart = safePurpose ? ` with ${safePurpose}` : "";
  return `Hi${namePart}. Thank you for calling ${safeCompany}. I am ${safeAgentName}, your ${safeRole}. How can I help you today${purposePart}?`;
}

function buildDynamicConversationInstructions({
  role,
  goal,
  companyName,
  callType,
  tone,
  language,
  voiceId,
  industry,
  callerName,
  callerFrom,
  callPurpose,
}) {
  const gender = resolveVoiceGender(voiceId);
  const lines = [
    `You are ${role || "voice assistant"} for ${companyName || "the company"}.`,
    `Primary goal: ${goal || "Handle calls accurately and move to clear outcomes."}`,
    `Call direction: ${callType || "Inbound"}`,
    `Tone: ${tone || "Professional"}`,
    `Language: ${language || "en-IN"}`,
    `Agent grammatical gender: ${gender}`,
    `Industry context: ${industry || "General"}`,
    `Caller name/context: ${callerName || "Not provided"}`,
    `Calling from: ${callerFrom || "Not provided"}`,
    `Purpose of call: ${callPurpose || "Not provided"}`,
    "Behavior rules:",
    (language || "").startsWith("hi")
      ? gender === "male"
        ? "- Use masculine self-reference consistently: bol raha hoon, kar sakta hoon, samjha."
        : "- Use feminine self-reference consistently: bol rahi hoon, kar sakti hoon, samjhi."
      : "- Keep self-reference aligned with selected voice persona.",
    "- Start naturally with the configured opening line and avoid repeating it in each turn.",
    "- Ask one question at a time and confirm important details before proceeding.",
    "- Keep responses concise for voice calls (1-3 sentences).",
    "- If unsure, say so and offer a safe next step or handoff.",
  ];

  return lines.join("\n");
}

export default function EditAgentPage() {
  const { agentId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingAgent, setLoadingAgent] = useState(true);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  const agents = useAgentStore((state) => state.agents);
  const confirmAgentStore = useAgentStore((state) => state.confirmAgent);
  const deleteAgentStore = useAgentStore((state) => state.deleteAgent);
  const [phoneOptions, setPhoneOptions] = useState([]);
  const [selectedPhoneNumberId, setSelectedPhoneNumberId] = useState("");
  const [loadingPhoneNumbers, setLoadingPhoneNumbers] = useState(false);
  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);
  const previewAbortControllerRef = useRef(null);

  // Core identity
  const [agentName, setAgentName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agentRole, setAgentRole] = useState("");
  const [callerName, setCallerName] = useState("");
  const [callerFrom, setCallerFrom] = useState("");
  const [callPurpose, setCallPurpose] = useState("");
  const [agentGoal, setAgentGoal] = useState("");
  const [goalAutoFilled, setGoalAutoFilled] = useState(true); // true = allow auto-fill (new agent / no saved goal)
  const goalDebounceRef = useRef(null);
  const [agentType, setAgentType] = useState("general");
  const [systemPrompt, setSystemPrompt] = useState("");

  // Voice
  const [voiceOptionsMap, setVoiceOptionsMap] = useState(
    groupVoicesByLanguage(SMALLEST_VOICE_LIST),
  );
  const [language, setLanguage] = useState("en-IN");
  const [voiceId, setVoiceId] = useState("");
  const [voiceIdError, setVoiceIdError] = useState("");
  const [promptTone, setPromptTone] = useState("Professional");
  const [openingLine, setOpeningLine] = useState("");
  const [isOpeningLineCustom, setIsOpeningLineCustom] = useState(false);
  const [isSystemPromptCustom, setIsSystemPromptCustom] = useState(false);
  const [selectedPromptTemplate, setSelectedPromptTemplate] = useState("");
  const promptTemplateInitialized = useRef(false);

  // Call behavior
  const [callType, setCallType] = useState("Inbound");
  const [humanHandoff, setHumanHandoff] = useState(false);
  const [forwardNumber, setForwardNumber] = useState("");

  // Call management
  const [silenceHangupSeconds, setSilenceHangupSeconds] = useState(0);
  const [totalCallTimeoutSeconds, setTotalCallTimeoutSeconds] = useState(300);
  const [retryFrequency, setRetryFrequency] = useState("Once");
  const [retryReasons, setRetryReasons] = useState(["No answer"]);
  const [outboundTimingEnabled, setOutboundTimingEnabled] = useState(false);
  const [allowedTimeStart, setAllowedTimeStart] = useState("09:00");
  const [allowedTimeEnd, setAllowedTimeEnd] = useState("21:00");

  // Inbound timing restrictions
  const [inboundTimingEnabled, setInboundTimingEnabled] = useState(false);
  const [inboundTimeStart, setInboundTimeStart] = useState("09:00");
  const [inboundTimeEnd, setInboundTimeEnd] = useState("21:00");

  // Inbound settings
  const [inboundSettings, setInboundSettings] = useState({
    intentHandlingRules: "",
    faqs: "",
    callFlow: "",
    escalationLogic: "",
    logicExamples: "",
    intents: [],
    entities: [],
    fallbackResponses: [],
    escalationRules: [],
    apiIntegrations: [],
  });
  const [outboundSettings, setOutboundSettings] = useState({
    callObjective: "",
    introScript: "",
    followUpQuestions: [],
    closingStatement: "",
    objectionHandling: "",
  });

  // May 29, 2026: Industry context
  const [industryOptions, setIndustryOptions] = useState([]);
  const [selectedIndustry, setSelectedIndustry] = useState("");

  // Toast
  const [toastMsg, setToastMsg] = useState("");

  // Sales agent — Excel contact upload
  const [salesExcelFile, setSalesExcelFile] = useState(null);
  const [salesExcelContacts, setSalesExcelContacts] = useState([]); // preview rows
  const [salesExcelError, setSalesExcelError] = useState("");
  const [salesExcelUploading, setSalesExcelUploading] = useState(false);
  const [salesCampaignName, setSalesCampaignName] = useState("");

  // ── Agent Goal auto-fill ──────────────────────────────────────────────────
  useEffect(() => {
    if (!agentRole) return;
    // Only auto-fill if goal is empty OR was previously auto-filled (not manually typed)
    if (agentGoal && !goalAutoFilled) return;

    clearTimeout(goalDebounceRef.current);
    goalDebounceRef.current = setTimeout(() => {
      const company = (companyName || "").trim() || "the company";
      const template = ROLE_GOAL_TEMPLATES[agentRole];
      const generated = template
        ? template(company)
        : DEFAULT_GOAL(agentRole, company);
      setAgentGoal(generated);
      setGoalAutoFilled(true);
    }, 400);

    return () => clearTimeout(goalDebounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agentRole, companyName]);

  // May 29, 2026: Fetch industries from API
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const industriesRes = await api.get("/onboarding/options/industries");

        if (industriesRes.data?.industries) {
          const mapped = industriesRes.data.industries.map((ind) => ({
            value: ind.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
            label: ind,
          }));
          setIndustryOptions(mapped);
        }
      } catch (err) {
        console.warn(
          "[EditAgentPage] Failed to fetch industries:",
          err.message,
        );
      }
    };
    fetchOptions();
  }, []);

  // Fetch active TTS voices from backend (live list with Indian names)
  useEffect(() => {
    const fetchVoices = async () => {
      try {
        const res = await api.get("/tts/voices");
        const raw = res.data?.voices;
        if (Array.isArray(raw) && raw.length > 0) {
          // Display name map for Smallest voices
          const VOICE_LABELS = {
            rhea: "Rhea",
            zariya: "Zariya",
            kareena: "Kareena",
            mishka: "Mishka",
            inaaya: "Inaaya",
            saira: "Saira",
            meher: "Meher",
            aarini: "Aarini",
            voice_9SwDLsY7PN: "Priya",
            aviraj: "Aviraj",
            vyom: "Vyom",
            zoravar: "Zoravar",
            reyansh: "Reyansh",
            ahan: "Ahan",
            sophie: "Sophie",
            ellie: "Ellie",
            cressida: "Cressida",
            sam: "Sam",
            henry: "Henry",
          };
          const mapped = raw.map((v) => {
            const vid = (v.value || v.id || "").toLowerCase();
            return {
              value: v.value || v.id,
              label: v.label || v.name || VOICE_LABELS[vid] || vid,
              gender: v.gender,
              language: v.language || "en-IN",
            };
          });
          ALL_VOICES_CATALOG = mapped;

          // Check if Smallest.ai is active
          const isSmallest = mapped.some((v) => v.value === "rhea");
          if (isSmallest) {
            const grouped = {
              "en-IN": [],
              "hi-Latn": [],
              "hi-IN": [],
            };
            mapped.forEach((v) => {
              const l = v.language;
              if (l === "hi-IN" || l === "en-IN" || l === "hi-Latn") {
                grouped["en-IN"].push(v);
                grouped["hi-Latn"].push(v);
                grouped["hi-IN"].push(v);
              } else {
                if (!grouped[l]) grouped[l] = [];
                grouped[l].push(v);
              }
            });
            setVoiceOptionsMap((prev) => ({ ...prev, ...grouped }));
          } else {
            // Gemini / others — same list for all standard languages, preserving regional ones
            setVoiceOptionsMap((prev) => ({
              ...prev,
              "en-IN": mapped,
              "hi-IN": mapped,
              "hi-Latn": mapped,
            }));
          }
        }
      } catch (err) {
        console.warn(
          "[EditAgentPage] Failed to fetch voices from API, using static list:",
          err.message,
        );
      }
    };
    fetchVoices();
  }, []);

  const handleGoalChange = (value) => {
    setAgentGoal(value);
    setGoalAutoFilled(false); // user took manual control — stop auto-overwriting
  };

  const stopPreview = () => {
    if (previewAbortControllerRef.current) {
      previewAbortControllerRef.current.abort();
      previewAbortControllerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setIsPreviewPlaying(false);
  };

  // Load agent data
  useEffect(() => {
    const loadAgent = async () => {
      try {
        setLoadingAgent(true);
        setLoadingPhoneNumbers(true);
        let agent = agents.find((a) => a._id === agentId || a.id === agentId);
        if (!agent) {
          console.log(
            "[EditAgentPage] Agent not in cache, fetching from API:",
            agentId,
          );
          const response = await getAgent(agentId);
          console.log("[EditAgentPage] getAgent response:", response);
          agent = response.agent || response;
        } else {
          console.log("[EditAgentPage] Agent found in cache");
        }

        try {
          const phoneRes = await api.get("/telephony/vobiz/numbers");
          const phoneList = phoneRes.data?.phoneNumbers || [];
          setPhoneOptions(phoneList);

          const existingAssigned = phoneList.find((phone) => {
            const assignedId =
              typeof phone.assignedAgentId === "object"
                ? phone.assignedAgentId?._id
                : phone.assignedAgentId;
            return String(assignedId || "") === String(agentId);
          });
          setSelectedPhoneNumberId(existingAssigned?._id || "");
        } catch (phoneError) {
          console.error(
            "Failed to load phone numbers for assignment:",
            phoneError,
          );
          toast.error("Could not load phone numbers for assignment");
        } finally {
          setLoadingPhoneNumbers(false);
        }

        if (agent) {
          // Parse legacy notes field
          let parsedNotes = {};
          try {
            if (
              agent.notes &&
              typeof agent.notes === "string" &&
              agent.notes.startsWith("{")
            ) {
              parsedNotes = JSON.parse(agent.notes);
            }
          } catch (e) {
            console.warn("Failed to parse agent notes:", e);
          }

          // Prefer configurationData.aiConfig, fall back to parsedNotes
          const aiConfig = agent.configurationData?.aiConfig || {};
          const ib = aiConfig.inboundSettings || {};

          // Parse legacy services field for role/goal
          let legacyRole = "";
          let legacyGoal = "";
          if (agent.services && agent.services.includes(" - ")) {
            const parts = agent.services.split(" - ");
            legacyRole = parts[0] || "";
            legacyGoal = parts[1] || "";
          }

          const savedLanguage = normalizeLanguage(
            aiConfig.language ||
              agent.language ||
              parsedNotes.language ||
              "en-IN",
          );

          const effectiveVoices = getVoiceOptionsForLanguage(savedLanguage);
          setVoiceOptionsMap((prev) => ({
            ...prev,
            [savedLanguage]: effectiveVoices,
          }));

          const savedVoiceId =
            aiConfig.voiceId || agent.voiceId || parsedNotes.voiceId || "";
          // Map legacy Edge TTS / Grok / Cartesia IDs → current active provider voices
          const isSmallestActive = effectiveVoices.some(
            (v) => v.value === "rhea",
          );

          const LEGACY_TO_SMALLEST = {
            // Old Grok voices
            eve: "rhea",
            ara: "rhea",
            ananya: "rhea",
            rex: "aviraj",
            sal: "aviraj",
            leo: "aviraj",
            karan: "aviraj",
            // Edge TTS
            "en-IN-ArjunNeural": "aviraj",
            "en-IN-NeerjaNeural": "rhea",
            "en-IN-AartiNeural": "rhea",
            "en-IN-PrabhatNeural": "aviraj",
            "hi-IN-SwaraNeural": "rhea",
            "hi-IN-MadhurNeural": "aviraj",
            "hi-IN-AaravNeural": "aviraj",
            "hi-IN-AnanyaNeural": "rhea",
            // Legacy Cartesia UUIDs
            "79a125e8-cd45-4c13-8a67-188112f4dd22": "rhea",
            "d4a7f73a-1d5c-4b03-aad2-9e62c19e61e2": "rhea",
            "b9de4a89-2257-424b-94c2-db18ba68c81a": "rhea",
            "638efaaa-4d0c-442e-b701-3fae16aad012": "aviraj",
            "87748186-23bb-4158-a1eb-332911b0b708": "aviraj",
            // Old Gemini voices
            aoede: "voice_9SwDLsY7PN",
            kore: "rhea",
            leda: "rhea",
            zephyr: "rhea",
            autonoe: "rhea",
            callirhoe: "rhea",
            despina: "rhea",
            achird: "aviraj",
            puck: "aviraj",
            charon: "aviraj",
            fenrir: "aviraj",
          };

          const LEGACY_VOICE_MAP = {
            eve: "rhea",
            ara: "rhea",
            ananya: "rhea",
            rex: "aviraj",
            sal: "aviraj",
            leo: "aviraj",
            karan: "aviraj",
            "en-IN-ArjunNeural": "aviraj",
            "en-IN-NeerjaNeural": "rhea",
            "en-IN-AartiNeural": "rhea",
            "en-IN-PrabhatNeural": "aviraj",
            "hi-IN-SwaraNeural": "rhea",
            "hi-IN-MadhurNeural": "aviraj",
            "hi-IN-AaravNeural": "aviraj",
            "hi-IN-AnanyaNeural": "rhea",
            "79a125e8-cd45-4c13-8a67-188112f4dd22": "rhea",
            "d4a7f73a-1d5c-4b03-aad2-9e62c19e61e2": "rhea",
            "b9de4a89-2257-424b-94c2-db18ba68c81a": "rhea",
            "638efaaa-4d0c-442e-b701-3fae16aad012": "aviraj",
            "87748186-23bb-4158-a1eb-332911b0b708": "aviraj",
            aoede: "voice_9SwDLsY7PN",
            kore: "rhea",
            leda: "rhea",
            zephyr: "rhea",
            autonoe: "rhea",
            callirhoe: "rhea",
            despina: "rhea",
            achird: "aviraj",
            puck: "aviraj",
            charon: "aviraj",
            fenrir: "aviraj",
          };

          const mappedVoiceId = isSmallestActive
            ? LEGACY_VOICE_MAP[savedVoiceId.toLowerCase()] || savedVoiceId
            : LEGACY_TO_SMALLEST[savedVoiceId] || savedVoiceId;
          const normalizedVoiceId = effectiveVoices.some(
            (v) => v.value === mappedVoiceId,
          )
            ? mappedVoiceId
            : effectiveVoices[0]?.value || "";

          const rawCallType =
            aiConfig.callType || parsedNotes.callType || "Inbound";
          const normalizedCallType =
            rawCallType.charAt(0).toUpperCase() +
            rawCallType.slice(1).toLowerCase();

          setAgentName(aiConfig.agentName || agent.name || "");
          setCompanyName(
            aiConfig.companyName ||
              agent.configurationData?.businessDetails?.name ||
              parsedNotes.companyName ||
              "",
          );
          setAgentRole(
            aiConfig.agentRole || legacyRole || parsedNotes.role || "",
          );
          setCallerName(aiConfig.callContext?.callerName || "");
          setCallerFrom(aiConfig.callContext?.callerFrom || "");
          setCallPurpose(aiConfig.callContext?.callPurpose || "");
          const savedGoal =
            aiConfig.agentGoal || legacyGoal || parsedNotes.goal || "";
          setAgentGoal(savedGoal);
          setGoalAutoFilled(!savedGoal); // existing agent with saved goal → don't overwrite
          setAgentType(agent.agentType || "general");
          setSystemPrompt(aiConfig.systemPrompt || agent.prompt || "");
          setLanguage(savedLanguage);
          setVoiceId(normalizedVoiceId);
          setPromptTone(
            aiConfig.promptTone || parsedNotes.tone || "Professional",
          );
          setOpeningLine(aiConfig.openingLine || parsedNotes.openingLine || "");

          // Check if loaded values differ from defaults to set custom flags
          const loadedOpening =
            aiConfig.openingLine || parsedNotes.openingLine || "";
          const defaultOpening = buildDynamicOpeningLine({
            agentName: aiConfig.agentName || agent.name || "",
            agentRole:
              aiConfig.agentRole || legacyRole || parsedNotes.role || "",
            companyName:
              aiConfig.companyName ||
              agent.configurationData?.businessDetails?.name ||
              parsedNotes.companyName ||
              "",
            language: savedLanguage,
            callType: normalizedCallType,
            voiceId: normalizedVoiceId,
            callerName: aiConfig.callContext?.callerName || "",
            callerFrom: aiConfig.callContext?.callerFrom || "",
            callPurpose: aiConfig.callContext?.callPurpose || "",
          });
          if (loadedOpening && loadedOpening !== defaultOpening) {
            setIsOpeningLineCustom(true);
          }

          const loadedSystemPrompt =
            aiConfig.systemPrompt || agent.prompt || "";
          // Restore the selected prompt template from the saved system prompt
          if (!promptTemplateInitialized.current) {
            const matchedTemplate = Object.values(PROMPT_TEMPLATES).find(
              (template) =>
                loadedSystemPrompt &&
                loadedSystemPrompt.trim() === template.prompt.trim(),
            );

            setSelectedPromptTemplate(matchedTemplate?.id || "");

            promptTemplateInitialized.current = true;
          }
          const defaultSystemPrompt = buildDynamicConversationInstructions({
            role: aiConfig.agentRole || legacyRole || parsedNotes.role || "",
            goal: savedGoal,
            companyName:
              aiConfig.companyName ||
              agent.configurationData?.businessDetails?.name ||
              parsedNotes.companyName ||
              "",
            callType: normalizedCallType,
            tone: aiConfig.promptTone || parsedNotes.tone || "Professional",
            language: savedLanguage,
            voiceId: normalizedVoiceId,
            industry: agent.selectedIndustry || "",
            callerName: aiConfig.callContext?.callerName || "",
            callerFrom: aiConfig.callContext?.callerFrom || "",
            callPurpose: aiConfig.callContext?.callPurpose || "",
          });
          if (
            loadedSystemPrompt &&
            loadedSystemPrompt !== defaultSystemPrompt
          ) {
            setIsSystemPromptCustom(true);
          }
          setCallType(normalizedCallType);
          setHumanHandoff(
            typeof aiConfig.humanHandoff === "boolean"
              ? aiConfig.humanHandoff
              : Boolean(parsedNotes.handoffEnabled),
          );
          setForwardNumber(
            aiConfig.forwardNumber || parsedNotes.forwardNumber || "",
          );
          setSilenceHangupSeconds(Number(aiConfig.silenceHangupSeconds ?? 10));
          setTotalCallTimeoutSeconds(
            Number(aiConfig.totalCallTimeoutSeconds ?? 300),
          );
          setRetryFrequency(aiConfig.retryFrequency || "Once");
          setRetryReasons(
            Array.isArray(aiConfig.retryReasons) && aiConfig.retryReasons.length
              ? aiConfig.retryReasons
              : ["No answer"],
          );
          setInboundTimingEnabled(
            typeof aiConfig.inboundTimingEnabled === "boolean"
              ? aiConfig.inboundTimingEnabled
              : false,
          );
          setInboundTimeStart(
            aiConfig.inboundTimeStart ||
              aiConfig.inboundAllowedStart ||
              "09:00",
          );
          setInboundTimeEnd(
            aiConfig.inboundTimeEnd || aiConfig.inboundAllowedEnd || "21:00",
          );

          setOutboundTimingEnabled(
            typeof aiConfig.outboundTimingEnabled === "boolean"
              ? aiConfig.outboundTimingEnabled
              : false,
          );
          setAllowedTimeStart(
            aiConfig.outboundTimeStart ||
              aiConfig.outboundAllowedStart ||
              aiConfig.allowedTimeWindowStart ||
              "09:00",
          );
          setAllowedTimeEnd(
            aiConfig.outboundTimeEnd ||
              aiConfig.outboundAllowedEnd ||
              aiConfig.allowedTimeWindowEnd ||
              "21:00",
          );
          setInboundSettings({
            intentHandlingRules: ib.intentHandlingRules || "",
            faqs: ib.faqs || "",
            callFlow: ib.callFlow || "",
            escalationLogic: ib.escalationLogic || "",
            logicExamples: ib.logicExamples || "",
            intents: Array.isArray(ib.intents) ? ib.intents : [],
            entities: Array.isArray(ib.entities) ? ib.entities : [],
            fallbackResponses: Array.isArray(ib.fallbackResponses)
              ? ib.fallbackResponses
              : [],
            escalationRules: Array.isArray(ib.escalationRules)
              ? ib.escalationRules
              : [],
            apiIntegrations: Array.isArray(ib.apiIntegrations)
              ? ib.apiIntegrations
              : [],
          });
          const ob = aiConfig.outboundSettings || {};
          setOutboundSettings({
            callObjective: ob.callObjective || "",
            introScript: ob.introScript || "",
            followUpQuestions: Array.isArray(ob.followUpQuestions)
              ? ob.followUpQuestions
              : [],
            closingStatement: ob.closingStatement || "",
            objectionHandling: ob.objectionHandling || "",
          });

          // May 29, 2026: Load industry context
          setSelectedIndustry(agent.selectedIndustry || "");
        } else {
          toast.error("Agent not found");
          navigate("/agents");
        }
      } catch (error) {
        console.error("Failed to load agent:", {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data,
          fullError: error,
        });
        toast.error(
          error.response?.data?.error ||
            error.message ||
            "Failed to load agent",
        );
        navigate("/agents");
      } finally {
        setLoadingAgent(false);
      }
    };

    loadAgent();
    return () => {
      stopPreview();
    };
  }, [agentId, agents, navigate]);

  const handleRoleChange = (newRole) => {
    setAgentRole(newRole);
    const defaults = ROLE_DEFAULTS[newRole];
    if (!defaults) return;

    setPromptTone(defaults.promptTone);
    setCallType(defaults.callType);
    setOpeningLine(defaults.openingLine);
    setIsOpeningLineCustom(false); // Reset to allow dynamic greeting generation for the new role defaults
    setHumanHandoff(defaults.humanHandoff);
    setSilenceHangupSeconds(defaults.hangupOnSilence);
    setTotalCallTimeoutSeconds(defaults.totalCallTimeout);
    setRetryFrequency(defaults.retryFrequency);
    setRetryReasons(defaults.retryReasons);
    if (defaults.inboundSettings) {
      setInboundSettings((prev) => ({ ...prev, ...defaults.inboundSettings }));
    }
    // May 28, 2026: Apply outbound defaults when role changes
    setOutboundSettings(buildDefaultOutboundSettings(newRole));
    setToastMsg(`✅ Defaults applied for "${newRole}"`);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const toggleReason = (reason) => {
    setRetryReasons((prev) =>
      prev.includes(reason)
        ? prev.filter((r) => r !== reason)
        : [...prev, reason],
    );
  };

  const toggleListValue = (field, value) => {
    setInboundSettings((prev) => {
      const existing = Array.isArray(prev[field]) ? prev[field] : [];
      return {
        ...prev,
        [field]: existing.includes(value)
          ? existing.filter((i) => i !== value)
          : [...existing, value],
      };
    });
  };

  const handleLanguageChange = async (newLanguage) => {
    const normalized = normalizeLanguage(newLanguage);
    stopPreview();
    setIsPreviewLoading(false);
    setLanguage(normalized);

    const voiceOpts = getVoiceOptionsForLanguage(normalized);
    setVoiceOptionsMap((prev) => ({ ...prev, [normalized]: voiceOpts }));
    const defaultVoice = getDefaultVoiceForLanguage(normalized);
    setVoiceId(defaultVoice);
  };

  const getAvailableLanguages = () => {
    // Return all languages to support regional configuration regardless of default provider
    return LANGUAGE_OPTIONS;
  };

  useEffect(() => {
    if (loadingAgent) return;

    if (!isOpeningLineCustom) {
      setOpeningLine(
        buildDynamicOpeningLine({
          agentName,
          agentRole,
          companyName,
          language,
          callType,
          voiceId,
          callerName,
          callerFrom,
          callPurpose,
        }),
      );
    }

    if (!isSystemPromptCustom) {
      setSystemPrompt(
        buildDynamicConversationInstructions({
          role: agentRole,
          goal: agentGoal,
          companyName,
          callType,
          tone: promptTone,
          language,
          voiceId,
          industry: selectedIndustry,
          callerName,
          callerFrom,
          callPurpose,
        }),
      );
    }
  }, [
    loadingAgent,
    agentName,
    agentRole,
    companyName,
    language,
    callType,
    voiceId,
    callerName,
    callerFrom,
    callPurpose,
    agentGoal,
    promptTone,
    selectedIndustry,
    isOpeningLineCustom,
    isSystemPromptCustom,
  ]);

  const handlePromptTemplateSelect = (templateId) => {
    setSelectedPromptTemplate(templateId);

    if (!templateId) {
      setSystemPrompt("");
      setIsSystemPromptCustom(false);
      return;
    }

    const template = PROMPT_TEMPLATES[templateId];

    if (!template) return;

    setSystemPrompt(template.prompt);
    setIsSystemPromptCustom(true);
  };

  const handleVoicePreviewToggle = async () => {
    if (!voiceId) return;
    if (isPreviewPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPreviewPlaying(false);
      return;
    }
    stopPreview();
    setIsPreviewLoading(true);
    try {
      const controller = new AbortController();
      previewAbortControllerRef.current = controller;
      const response = await api.post(
        "/tts/preview",
        {
          text:
            PREVIEW_TEXT_BY_LANGUAGE[language] ||
            PREVIEW_TEXT_BY_LANGUAGE["en-IN"],
          voice: voiceId,
          language: language,
          provider: "gemini",
        },
        { responseType: "blob", signal: controller.signal },
      );
      const mimeType = response.headers["content-type"] || "audio/mpeg";
      const audioBlob = new Blob([response.data], { type: mimeType });
      const audioUrl = URL.createObjectURL(audioBlob);
      audioUrlRef.current = audioUrl;
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onended = () => setIsPreviewPlaying(false);
      audio.onpause = () => setIsPreviewPlaying(false);
      audio.onerror = () => {
        setIsPreviewPlaying(false);
        toast.error("Failed to play preview audio");
      };
      await audio.play();
      setIsPreviewPlaying(true);
    } catch (error) {
      if (error.name !== "CanceledError" && error.code !== "ERR_CANCELED") {
        toast.error(
          error.response?.data?.message || "Failed to fetch voice preview",
        );
      }
    } finally {
      previewAbortControllerRef.current = null;
      setIsPreviewLoading(false);
    }
  };

  // June 19, 2026: Delete agent with confirmation dialog
  const handleDeleteAgent = async () => {
    if (
      !window.confirm(
        `Delete "${agentName || "this agent"}"? This cannot be undone.`,
      )
    )
      return;
    try {
      await deleteAgentStore(agentId);
      toast.success("Agent deleted");
      navigate("/agents");
    } catch (err) {
      toast.error(err.message || "Failed to delete agent");
    }
  };

  const validateForm = () => {
    if (!agentName || agentName.trim() === "") {
      toast.error("Please provide an agent name");
      return false;
    }
    if (!companyName || companyName.trim() === "") {
      toast.error(
        "Company name is required — the agent uses it to introduce itself correctly on calls.",
      );
      return false;
    }
    if (!agentRole || agentRole.trim() === "") {
      toast.error("Agent role is required");
      return false;
    }
    if (!selectedIndustry || selectedIndustry.trim() === "") {
      toast.error("Industry / Business Type is required");
      return false;
    }

    if (!language || language.trim() === "") {
      toast.error("Language is required");
      return false;
    }
    if (!callType || callType.trim() === "") {
      toast.error("Call Type is required");
      return false;
    }
    if (
      systemPrompt &&
      systemPrompt.trim() !== "" &&
      systemPrompt.length < 10
    ) {
      toast.error(
        "System prompt must be at least 10 characters long if provided",
      );
      return false;
    }

    // ── Validate voiceId is a valid GROK voice ──────────────────────────
    if (!isValidVoiceId(voiceId)) {
      setVoiceIdError(
        "Invalid voice ID. Please select a valid voice from the dropdown.",
      );
      toast.error("Please select a valid voice");
      return false;
    }
    setVoiceIdError("");

    if (humanHandoff && !forwardNumber) {
      toast.error("Please provide a forward number for human handoff");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      await confirmAgentStore(agentId, {
        agentName: agentName.trim(),
        companyName,
        agentRole,
        callContext: {
          callerName: callerName.trim(),
          callerFrom: callerFrom.trim(),
          callPurpose: callPurpose.trim(),
        },
        autoGenerateOpeningLine: !isOpeningLineCustom,
        autoGenerateSystemPrompt: !isSystemPromptCustom,
        agentGoal,
        assignedPhoneNumberId: selectedPhoneNumberId || null,
        voiceId,
        language,
        promptTone,
        openingLine,
        callType,
        humanHandoff,
        forwardNumber: forwardNumber.trim(),
        inboundTimingEnabled,
        inboundTimeStart,
        inboundTimeEnd,
        inboundAllowedStart: inboundTimeStart,
        inboundAllowedEnd: inboundTimeEnd,
        outboundTimingEnabled,
        outboundTimeStart: allowedTimeStart,
        outboundTimeEnd: allowedTimeEnd,
        outboundAllowedStart: allowedTimeStart,
        outboundAllowedEnd: allowedTimeEnd,
        allowedTimeWindowStart: allowedTimeStart,
        allowedTimeWindowEnd: allowedTimeEnd,
        silenceHangupSeconds,
        totalCallTimeoutSeconds,
        retryFrequency,
        retryReasons,
        inboundSettings,
        outboundSettings,
        // May 29, 2026: Include industry context
        selectedIndustry: selectedIndustry || null,
        systemPrompt: systemPrompt ? systemPrompt.trim() : "",
        // also patch top-level fields via notes for backward compat
        _patchFields: {
          name: agentName.trim(),
          agentType: agentType || "general",
          services: `${agentRole} - ${agentGoal}`,
        },
      });
      toast.success("Agent updated successfully!");
      navigate(`/agents/${agentId}`);
    } catch (error) {
      console.error("Failed to update agent:", error);
      if (error.response?.data?.errors) {
        toast.error(
          `Validation error: ${error.response.data.errors.map((e) => e.msg).join(", ")}`,
        );
      } else {
        toast.error(error.response?.data?.message || "Failed to update agent");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loadingAgent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading agent...</p>
        </div>
      </div>
    );
  }

  const currentVoiceOptions =
    voiceOptionsMap[language] || SMALLEST_FALLBACK_VOICES;
  const assignablePhoneOptions = phoneOptions.filter((phone) => {
    const assignedId =
      typeof phone.assignedAgentId === "object"
        ? phone.assignedAgentId?._id
        : phone.assignedAgentId;
    return !assignedId || String(assignedId) === String(agentId);
  });

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(`/agents/${agentId}`)}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Agent Details</span>
          </button>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Edit Agent
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Update your agent's configuration
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/knowledge/agent/${agentId}`)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <BookOpen className="w-5 h-5" />
              <span>Edit Agent Knowledge Base</span>
            </button>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Agent Name */}
          <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Agent Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder="Sales Assistant"
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition"
              required
            />
          </div>

          {/* Company Name */}
          <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Company Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Karmiq AI"
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition"
              required
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              The agent introduces itself as &ldquo;[Agent Name] from [Company
              Name]&rdquo; on every call.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                  Caller Name (optional)
                </label>
                <input
                  type="text"
                  value={callerName}
                  onChange={(e) => setCallerName(e.target.value)}
                  placeholder="Who this conversation is with"
                  className="w-full px-3 py-2.5 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                  Calling From (optional)
                </label>
                <input
                  type="text"
                  value={callerFrom}
                  onChange={(e) => setCallerFrom(e.target.value)}
                  placeholder="Location, company, or source"
                  className="w-full px-3 py-2.5 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                  Purpose Of Call (optional)
                </label>
                <input
                  type="text"
                  value={callPurpose}
                  onChange={(e) => setCallPurpose(e.target.value)}
                  placeholder="Why this call is happening"
                  className="w-full px-3 py-2.5 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition text-sm"
                />
              </div>
            </div>
          </div>

          {/* Role & Goal */}
          <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Agent Role <span className="text-red-400">*</span>
              </label>
              <select
                value={agentRole}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                required
              >
                <option value="">Select a role</option>
                {ROLE_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Changing the role auto-fills recommended defaults for tone, call
                type, and more.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Agent Goal
              </label>
              <textarea
                value={agentGoal}
                onChange={(e) => handleGoalChange(e.target.value)}
                placeholder="What should the AI accomplish during calls?"
                rows={3}
                className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
              />
              {goalAutoFilled && agentGoal && (
                <p className="text-xs text-blue-500 mt-1 flex items-center gap-1">
                  <span>✨</span>
                  <span>
                    Auto-filled based on role and company name. Edit freely.
                  </span>
                </p>
              )}
            </div>

            {/* May 29, 2026: Industry context */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Industry / Business Type{" "}
                  <span className="text-red-400">*</span>
                </label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                  required
                >
                  <option value="">Select an industry</option>
                  {industryOptions.map((ind) => (
                    <option key={ind.value} value={ind.value}>
                      {ind.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Helps customize prompts and call flows for your industry.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Assign Phone Number (Optional)
              </label>
              <select
                value={selectedPhoneNumberId}
                onChange={(e) => setSelectedPhoneNumberId(e.target.value)}
                disabled={loadingPhoneNumbers}
                className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition disabled:opacity-60"
              >
                <option value="">None (Unassigned)</option>
                {phoneOptions.map((phone) => {
                  const assignedId =
                    typeof phone.assignedAgentId === "object"
                      ? phone.assignedAgentId?._id
                      : phone.assignedAgentId;
                  const isCurrentAgent =
                    String(assignedId || "") === String(agentId);
                  const agentName =
                    typeof phone.assignedAgentId === "object" &&
                    phone.assignedAgentId?.name
                      ? phone.assignedAgentId.name
                      : "another agent";
                  return (
                    <option key={phone._id} value={phone._id}>
                      {phone.phoneNumber || phone.number}
                      {assignedId
                        ? isCurrentAgent
                          ? " (currently assigned to this agent)"
                          : ` (currently assigned to ${agentName})`
                        : " (unassigned)"}
                    </option>
                  );
                })}
              </select>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                One number per agent. Reassigning a number already in use will
                automatically transfer it to this agent.
              </p>
            </div>
          </div>

          {/* Voice Settings */}
          <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Voice Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Voice <span className="text-red-400">*</span>
                </label>
                <select
                  value={voiceId}
                  onChange={(e) => {
                    stopPreview();
                    setIsPreviewLoading(false);
                    setVoiceId(e.target.value);
                    setVoiceIdError(""); // Clear error when selection changes
                  }}
                  className={`w-full px-4 py-3 bg-white dark:bg-gray-900/50 border rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition ${voiceIdError ? "border-red-500 dark:border-red-500" : "border-gray-300 dark:border-gray-700"}`}
                  required
                >
                  {currentVoiceOptions.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
                {voiceIdError && (
                  <div className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {voiceIdError}
                  </div>
                )}
                <div className="mt-3 flex items-center justify-between gap-3 p-2 rounded-lg bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Preview Voice
                  </div>
                  <button
                    type="button"
                    onClick={handleVoicePreviewToggle}
                    disabled={!voiceId || isPreviewLoading}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-200 dark:bg-[#1e2130] hover:bg-gray-300 dark:hover:bg-[#2a2f45] text-gray-800 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {isPreviewLoading ? (
                      <span className="w-3.5 h-3.5 border-2 border-gray-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <span className="text-xs leading-none">
                        {isPreviewPlaying ? "⏸" : "▶"}
                      </span>
                    )}
                    <span className="text-xs font-medium">Preview</span>
                  </button>
                </div>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  {PREVIEW_TEXT_BY_LANGUAGE[language] ||
                    PREVIEW_TEXT_BY_LANGUAGE["en-IN"]}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Language <span className="text-red-400">*</span>
                </label>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                  required
                >
                  {getAvailableLanguages().map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prompt Tone
              </label>
              <select
                value={promptTone}
                onChange={(e) => setPromptTone(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
              >
                <option value="">Select tone</option>
                {PROMPT_TONES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Opening Line
              </label>
              <input
                type="text"
                value={openingLine}
                onChange={(e) => {
                  setOpeningLine(e.target.value);
                  setIsOpeningLineCustom(e.target.value.trim() !== "");
                }}
                placeholder={
                  callType === "Outbound"
                    ? "e.g. Hi! I'm calling from {company}. Is now a good time?"
                    : "e.g. Hi! Thanks for calling. How can I help you today?"
                }
                className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>
          </div>

          {/* Call Behavior */}
          <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Call Behavior
            </h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Call Type <span className="text-red-400">*</span>
              </label>
              <select
                value={callType}
                onChange={(e) => setCallType(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                required
              >
                {CALL_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
              <div>
                <div className="text-gray-900 dark:text-white font-medium">
                  Human Handoff
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Transfer calls to a human when needed
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHumanHandoff((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${humanHandoff ? "bg-cyan-500" : "bg-gray-600"}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${humanHandoff ? "translate-x-6" : "translate-x-1"}`}
                />
              </button>
            </div>

            {humanHandoff && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Forward Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  value={forwardNumber}
                  onChange={(e) => setForwardNumber(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>
            )}

            {/* Calling Hours Restrictions */}
            <div className="border-t border-gray-200 dark:border-gray-700 my-6 pt-6 space-y-5">
              <div>
                <h4 className="text-md font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <span>Calling Hours Restrictions</span>
                  <span className="text-xs font-normal text-gray-500 dark:text-gray-400">
                    (Asia/Kolkata Timezone)
                  </span>
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Restricts when this agent is allowed to make or receive calls.
                </p>
              </div>

              {/* Inbound calling hours */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div>
                    <div className="text-gray-900 dark:text-white font-medium">
                      Inbound Calling Hours
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Block inbound calls outside allowed hours
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInboundTimingEnabled((v) => !v)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${inboundTimingEnabled ? "bg-cyan-500" : "bg-gray-600"}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${inboundTimingEnabled ? "translate-x-6" : "translate-x-1"}`}
                    />
                  </button>
                </div>

                {inboundTimingEnabled && (
                  <div className="flex items-center gap-4 pl-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400 min-w-fit">
                      Allowed Inbound Window
                    </span>
                    <input
                      type="time"
                      value={inboundTimeStart}
                      onChange={(e) => setInboundTimeStart(e.target.value)}
                      className="px-3 py-2 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="time"
                      value={inboundTimeEnd}
                      onChange={(e) => setInboundTimeEnd(e.target.value)}
                      className="px-3 py-2 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                    />
                  </div>
                )}

                {/* Outbound calling hours */}
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div>
                    <div className="text-gray-900 dark:text-white font-medium">
                      Outbound Calling Hours
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Restrict outbound and scheduled calls to allowed hours
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOutboundTimingEnabled((v) => !v)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${outboundTimingEnabled ? "bg-cyan-500" : "bg-gray-600"}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${outboundTimingEnabled ? "translate-x-6" : "translate-x-1"}`}
                    />
                  </button>
                </div>

                {outboundTimingEnabled && (
                  <div className="flex items-center gap-4 pl-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400 min-w-fit">
                      Allowed Outbound Window
                    </span>
                    <input
                      type="time"
                      value={allowedTimeStart}
                      onChange={(e) => setAllowedTimeStart(e.target.value)}
                      className="px-3 py-2 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="time"
                      value={allowedTimeEnd}
                      onChange={(e) => setAllowedTimeEnd(e.target.value)}
                      className="px-3 py-2 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Call Management (commented out intentionally)
          <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-5">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Call Management</h3>
              <Info className="w-4 h-4 text-gray-400" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Hangup on User Silence</span>
                  <Info className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range" min="5" max="60"
                    value={silenceHangupSeconds}
                    onChange={(e) => setSilenceHangupSeconds(Number(e.target.value))}
                    className="flex-1 accent-violet-600"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200 w-8 text-right">{silenceHangupSeconds}s</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Call Timeout</span>
                  <Info className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range" min="30" max="1800" step="30"
                    value={totalCallTimeoutSeconds}
                    onChange={(e) => setTotalCallTimeoutSeconds(Number(e.target.value))}
                    className="flex-1 accent-violet-600"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200 w-10 text-right">{totalCallTimeoutSeconds}s</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-medium">Retry Frequency:</span> (select one)
              </p>
              <div className="flex gap-2 flex-wrap">
                {RETRY_FREQUENCY.map(f => (
                  <button
                    key={f} type="button" onClick={() => setRetryFrequency(f)}
                    className={`px-4 py-1.5 rounded-full text-sm border transition ${retryFrequency === f
                      ? 'bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-600 dark:text-white dark:border-violet-600'
                      : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 border-gray-400 dark:border-gray-600 hover:border-violet-500'}`}
                  >{f}</button>
                ))}
              </div>

              <p className="text-sm text-gray-700 dark:text-gray-300 pt-2">
                <span className="font-medium">Retry Reason:</span> (select as many)
              </p>
              <div className="flex flex-wrap gap-2">
                {RETRY_REASONS.map(r => (
                  <button
                    key={r} type="button" onClick={() => toggleReason(r)}
                    className={`px-4 py-1.5 rounded-full text-sm border transition ${retryReasons.includes(r)
                      ? 'bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-600 dark:text-white dark:border-violet-600'
                      : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 border-gray-400 dark:border-gray-600 hover:border-violet-500'}`}
                  >{r}</button>
                ))}
              </div>
            </div>
          </div>
          */}

          {/* Inbound Settings (commented out intentionally) */}
          {false && callType !== "Outbound" && (
            <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Inbound Settings
              </h3>

              {[
                {
                  label: "Intent Handling Rules",
                  field: "intentHandlingRules",
                  rows: 3,
                },
                { label: "FAQs", field: "faqs", rows: 3 },
                { label: "Call Flows", field: "callFlow", rows: 2 },
                {
                  label: "Escalation Logic",
                  field: "escalationLogic",
                  rows: 2,
                },
                {
                  label: "Rule Examples Editor",
                  field: "logicExamples",
                  rows: 4,
                },
              ].map(({ label, field, rows }) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {label}
                  </label>
                  <textarea
                    value={inboundSettings[field] || ""}
                    onChange={(e) =>
                      setInboundSettings((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }))
                    }
                    rows={rows}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                  />
                </div>
              ))}

              {/* Intents chips */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Intents
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {INTENTS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleListValue("intents", item)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                        inboundSettings.intents.includes(item)
                          ? "bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-600 dark:text-white dark:border-violet-600"
                          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 border-gray-400 dark:border-gray-700 hover:border-violet-500"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Entities chips */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Entities
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {ENTITIES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleListValue("entities", item)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                        inboundSettings.entities.includes(item)
                          ? "bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-600 dark:text-white dark:border-violet-600"
                          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 border-gray-400 dark:border-gray-700 hover:border-violet-500"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fallback Responses */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fallback Responses
                </label>
                <textarea
                  value={(inboundSettings.fallbackResponses || []).join("\n")}
                  onChange={(e) =>
                    setInboundSettings((prev) => ({
                      ...prev,
                      fallbackResponses: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                  rows={3}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>

              {/* Escalation Rules */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Escalation Rules
                </label>
                <textarea
                  value={(inboundSettings.escalationRules || []).join("\n")}
                  onChange={(e) =>
                    setInboundSettings((prev) => ({
                      ...prev,
                      escalationRules: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                  rows={3}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>

              {/* API Integrations chips */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  API Integrations
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {API_INTEGRATIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleListValue("apiIntegrations", item)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                        inboundSettings.apiIntegrations.includes(item)
                          ? "bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-600 dark:text-white dark:border-violet-600"
                          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 border-gray-400 dark:border-gray-700 hover:border-violet-500"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Direction Settings */}
          {(callType === "Inbound" || callType === "Both") && (
            <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Inbound Configuration
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 -mt-2">
                How the agent handles incoming calls.
              </p>
              {[
                {
                  label: "Intent Handling Rules",
                  field: "intentHandlingRules",
                  rows: 3,
                },
                { label: "FAQs", field: "faqs", rows: 3 },
                { label: "Call Flow", field: "callFlow", rows: 2 },
                {
                  label: "Escalation Logic",
                  field: "escalationLogic",
                  rows: 2,
                },
              ].map(({ label, field, rows }) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {label}
                  </label>
                  <textarea
                    value={inboundSettings[field] || ""}
                    onChange={(e) =>
                      setInboundSettings((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }))
                    }
                    rows={rows}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition resize-none"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fallback Responses{" "}
                  <span className="text-xs font-normal text-gray-400">
                    (one per line)
                  </span>
                </label>
                <textarea
                  value={(inboundSettings.fallbackResponses || []).join("\n")}
                  onChange={(e) =>
                    setInboundSettings((prev) => ({
                      ...prev,
                      fallbackResponses: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                  rows={2}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>
            </div>
          )}
          {(callType === "Outbound" || callType === "Both") && (
            <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Outbound Configuration
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 -mt-2">
                How the agent drives outgoing calls.
              </p>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Call Objective
                </label>
                <textarea
                  value={outboundSettings.callObjective}
                  onChange={(e) =>
                    setOutboundSettings((prev) => ({
                      ...prev,
                      callObjective: e.target.value,
                    }))
                  }
                  rows={2}
                  placeholder="e.g. Schedule a product demo with qualified leads"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Intro Script
                </label>
                <textarea
                  value={outboundSettings.introScript}
                  onChange={(e) =>
                    setOutboundSettings((prev) => ({
                      ...prev,
                      introScript: e.target.value,
                    }))
                  }
                  rows={3}
                  placeholder="How the agent opens the call — use {agentName} and {company} as placeholders"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Follow-up Questions
                </label>
                <div className="space-y-2">
                  {outboundSettings.followUpQuestions.map((q, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={q}
                        onChange={(e) => {
                          const updated = [
                            ...outboundSettings.followUpQuestions,
                          ];
                          updated[i] = e.target.value;
                          setOutboundSettings((prev) => ({
                            ...prev,
                            followUpQuestions: updated,
                          }));
                        }}
                        placeholder={`Question ${i + 1}`}
                        className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setOutboundSettings((prev) => ({
                            ...prev,
                            followUpQuestions: prev.followUpQuestions.filter(
                              (_, j) => j !== i,
                            ),
                          }))
                        }
                        className="text-red-400 hover:text-red-500 font-bold text-xl px-1 leading-none"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setOutboundSettings((prev) => ({
                        ...prev,
                        followUpQuestions: [...prev.followUpQuestions, ""],
                      }))
                    }
                    className="text-sm text-cyan-500 hover:text-cyan-400 hover:underline"
                  >
                    + Add question
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Closing Statement
                </label>
                <input
                  type="text"
                  value={outboundSettings.closingStatement}
                  onChange={(e) =>
                    setOutboundSettings((prev) => ({
                      ...prev,
                      closingStatement: e.target.value,
                    }))
                  }
                  placeholder="How to wrap up the call"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Objection Handling
                </label>
                <textarea
                  value={outboundSettings.objectionHandling}
                  onChange={(e) =>
                    setOutboundSettings((prev) => ({
                      ...prev,
                      objectionHandling: e.target.value,
                    }))
                  }
                  rows={3}
                  placeholder="How to respond when the person says no or pushes back"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition resize-none"
                />
              </div>
            </div>
          )}

          {/* Sales Agent — Contact Excel Upload
              Shown only for Outbound sales/lead roles so agent users can
              upload a contact sheet and start a campaign from the edit page. */}
          {(callType === "Outbound" || callType === "Both") &&
            (() => {
              const roleLower = (agentRole || "").toLowerCase();
              const isSalesRole =
                roleLower.includes("sales") ||
                roleLower.includes("outreach") ||
                roleLower.includes("lead") ||
                roleLower.includes("campaign");
              if (!isSalesRole) return null;

              const handleSalesExcelChange = async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setSalesExcelFile(file);
                setSalesExcelError("");
                setSalesExcelContacts([]);
                setSalesExcelUploading(true);
                try {
                  const fd = new FormData();
                  fd.append("file", file);
                  const res = await api.post("/api/calling/bulk/upload", fd, {
                    headers: { "Content-Type": "multipart/form-data" },
                  });
                  setSalesExcelContacts(res.data.contacts || []);
                } catch (err) {
                  setSalesExcelError(
                    err?.response?.data?.error ||
                      "Failed to parse Excel file. Check the format and try again.",
                  );
                  setSalesExcelFile(null);
                } finally {
                  setSalesExcelUploading(false);
                }
              };

              const handleStartCampaign = async () => {
                if (!salesExcelContacts.length) return;
                if (!salesCampaignName.trim()) {
                  toast.error("Please enter a campaign name");
                  return;
                }
                setSalesExcelUploading(true);
                try {
                  await api.post("/api/calling/bulk/start", {
                    campaignName: salesCampaignName.trim(),
                    agentId,
                    contacts: salesExcelContacts,
                  });
                  toast.success(
                    `Campaign "${salesCampaignName}" started — dialing ${salesExcelContacts.length} contacts.`,
                  );
                  setSalesExcelFile(null);
                  setSalesExcelContacts([]);
                  setSalesCampaignName("");
                } catch (err) {
                  toast.error(
                    err?.response?.data?.error || "Failed to start campaign.",
                  );
                } finally {
                  setSalesExcelUploading(false);
                }
              };

              return (
                <div className="bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800/60 space-y-4">
                  <div className="flex items-center gap-2 mb-1">
                    <FileSpreadsheet className="w-5 h-5 text-emerald-500" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Sales Contact Sheet
                    </h3>
                    <span className="ml-auto text-xs bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                      Outbound Sales
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Upload an Excel (.xlsx/.xls/.csv) file with your contact
                    list. The AI agent will use each contact's product interest
                    and requirements to personalize every call.
                  </p>

                  {/* Template hint */}
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded-lg p-3 text-xs text-emerald-800 dark:text-emerald-300">
                    <strong>Required columns:</strong> <code>name</code>,{" "}
                    <code>phone</code>
                    <br />
                    <strong>Optional (recommended for sales):</strong>{" "}
                    <code>product_interest</code>, <code>requirements</code>,{" "}
                    <code>budget</code>, <code>company</code>,{" "}
                    <code>language</code>
                  </div>

                  {/* File picker */}
                  <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl py-6 px-4 cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-500 transition">
                    <Upload className="w-7 h-7 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {salesExcelFile
                        ? salesExcelFile.name
                        : "Click to choose Excel / CSV file"}
                    </span>
                    <input
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      className="hidden"
                      onChange={handleSalesExcelChange}
                      disabled={salesExcelUploading}
                    />
                  </label>

                  {salesExcelError && (
                    <p className="text-sm text-red-500 dark:text-red-400">
                      {salesExcelError}
                    </p>
                  )}

                  {/* Contact preview table */}
                  {salesExcelContacts.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
                        <CheckCircle className="w-4 h-4" />
                        <span>
                          {salesExcelContacts.length} contacts parsed — preview
                          below
                        </span>
                      </div>
                      <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-gray-50 dark:bg-gray-900/60 text-gray-500 dark:text-gray-400">
                            <tr>
                              <th className="px-3 py-2">#</th>
                              <th className="px-3 py-2">Name</th>
                              <th className="px-3 py-2">Phone</th>
                              <th className="px-3 py-2">Details / Interest</th>
                            </tr>
                          </thead>
                          <tbody>
                            {salesExcelContacts.slice(0, 10).map((c, i) => (
                              <tr
                                key={i}
                                className="border-t border-gray-100 dark:border-gray-800"
                              >
                                <td className="px-3 py-2 text-gray-400">
                                  {i + 1}
                                </td>
                                <td className="px-3 py-2 text-gray-800 dark:text-gray-200 font-medium">
                                  {c.name}
                                </td>
                                <td className="px-3 py-2 text-gray-600 dark:text-gray-400">
                                  {c.phone}
                                </td>
                                <td className="px-3 py-2 text-gray-500 dark:text-gray-400 max-w-xs truncate">
                                  {c.details || "—"}
                                </td>
                              </tr>
                            ))}
                            {salesExcelContacts.length > 10 && (
                              <tr className="border-t border-gray-100 dark:border-gray-800">
                                <td
                                  colSpan={4}
                                  className="px-3 py-2 text-gray-400 text-center"
                                >
                                  +{salesExcelContacts.length - 10} more
                                  contacts
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>

                      {/* Campaign name + launch */}
                      <div className="flex gap-3 items-center pt-1">
                        <input
                          type="text"
                          value={salesCampaignName}
                          onChange={(e) => setSalesCampaignName(e.target.value)}
                          placeholder="Campaign name (e.g. June Sales Push)"
                          className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition text-sm"
                        />
                        <button
                          type="button"
                          onClick={handleStartCampaign}
                          disabled={
                            salesExcelUploading || !salesCampaignName.trim()
                          }
                          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition whitespace-nowrap"
                        >
                          {salesExcelUploading
                            ? "Starting…"
                            : `Start Campaign (${salesExcelContacts.length})`}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

          {/* Prompt Templates */}
          <div className="mt-8 bg-white dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700 space-y-4">
            <div className="mb-5">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                Prompt Templates
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Select a ready-to-use prompt template for your AI agent.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="prompt-template"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Template
                </label>

                <select
                  id="prompt-template"
                  value={selectedPromptTemplate}
                  onChange={(e) => handlePromptTemplateSelect(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition"
                >
                  <option value="">Choose a prompt template</option>

                  {Object.values(PROMPT_TEMPLATES).map((template) => (
                    <option key={template.id} value={template.id}>
                      {template.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Selected Template Prompt */}
              {selectedPromptTemplate &&
                PROMPT_TEMPLATES[selectedPromptTemplate] && (
                  <div className="space-y-4">
                    <div className="mb-3">
                      <label
                        htmlFor="selected-prompt-template"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        {PROMPT_TEMPLATES[selectedPromptTemplate].name} Prompt
                      </label>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        You can edit this prompt before saving the agent.
                      </p>
                    </div>

                    <textarea
                      id="selected-prompt-template"
                      value={systemPrompt}
                      onChange={(e) => {
                        setSystemPrompt(e.target.value);
                        setIsSystemPromptCustom(true);
                      }}
                      rows={18}
                      className="w-full px-4 py-3 bg-white dark:bg-gray-900/50 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyan-500 transition resize-none"
                      placeholder="Your selected prompt template will appear here..."
                    />
                  </div>
                )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
            {/* Delete — left side */}
            <button
              type="button"
              onClick={handleDeleteAgent}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-lg transition disabled:opacity-50 w-full sm:w-auto"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Agent</span>
            </button>
            {/* Cancel + Save — right side */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigate(`/agents/${agentId}`)}
                disabled={loading}
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg transition disabled:opacity-50 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:shadow-xl hover:shadow-cyan-500/30 transition disabled:opacity-50 font-medium w-full sm:w-auto"
              >
                <Save className="w-4 h-4" />
                <span>{loading ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Role defaults toast */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full shadow-lg z-50">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
