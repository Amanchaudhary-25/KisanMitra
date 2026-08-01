import React, { useState, useRef, useEffect } from "react";
import { Language, Listing, Message } from "../types";
import { translations } from "../translations";
import { Send, Bot, Sparkles, AlertCircle, RefreshCw, MessageSquare, Mic, X, Minimize2, Check, HelpCircle } from "lucide-react";

interface AiAssistantProps {
  currentLanguage: Language;
  listings: Listing[];
  theme: "light" | "black" | "eyesight";
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  currentLanguage,
  listings,
  theme,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: getWelcomeMessage(currentLanguage),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError(currentLanguage === "hi" 
        ? "आपका ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता है।" 
        : "Your browser does not support voice input.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      
      let locale = "en-IN";
      if (currentLanguage === "hi") locale = "hi-IN";
      else if (currentLanguage === "pa") locale = "pa-IN";
      else if (currentLanguage === "mr") locale = "mr-IN";
      else if (currentLanguage === "te") locale = "te-IN";
      else if (currentLanguage === "ta") locale = "ta-IN";
      else if (currentLanguage === "bn") locale = "bn-IN";
      else if (currentLanguage === "gu") locale = "gu-IN";
      else if (currentLanguage === "kn") locale = "kn-IN";
      else if (currentLanguage === "ml") locale = "ml-IN";
      
      recognition.lang = locale;

      recognition.onstart = () => {
        setIsListening(true);
        setError("");
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join("");
        setInputValue(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        if (event.error !== "no-speech") {
          setError(currentLanguage === "hi"
            ? "माइक सुनने में असमर्थ रहा। कृपया पुनः प्रयास करें।"
            : `Speech recognition error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error(err);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  // Scroll to bottom when messages change or panel is opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [messages, loading, isOpen]);

  // Handle welcome message change on language swap
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === "welcome") {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: getWelcomeMessage(currentLanguage),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
  }, [currentLanguage]);

  function getWelcomeMessage(lang: Language): string {
    switch (lang) {
      case "hi":
        return "नमस्ते किसान भाई! मैं हूँ आपका 'किसानमित्र एआई सहायक'। मैं आपकी क्षेत्रीय भाषा समझ सकता हूँ। आप मुझसे खेती की सलाह, खाद-पानी, कीटनाशक नियंत्रण या इस मंच पर उपलब्ध ट्रैक्टर, मज़दूर या थ्रेशर ढूँढने में मदद ले सकते हैं। आज मैं आपकी क्या सेवा करूँ?";
      case "pa":
        return "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਿਸਾਨ ਵੀਰੋ! ਮੈਂ ਹਾਂ ਤੁਹਾਡਾ 'ਕਿਸਾਨਮਿੱਤਰ ਏਆਈ ਸਹਾਇਕ'। ਮੈਂ ਤੁਹਾਡੀ ਖੇਤਰੀ ਭਾਸ਼ਾ ਸਮਝ ਸਕਦਾ ਹਾਂ। ਤੁਸੀਂ ਮੇਰੇ ਕੋਲੋਂ ਖੇਤੀਬਾੜੀ ਸਲਾਹ, ਖਾਦ-ਪਾਣੀ, ਕੀੜੇਮਾਰ ਕੰਟਰੋਲ ਜਾਂ ਮਸ਼ੀਨਰੀ (ਟਰੈਕਟਰ, ਥਰੈਸ਼ਰ, ਲੇਬਰ) ਲੱਭਣ ਵਿੱਚ ਮਦਦ ਲੈ ਸਕਦੇ ਹੋ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਸੇਵਾ ਕਰਾਂ?";
      case "mr":
        return "नमस्कार शेतकरी बंधूंनो! मी आहे तुमचा 'किसानमित्र एआय सहाय्यक'। मी तुमची प्रादेशिक भाषा समजू शकतो। तुम्ही माझ्याकडे शेतीचा सल्ला, खत-पाणी, कीटक नियंत्रण किंवा ट्रॅक्टर, मळणी यंत्र, शेतमजूर शोधण्यासाठी मदत मागू शकता। आज मी आपली काय सेवा करू?";
      case "te":
        return "నమస్కారం రైతు సోదరులారా! నేను మీ 'కిసాన్ మిత్ర AI సహాయకుడు'। నేను మీ ప్రాంతీయ భాషను అర్థం చేసుకోగలను। మీరు నన్ను వ్యవసాయ సలాహాలు, తెగుళ్ల నివారణ లేదా ఈ ప్లాట్‌ఫామ్‌లో అందుబాటులో ఉన్న ట్రాక్టర్లు, కూలీలను కనుగొనడంలో సహాయం అడగవచ్చు। ఈరోజు మీకు ఎలా సహాయపడాలి?";
      case "ta":
        return "வணக்கம் விவசாய தோழர்களே! நான் தான் உங்கள் 'கிசான் மித்ரா AI உதவியாளர்'। உங்களது வட்டார மொழியை என்னால் புரிந்து கொள்ள முடியும்। விவசாய ஆலோசனைகள், பூச்சி கட்டுப்பாடு, அல்லது டிராக்டர், தொழிலாளர்களைக் கண்டறிய என்னிடம் கேட்கலாம்। இன்று நான் உங்களுக்கு எப்படி உதவட்டும்?";
      case "bn":
        return "নমস্কার চাষী ভাইরা! আমি আপনার 'কিষাণমিত্র এআই সহায়ক'। আমি আপনার আঞ্চলিক ভাষা understand করতে পারি। আপনি আমার কাছ থেকে চাষের পরামর্শ, সার-সেচ, পোকা দমন বা ট্র্যাক্টর, থ্রেশার ও শ্রমিক খুঁজে দিতে সাহায্য চাইতে পারেন। আজ আপনাকে কীভাবে সাহায্য করতে পারি?";
      case "gu":
        return "નમસ્તે ખેડૂત મિત્રો! હું છું તમારો 'કિસાનમિત્ર AI સહાયક'। હું તમારી માતૃભાષા સમજી શકું છું। તમે મારી પાસે ખેતીની સલાહ, ખાતર-પાણી, જંતુનાશક દવાઓ અથવા ટ્રેક્ટર, મજૂર શોધવા માટે મદદ માંગી શકો છો। આજે હું તમને શું મદદ કરું?";
      case "kn":
        return "ನಮಸ್ಕಾರ ರೈತ ಬಾಂಧವರೇ! ನಾನು ನಿಮ್ಮ 'ಕಿಸಾನ್ ಮಿತ್ರ AI ಸಹಾಯಕ'। ನಾನು ನಿಮ್ಮ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬಲ್ಲೆ। ನೀವು ನನ್ನನ್ನು ಕೃಷಿ ಸಲಹೆ, ಗೊಬ್ಬರ-ನೀರು, ಕೀಟ ನಿಯಂತ್ರಣ ಅಥವಾ ಟ್ರ್ಯಾಕ್ಟರ್, ಕಾರ್ಮಿಕರನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಕೇಳಬಹುದು। ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?";
      case "ml":
        return "നമസ്കാരം കർഷക സുഹൃത്തുക്കളെ! ഞാൻ നിങ്ങളുടെ 'കിസാൻ മിത്ര AI സഹായി' ആണ്। നിങ്ങളുടെ മാതൃഭാഷ എനിക്ക് മനസ്സിലാകും। കൃഷി ഉപദേശങ്ങൾ, വളപ്രയോഗം, കീടനയന്ത്രണം അല്ലെങ്കിൽ ട്രാക്ടർ, തൊഴിലാളികൾ എന്നിവരെ കണ്ടെത്താൻ എന്നോട് ചോദിക്കാം। ഇന്ന് ഞാൻ നിങ്ങൾക്ക് എന്താണ് ചെയ്യേണ്ടത്?";
      default:
        return "Namaste Kisan Bhai! I am your 'KisanMitra AI Assistant'. I understand your regional language. You can ask me for farming advice, crop defense, fertilizer guides, or help finding matching tractors, laborers, and threshers on this platform. How can I help you today?";
    }
  }

  const getQuickPrompts = (lang: Language) => {
    switch (lang) {
      case "hi":
        return [
          { label: "🌾 मेरे पास के मजदूर", prompt: "मेरे गाँव के पास काम के लिए उपलब्ध खेत मज़दूरों के बारे में बताओ।" },
          { label: "🚜 ट्रैक्टर जोताई की दरें", prompt: "मंच पर उपलब्ध ट्रैक्टरों की जोताई की प्रति घंटा किराया दरें क्या हैं?" },
          { label: "🐛 गेहूं की फसल में दीमक", prompt: "गेहूं की फसल में दीमक (termites) से बचाव के आसान और सस्ते उपाय बताइए।" }
        ];
      case "pa":
        return [
          { label: "🌾 ਮੇਰੇ ਪਿੰਡ ਦੇ ਮਜ਼ਦੂਰ", prompt: "ਮੇਰੇ ਪਿੰਡ ਦੇ ਨੇੜੇ ਉਪਲਬਧ ਖੇਤ ਮਜ਼ਦੂਰਾਂ ਬਾਰੇ ਦੱਸੋ।" },
          { label: "🚜 ਟਰੈਕਟਰ ਵਾਹਨ ਰੇਟ", prompt: "ਟਰੈਕਟਰਾਂ ਦੇ ਵਾਹਨ (tilling) ਦਾ ਪ੍ਰਤੀ ਘੰਟਾ ਕੀ ਕਿਰਾਇਆ ਚੱਲ ਰਿਹਾ ਹੈ?" },
          { label: "🌾 ਕੀੜਿਆਂ ਦਾ ਹੱਲ", prompt: "ਕਣਕ ਦੀ ਫਸਲ ਨੂੰ ਕੀੜਿਆਂ ਅਤੇ ਗੁਲਾਬੀ ਸੁੰਡੀ ਤੋਂ ਬਚਾਉਣ ਲਈ ਸਸਤੇ ਉਪਾਅ ਦੱਸੋ।" }
        ];
      case "mr":
        return [
          { label: "🌾 शेतमजूर उपलब्ध आहेत?", prompt: "माझ्या परिसरात कापणीसाठी शेतमजूर उपलब्ध आहेत का ते सांगा।" },
          { label: "🚜 ट्रॅक्टर नांगरणी दर", prompt: "प्लॅटफॉर्मवर उपलब्ध ट्रॅक्टरचे नांगरणीचे सरासरी दर किती आहेत?" },
          { label: "🐛 बोंडअळी नियंत्रण", prompt: "कपाशीवरील बोंडअळी (bollworm) नियंत्रणासाठी स्वस्त आणि प्रभावी उपाय सांगा।" }
        ];
      default:
        return [
          { label: "🌾 Find local labor", prompt: "Tell me about available farm labor groups near my location from the listed services." },
          { label: "🚜 Tractor tilling rate", prompt: "What are the average hourly rates for tractor services listed on the platform?" },
          { label: "🐛 Wheat crop pests", prompt: "What are effective organic or low-cost ways to control common pests in wheat crops?" }
        ];
    }
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setError("");
    const userMessage: Message = {
      id: "msg-" + Date.now(),
      role: "user",
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
          userLanguage: currentLanguage,
          listings: listings.map(l => ({
            id: l.id,
            title: l.title,
            category: l.category,
            provider: l.providerName,
            phone: l.providerPhone,
            rate: `₹${l.rate} per ${l.rateUnit}`,
            location: `${l.village}, ${l.district}, ${l.state}`,
            rating: `${l.rating} stars`
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with KisanMitra AI server.");
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: "msg-" + (Date.now() + 1),
        role: "assistant",
        content: data.reply || "I am sorry, I had some trouble understanding that. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Something went wrong. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  // Helper theme classes for Assistant Chatbox
  const styles = (() => {
    if (theme === "black") {
      return {
        bg: "bg-zinc-900 border-zinc-800 text-zinc-100",
        header: "bg-zinc-950 border-b border-zinc-800 text-white",
        bubbleUser: "bg-green-600 text-white",
        bubbleBot: "bg-zinc-800 text-zinc-100 border border-zinc-700",
        input: "bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:ring-green-500/20 focus:border-green-500",
        subBar: "bg-zinc-950 border-t border-zinc-800",
        floatingBtn: "bg-green-600 hover:bg-green-700 text-white border border-green-500/20 shadow-green-500/20",
        divider: "border-zinc-800",
        messageArea: "bg-zinc-900",
        quickPrompt: "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700",
        textColorSecondary: "text-zinc-400"
      };
    } else if (theme === "eyesight") {
      return {
        bg: "bg-[#fffcf7] border-amber-200 text-[#4a2e1b]",
        header: "bg-[#faf1e4] border-b border-amber-200 text-[#4a2e1b]",
        bubbleUser: "bg-amber-700 text-white",
        bubbleBot: "bg-amber-50 text-[#4a2e1b] border border-amber-200/80",
        input: "bg-[#fdfbf7] border-amber-200 text-[#4a2e1b] placeholder-amber-700/50 focus:ring-amber-500/20 focus:border-amber-500",
        subBar: "bg-[#faf1e4] border-t border-amber-200",
        floatingBtn: "bg-amber-700 hover:bg-amber-800 text-white border border-amber-600/20 shadow-amber-700/20",
        divider: "border-amber-200/50",
        messageArea: "bg-[#fffcf7]",
        quickPrompt: "bg-amber-100/50 hover:bg-amber-100 text-[#4a2e1b] border-amber-200",
        textColorSecondary: "text-amber-850"
      };
    } else {
      // Light Mode default
      return {
        bg: "bg-white border-stone-200 text-stone-900",
        header: "bg-gradient-to-r from-emerald-800 to-emerald-700 text-white",
        bubbleUser: "bg-emerald-600 text-white",
        bubbleBot: "bg-stone-50 text-stone-800 border border-stone-200",
        input: "bg-stone-50 border-stone-200 text-stone-800 placeholder-stone-400 focus:ring-emerald-500/20 focus:border-emerald-500",
        subBar: "bg-stone-50 border-t border-stone-200/50",
        floatingBtn: "bg-emerald-600 hover:bg-emerald-700 text-white border border-white/10 shadow-emerald-500/20",
        divider: "border-stone-100",
        messageArea: "bg-white",
        quickPrompt: "bg-stone-100/60 hover:bg-emerald-50 text-stone-700 border-stone-200 hover:border-emerald-200",
        textColorSecondary: "text-stone-500"
      };
    }
  })();

  return (
    <>
      {/* 1. FLOATING ACTION TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 flex items-center space-x-1.5 sm:space-x-2 py-3 px-3.5 sm:py-3.5 sm:px-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer font-extrabold text-xs tracking-wider uppercase ${styles.floatingBtn}`}
        id="ask-ai-floating-trigger"
      >
        <div className="relative">
          <Bot className="h-4.5 w-4.5 animate-pulse" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-amber-400 rounded-full border border-white"></span>
        </div>
        <span className="hidden sm:inline">{t("askExpert")}</span>
        <span className="inline sm:hidden">{currentLanguage === "hi" ? "एआई मित्र" : "Ask AI"}</span>
      </button>

      {/* 2. CHATBOX PANEL POPUP */}
      {isOpen && (
        <div
          className={`fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 w-full sm:w-[385px] h-full sm:h-[550px] z-50 rounded-none sm:rounded-3xl border-0 sm:border shadow-2xl overflow-hidden flex flex-col transition-all duration-300 animate-slide-up ${styles.bg}`}
          id="ask-ai-floating-panel"
        >
          {/* Header */}
          <div className={`px-4 py-3 flex items-center justify-between shadow-sm shrink-0 ${styles.header}`}>
            <div className="flex items-center space-x-2.5">
              <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                <Bot className="h-4.5 w-4.5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-black tracking-tight flex items-center">
                  <span>{t("askExpert")}</span>
                  <Sparkles className="h-3.5 w-3.5 ml-1 text-amber-300 fill-amber-300" />
                </h3>
                <p className="text-[9px] opacity-80 font-bold">
                  {currentLanguage === "hi" ? "कृषि मित्र सदैव आपके साथ" : "Your 24/7 Agri Companion"}
                </p>
              </div>
            </div>

            {/* Minimize / Close */}
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition cursor-pointer"
              title="Close Expert"
              id="close-floating-assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Window */}
          <div className={`flex-1 overflow-y-auto p-4 space-y-3.5 ${styles.messageArea}`}>
            
            {/* Context Notice */}
            <div className={`p-2.5 rounded-2xl text-[11px] leading-snug flex items-start space-x-2 border bg-emerald-50/10 border-emerald-500/10 ${styles.textColorSecondary}`}>
              <AlertCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                {currentLanguage === "hi"
                  ? "यह एआई फसल स्वास्थ्य, कीटनाशकों, स्थानीय खेत मजदूरों और आपके गाँव के पास ट्रैक्टर दरों पर आपकी मदद कर सकता है।"
                  : "This AI helps with fertilizer inputs, pest solutions, and local crop helper/labor groups."}
              </span>
            </div>

            {/* Conversation list */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-start space-x-1.5 max-w-[88%] ${
                  msg.role === "user" ? "ml-auto" : "mr-auto"
                }`}
              >
                {msg.role !== "user" && (
                  <div className="h-7 w-7 rounded-lg bg-emerald-700 flex items-center justify-center text-white text-[11px] font-black shadow shrink-0">
                    K
                  </div>
                )}
                <div className="space-y-0.5">
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? `${styles.bubbleUser} rounded-tr-none`
                        : `${styles.bubbleBot} rounded-tl-none`
                    }`}
                  >
                    {msg.content.split("\n").map((paragraph, index) => (
                      <p key={index} className={index > 0 ? "mt-1" : ""}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <p className="text-[8px] text-stone-400 px-1 font-semibold">
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}

            {/* Loader */}
            {loading && (
              <div className="flex items-center space-x-1.5 mr-auto max-w-[80%]">
                <div className="h-7 w-7 rounded-lg bg-emerald-700 flex items-center justify-center text-white text-[11px] font-black shadow shrink-0 animate-pulse">
                  K
                </div>
                <div className={`p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-1.5 ${styles.bubbleBot}`}>
                  <span className="flex space-x-1">
                    <span className="h-1.5 w-1.5 bg-stone-400 rounded-full animate-bounce"></span>
                    <span className="h-1.5 w-1.5 bg-stone-400 rounded-full animate-bounce delay-75"></span>
                    <span className="h-1.5 w-1.5 bg-stone-400 rounded-full animate-bounce delay-150"></span>
                  </span>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-800 text-[10px] p-2.5 rounded-2xl border border-red-200 flex flex-col space-y-1.5">
                <div className="flex items-start space-x-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-red-700 shrink-0 mt-0.5" />
                  <span className="leading-tight font-semibold">{error}</span>
                </div>
                <button
                  onClick={() => handleSend(messages[messages.length - 1]?.content || "")}
                  className="self-end px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-950 rounded-lg text-[9px] font-bold flex items-center space-x-1 transition"
                >
                  <RefreshCw className="h-2.5 w-2.5" />
                  <span>{currentLanguage === "hi" ? "पुनः प्रयास" : "Retry"}</span>
                </button>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick suggestions pills */}
          <div className={`px-3 py-2 flex flex-nowrap overflow-x-auto space-x-2 shrink-0 select-none no-scrollbar ${styles.subBar}`}>
            {getQuickPrompts(currentLanguage).map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qp.prompt)}
                disabled={loading}
                className={`px-3 py-1.5 rounded-full text-[10px] font-semibold whitespace-nowrap shadow-sm transition cursor-pointer ${styles.quickPrompt}`}
                id={`floating-qp-${idx}`}
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className={`p-3 flex items-center space-x-2 shrink-0 ${styles.subBar}`}>
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) {
                    handleSend(inputValue);
                  }
                }}
                placeholder={
                  isListening
                    ? currentLanguage === "hi"
                      ? "सुन रहा हूँ... बोलिए"
                      : "Listening... Speak now"
                    : currentLanguage === "hi"
                      ? "कृषि प्रश्न पूछें..."
                      : "Ask about sowing, tractors, labor..."
                }
                className={`w-full rounded-2xl py-2 pl-3.5 pr-8 text-xs font-semibold focus:outline-none focus:ring-2 transition ${styles.input} ${isListening ? "ring-2 ring-red-500/30 border-red-400" : ""}`}
                disabled={loading}
                id="floating-chat-input"
              />
              <button
                type="button"
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition duration-200 ${
                  isListening 
                    ? "text-red-500 hover:text-red-600 animate-pulse scale-125" 
                    : "text-stone-400 hover:text-emerald-700 hover:scale-110"
                }`}
                title={isListening ? "Stop Listening" : "Voice Input"}
                onClick={handleMicClick}
                id="floating-chat-mic"
              >
                <Mic className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim() || loading}
              className={`h-8 w-8 rounded-xl flex items-center justify-center text-white transition shadow ${
                inputValue.trim() && !loading
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-stone-300 cursor-not-allowed"
              }`}
              id="floating-chat-send"
            >
              <Send className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
