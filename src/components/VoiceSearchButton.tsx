import React, { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { Language } from "../types";

interface VoiceSearchButtonProps {
  currentLanguage: Language;
  onTranscript: (text: string) => void;
  className?: string;
  id?: string;
}

export const VoiceSearchButton: React.FC<VoiceSearchButtonProps> = ({
  currentLanguage,
  onTranscript,
  className = "",
  id = "voice-search-btn",
}) => {
  const [isListening, setIsListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const getLanguageLocale = (lang: Language): string => {
    switch (lang) {
      case "hi": return "hi-IN";
      case "pa": return "pa-IN";
      case "mr": return "mr-IN";
      case "te": return "te-IN";
      case "ta": return "ta-IN";
      case "bn": return "bn-IN";
      case "gu": return "gu-IN";
      case "kn": return "kn-IN";
      case "ml": return "ml-IN";
      default: return "en-IN";
    }
  };

  const getListeningText = (lang: Language): string => {
    switch (lang) {
      case "hi": return "सुन रहे हैं... बोलिए";
      case "pa": return "ਸੁਣ ਰਹੇ ਹਾਂ... ਬੋਲੋ";
      case "mr": return "ऐकत आहे... बोला";
      case "te": return "వింటున్నాము... మాట్లాడండి";
      case "ta": return "கேட்கிறது... பேசுங்கள்";
      case "bn": return "শুনছি... বলুন";
      case "gu": return "સાંભળી રહ્યા છીએ... બોલો";
      case "kn": return "ಕೇಳುತ್ತಿದ್ದೇವೆ... ಮಾತನಾಡಿ";
      case "ml": return "കേൾക്കുന്നു... സംസാരിക്കൂ";
      default: return "Listening... Speak now";
    }
  };

  const getNotSupportedText = (lang: Language): string => {
    switch (lang) {
      case "hi": return "आपका ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता है।";
      case "pa": return "ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ ਵੌਇਸ ਇਨਪੁਟ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ।";
      case "mr": return "तुमचा ब्राउझर व्हॉईस इनपुटला सपोर्ट करत नाही.";
      default: return "Browser speech recognition is not supported.";
    }
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorMessage(getNotSupportedText(currentLanguage));
      alert(getNotSupportedText(currentLanguage));
      return;
    }

    try {
      setErrorMessage("");
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = getLanguageLocale(currentLanguage);

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript.trim()) {
          onTranscript(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition notice:", event.error);
        if (event.error === "not-allowed") {
          setErrorMessage("Microphone access denied. Please allow microphone permissions in browser.");
        } else if (event.error !== "no-speech") {
          setErrorMessage(`Mic notice: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error("Speech recognition start failed:", err);
      setIsListening(false);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={toggleListening}
        className={`relative p-2 rounded-xl transition duration-300 flex items-center justify-center cursor-pointer select-none ${
          isListening
            ? "bg-red-500 text-white shadow-lg shadow-red-500/40 ring-4 ring-red-300 animate-pulse scale-110"
            : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200"
        } ${className}`}
        title={isListening ? "Stop listening" : getListeningText(currentLanguage)}
        id={id}
      >
        {isListening ? (
          <div className="flex items-center space-x-1">
            <Volume2 className="h-4 w-4 animate-bounce" />
            <span className="text-[10px] font-black uppercase tracking-wider hidden sm:inline px-1">
              {getListeningText(currentLanguage)}
            </span>
          </div>
        ) : (
          <Mic className="h-4 w-4 text-emerald-700" />
        )}
      </button>

      {/* Pulsing indicator ring when listening */}
      {isListening && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
      )}

      {errorMessage && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-stone-900 text-white text-[9px] p-2 rounded-lg shadow-xl z-50 text-center font-semibold border border-stone-700">
          {errorMessage}
        </div>
      )}
    </div>
  );
};
