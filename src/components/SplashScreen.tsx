import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Language } from "../types";

interface SplashScreenProps {
  onComplete: () => void;
  currentLanguage: Language;
}

const greetings = [
  { text: "नमस्ते", lang: "Hindi" },
  { text: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi" },
  { text: "வணக்கம்", lang: "Tamil" },
  { text: "నమస్కారం", lang: "Telugu" },
  { text: "નમસ્તે", lang: "Gujarati" },
  { text: "নমস্কার", lang: "Bengali" },
  { text: "ನಮಸ್ಕಾರ", lang: "Kannada" },
  { text: "नमस्कार", lang: "Marathi" },
  { text: "Namaste", lang: "English" }
];

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, currentLanguage }) => {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  // Speed up greetings rotation to cover all before fade-out
  useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 220);

    // After 2.5 seconds, start the exit animation
    const timeout = setTimeout(() => {
      setIsExiting(true);
      // Wait for fade out animation to finish (approx 500ms)
      setTimeout(() => {
        onComplete();
      }, 550);
    }, 2600);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-emerald-950 text-white select-none overflow-hidden"
          id="kisanmitra-splash-screen"
        >
          {/* Subtle Ambient Radial Light Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.15)_0%,transparent_70%)] pointer-events-none" />

          {/* Animated Wheat Stalk Backdrops */}
          <div className="absolute top-0 left-0 text-[180px] text-emerald-900/10 -rotate-12 pointer-events-none select-none">🌾</div>
          <div className="absolute bottom-0 right-0 text-[180px] text-emerald-900/10 rotate-12 pointer-events-none select-none">🚜</div>

          <div className="flex flex-col items-center text-center max-w-sm px-6 relative z-10">
            {/* Logo Wrapper with Scale & Floating animation */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ 
                scale: [0.3, 1.1, 1], 
                opacity: 1,
                y: [0, -8, 0]
              }}
              transition={{ 
                scale: { duration: 0.8, ease: "easeOut" },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
              }}
              className="w-40 h-40 mb-8 filter drop-shadow-[0_10px_15px_rgba(4,120,87,0.4)]"
            >
              {/* inline high contrast farmers vector icon */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
                <circle cx="256" cy="256" r="240" fill="#065f46" stroke="#10b981" stroke-width="8" />
                <circle cx="256" cy="256" r="220" fill="none" stroke="#34d399" stroke-width="2" stroke-opacity="0.3" />
                
                {/* Tractor (Amber/Golden Yellow) */}
                <g transform="translate(140, 220) scale(0.45)" fill="#fbbf24">
                  <path d="M120,280 L220,280 L220,220 L300,220 L300,160 L380,160 L380,120 L400,120 L400,80 L430,80 L430,120 L460,120 L460,280 L520,280 L520,380 L440,380 A80,80 0 1,1 280,380 L200,380 A60,60 0 1,1 80,380 L40,380 L40,320 L120,280 Z" />
                  <rect x="250" y="60" width="16" height="100" />
                  <path d="M240,60 L276,60 L286,40 L230,40 Z" />
                  <circle cx="360" cy="380" r="80" fill="#1e293b" stroke="#fbbf24" stroke-width="14" />
                  <circle cx="360" cy="380" r="30" fill="#fbbf24" />
                  <circle cx="140" cy="380" r="60" fill="#1e293b" stroke="#fbbf24" stroke-width="12" />
                  <circle cx="140" cy="380" r="20" fill="#fbbf24" />
                  <rect x="316" y="176" width="50" height="40" fill="#065f46" rx="4" />
                </g>

                {/* Golden Wheat Stalk */}
                <g fill="#fbbf24" transform="translate(320, 100) scale(0.9)">
                  <path d="M10,250 Q-20,130 30,10" fill="none" stroke="#fbbf24" stroke-width="6" stroke-linecap="round" />
                  <path d="M30,10 C20,0 15,15 22,25 C30,35 40,20 30,10" />
                  <path d="M15,40 C5,30 3,45 10,55 C17,65 25,50 15,40" />
                  <path d="M38,35 C48,25 50,40 43,50 C36,60 28,45 38,35" />
                  <path d="M5,80 C-5,70 -7,85 0,95 C7,105 15,90 5,80" />
                  <path d="M30,75 C40,65 42,80 35,90 C28,100 20,85 30,75" />
                  <path d="M-3,120 C-13,110 -15,125 -8,135 C-1,145 7,130 -3,120" />
                  <path d="M22,115 C32,105 34,120 27,130 C20,140 12,125 22,115" />
                  <path d="M-10,160 C-20,150 -22,165 -15,175 C-8,185 0,170 -10,160" />
                  <path d="M14,155 C24,145 26,160 19,170 C12,180 4,165 14,155" />
                </g>
              </svg>
            </motion.div>

            {/* App Title */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-1.5"
            >
              <h1 className="text-3xl font-black tracking-widest text-white drop-shadow-sm font-sans">
                KISAN<span className="text-amber-400">MITRA</span>
              </h1>
              <p className="text-amber-300 text-xs font-black tracking-widest uppercase">
                {currentLanguage === "hi" ? "किसान का सच्चा साथी" : "Farmer's Trusted Companion"}
              </p>
            </motion.div>

            {/* Rotating Multilingual Greeting Box */}
            <div className="h-16 flex items-center justify-center mt-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={greetingIndex}
                  initial={{ y: 12, opacity: 0, filter: "blur(3px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -12, opacity: 0, filter: "blur(3px)" }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-2xl sm:text-3xl font-black text-white font-sans drop-shadow-md">
                    {greetings[greetingIndex].text}
                  </span>
                  <span className="text-[9px] font-bold text-emerald-300/80 uppercase tracking-widest mt-1">
                    {greetings[greetingIndex].lang}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle high contrast bottom progress loop */}
            <div className="w-40 bg-emerald-900/60 h-1 rounded-full overflow-hidden mt-8 relative border border-emerald-800">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
