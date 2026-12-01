/**
 * Sample business data for the StillAxis chatbot demo.
 * EVERYTHING here is fictional sample data. The chatbot only answers from this file,
 * which shows how a real client's approved information would be configured.
 */
export type DemoLang = "en" | "hi" | "mr";

export const demoLanguages: { id: DemoLang; label: string; beta?: boolean }[] = [
  { id: "en", label: "English" },
  { id: "hi", label: "हिंदी", beta: true },
  { id: "mr", label: "मराठी", beta: true },
];

export const demoBusiness = {
  name: "Bright Path Academy",
  note: "Fictional sample business used only for this demo.",
  courses: [
    {
      id: "foundation",
      name: "Foundation Maths & Science (Class 8-10)",
      duration: "10 months",
      fee: "₹18,000",
      batches: "Mon-Fri, 5:00-6:30 PM",
    },
    {
      id: "boosters",
      name: "Science Boosters (Class 11-12)",
      duration: "12 months",
      fee: "₹32,000",
      batches: "Mon-Sat, 7:00-9:00 AM",
    },
    {
      id: "english",
      name: "Spoken English & Communication",
      duration: "3 months",
      fee: "₹6,500",
      batches: "Tue, Thu, Sat, 6:00-7:00 PM",
    },
    {
      id: "excel",
      name: "Computer Basics & Excel",
      duration: "2 months",
      fee: "₹4,500",
      batches: "Sat-Sun, 10:00 AM-12:00 PM",
    },
  ],
  admission: [
    "Send an inquiry or visit the front desk",
    "Attend a free demo class",
    "Submit documents and pay the fee",
    "Get your batch allocation",
  ],
  documents: ["Previous marksheet", "ID proof", "Passport-size photo"],
  demoClass: "The first demo class is free.",
  contact: {
    phone: "+91 00000 00000 (sample)",
    email: "frontdesk@brightpath.example",
    hours: "Mon-Sat, 9:00 AM-7:00 PM",
    address: "Sample Road, Pune (sample address)",
  },
} as const;

export type DemoCourseId = (typeof demoBusiness.courses)[number]["id"];
export const demoCourseIds = demoBusiness.courses.map((c) => c.id) as [
  DemoCourseId,
  ...DemoCourseId[],
];

type UiText = {
  welcome: string;
  placeholder: string;
  chips: string[];
  leaveDetails: string;
  talkHuman: string;
  handoverTitle: string;
  handoverText: string;
  formTitle: string;
  name: string;
  phone: string;
  course: string;
  callback: string;
  submit: string;
  success: string;
  invalidPhone: string;
  invalidName: string;
  typing: string;
};

export const demoUi: Record<DemoLang, UiText> = {
  en: {
    welcome:
      "Hello! I'm the AI assistant for Bright Path Academy. Ask me about courses, fees, batch timings or admission.",
    placeholder: "Type your question...",
    chips: [
      "What courses do you offer?",
      "What are the fees?",
      "Batch timings?",
      "How do I get admission?",
    ],
    leaveDetails: "Leave my details",
    talkHuman: "Talk to a human",
    handoverTitle: "Handing over to the team",
    handoverText:
      "In a live setup this opens a chat or call with your staff. For this demo, the sample front desk is:",
    formTitle: "Share your details",
    name: "Student / parent name",
    phone: "Mobile number",
    course: "Interested course",
    callback: "Preferred callback time (optional)",
    submit: "Submit inquiry",
    success: "Inquiry captured (demo)",
    invalidPhone: "Enter a valid 10-digit mobile number",
    invalidName: "Please enter a name",
    typing: "Assistant is typing",
  },
  hi: {
    welcome:
      "नमस्ते! मैं ब्राइट पाथ एकेडमी का AI सहायक हूँ। कोर्स, फीस, बैच के समय या एडमिशन के बारे में पूछिए।",
    placeholder: "अपना सवाल लिखें...",
    chips: [
      "कौन-कौन से कोर्स हैं?",
      "फीस कितनी है?",
      "बैच का समय क्या है?",
      "एडमिशन कैसे लें?",
    ],
    leaveDetails: "मेरी जानकारी दें",
    talkHuman: "किसी व्यक्ति से बात करें",
    handoverTitle: "टीम को जोड़ा जा रहा है",
    handoverText:
      "असल सेटअप में यह आपके स्टाफ के साथ चैट या कॉल खोलता है। इस डेमो के लिए सैंपल फ्रंट डेस्क:",
    formTitle: "अपनी जानकारी दें",
    name: "विद्यार्थी / अभिभावक का नाम",
    phone: "मोबाइल नंबर",
    course: "रुचि का कोर्स",
    callback: "कॉल के लिए पसंदीदा समय (वैकल्पिक)",
    submit: "पूछताछ भेजें",
    success: "पूछताछ दर्ज हुई (डेमो)",
    invalidPhone: "सही 10 अंकों का मोबाइल नंबर लिखें",
    invalidName: "कृपया नाम लिखें",
    typing: "सहायक लिख रहा है",
  },
  mr: {
    welcome:
      "नमस्कार! मी ब्राइट पाथ अकॅडमीचा AI सहाय्यक आहे. अभ्यासक्रम, फी, बॅचच्या वेळा किंवा प्रवेशाबद्दल मला विचारा.",
    placeholder: "तुमचा प्रश्न लिहा...",
    chips: [
      "कोणते अभ्यासक्रम आहेत?",
      "फी किती आहे?",
      "बॅचच्या वेळा काय आहेत?",
      "प्रवेश कसा घ्यायचा?",
    ],
    leaveDetails: "माझी माहिती द्या",
    talkHuman: "माणसाशी बोला",
    handoverTitle: "टीमकडे जोडत आहे",
    handoverText:
      "प्रत्यक्ष सेटअपमध्ये हे तुमच्या स्टाफसोबत चॅट किंवा कॉल उघडते. या डेमोसाठी नमुना फ्रंट डेस्क:",
    formTitle: "तुमची माहिती द्या",
    name: "विद्यार्थी / पालकाचे नाव",
    phone: "मोबाइल नंबर",
    course: "आवडीचा अभ्यासक्रम",
    callback: "कॉलसाठी सोयीची वेळ (ऐच्छिक)",
    submit: "चौकशी पाठवा",
    success: "चौकशी नोंदवली (डेमो)",
    invalidPhone: "योग्य १० अंकी मोबाइल नंबर लिहा",
    invalidName: "कृपया नाव लिहा",
    typing: "सहाय्यक लिहित आहे",
  },
};
