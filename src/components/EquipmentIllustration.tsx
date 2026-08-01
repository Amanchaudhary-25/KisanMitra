import React from "react";
import { ServiceCategory } from "../types";

interface Props {
  category: ServiceCategory;
  className?: string;
}

export function EquipmentIllustration({ category, className = "" }: Props) {
  // Common style variables for standard sizes
  const wrapperClass = `relative w-full h-full min-h-[176px] flex items-center justify-center overflow-hidden select-none ${className}`;

  // Embedded self-contained animation styles to guarantee they always work
  const animationsStyle = `
    @keyframes gear-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes gear-spin-reverse {
      0% { transform: rotate(360deg); }
      100% { transform: rotate(0deg); }
    }
    @keyframes bounce-subtle {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }
    @keyframes wheel-bounce {
      0%, 100% { transform: translateY(0) scaleY(1); }
      50% { transform: translateY(-3px) scaleY(0.97); }
    }
    @keyframes smoke-cloud {
      0% { transform: translate(0, 0) scale(0.6); opacity: 0; }
      20% { opacity: 0.8; }
      80% { opacity: 0.4; }
      100% { transform: translate(-8px, -18px) scale(1.4); opacity: 0; }
    }
    @keyframes plant-grow {
      0%, 100% { transform: scaleY(0.95) skewX(-2deg); }
      50% { transform: scaleY(1.05) skewX(2deg); }
    }
    @keyframes seed-drop {
      0% { transform: translateY(-8px); opacity: 0; }
      20% { opacity: 1; }
      100% { transform: translateY(14px); opacity: 0; }
    }
    @keyframes heart-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.18); }
    }
    @keyframes trowel-scrape {
      0%, 100% { transform: translate(-10px, 4px) rotate(-5deg); }
      50% { transform: translate(12px, -4px) rotate(5deg); }
    }
    @keyframes brush-stroke {
      0%, 100% { transform: translate(-15px, 0) rotate(0deg); }
      50% { transform: translate(15px, 0) rotate(8deg); }
    }
    @keyframes drip-drop {
      0% { transform: translateY(-5px); opacity: 0; }
      30% { opacity: 1; }
      100% { transform: translateY(16px); opacity: 0; }
    }
    @keyframes wrench-wiggle {
      0%, 100% { transform: rotate(-8deg); }
      50% { transform: rotate(12deg); }
    }
    @keyframes spark-glow {
      0%, 100% { transform: scale(0.8); opacity: 0.3; filter: drop-shadow(0 0 1px rgba(251,191,36,0.2)); }
      50% { transform: scale(1.1); opacity: 1; filter: drop-shadow(0 0 10px rgba(251,191,36,0.9)); }
    }
  `;

  const renderIllustration = () => {
    switch (category) {
      case "tractor":
        return (
          <div className="w-full h-full bg-gradient-to-br from-emerald-800 to-emerald-950 flex flex-col justify-center items-center relative p-4">
            {/* Field rows background */}
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <path d="M-10 100 L500 200 M-10 130 L500 230 M-10 160 L500 260" stroke="#fff" strokeWidth="6" />
            </svg>
            
            <div style={{ animation: "wheel-bounce 2.2s infinite ease-in-out" }} className="relative w-28 h-20">
              {/* Smoke puffs */}
              <div style={{ animation: "smoke-cloud 1.2s infinite ease-out", transformOrigin: "bottom right" }} className="absolute left-[36px] top-[-8px] w-4 h-4 bg-stone-300 rounded-full" />
              <div style={{ animation: "smoke-cloud 1.2s infinite ease-out 0.4s", transformOrigin: "bottom right" }} className="absolute left-[36px] top-[-8px] w-3 h-3 bg-stone-400 rounded-full" />

              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Exhaust pipe */}
                <line x1="42" y1="28" x2="42" y2="10" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
                <path d="M42 10 Q45 8 47 10" stroke="#1f2937" strokeWidth="2.5" fill="none" />
                
                {/* Tractor Body */}
                <rect x="30" y="38" width="50" height="24" rx="4" fill="#ef4444" /> {/* Main engine block */}
                <path d="M72 38 L94 38 L94 56 L72 56 Z" fill="#ef4444" /> {/* Cab hood */}
                <rect x="32" y="44" width="18" height="12" fill="#1f2937" rx="1" /> {/* Radiator grill */}
                
                {/* Cabin structure */}
                <path d="M66 38 L54 18 L86 18 L80 38 Z" fill="none" stroke="#f3f4f6" strokeWidth="3.5" strokeLinejoin="round" />
                <rect x="58" y="22" width="20" height="12" fill="#93c5fd" opacity="0.65" /> {/* Cabin window */}
                <rect x="46" y="15" width="46" height="4" rx="1.5" fill="#f3f4f6" /> {/* Roof */}
                <line x1="78" y1="38" x2="78" y2="60" stroke="#1f2937" strokeWidth="2" /> {/* Steering support */}

                {/* Lights */}
                <circle cx="34" cy="48" r="3.5" fill="#fef08a" />
                <path d="M34 48 L15 42 L15 54 Z" fill="url(#lightGlow)" opacity="0.3" />

                {/* Wheels */}
                {/* Small Front Wheel */}
                <g style={{ animation: "gear-spin 1.5s infinite linear", transformOrigin: "38px 62px" }}>
                  <circle cx="38" cy="62" r="11" fill="#1f2937" />
                  <circle cx="38" cy="62" r="5" fill="#9ca3af" />
                  <line x1="38" y1="51" x2="38" y2="73" stroke="#e5e7eb" strokeWidth="1.5" />
                  <line x1="27" y1="62" x2="49" y2="62" stroke="#e5e7eb" strokeWidth="1.5" />
                </g>
                {/* Large Rear Wheel */}
                <g style={{ animation: "gear-spin 1.8s infinite linear", transformOrigin: "82px 56px" }}>
                  <circle cx="82" cy="56" r="18" fill="#111827" stroke="#1f2937" strokeWidth="1" />
                  <circle cx="82" cy="56" r="9" fill="#9ca3af" />
                  <circle cx="82" cy="56" r="4" fill="#374151" />
                  <line x1="82" y1="38" x2="82" y2="74" stroke="#f3f4f6" strokeWidth="2.5" />
                  <line x1="64" y1="56" x2="100" y2="56" stroke="#f3f4f6" strokeWidth="2.5" />
                  <line x1="69" y1="43" x2="95" y2="69" stroke="#f3f4f6" strokeWidth="2" />
                  <line x1="69" y1="69" x2="95" y2="43" stroke="#f3f4f6" strokeWidth="2" />
                </g>
                
                {/* Definitions */}
                <defs>
                  <linearGradient id="lightGlow" x1="1" y1="0.5" x2="0" y2="0.5">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-200 bg-emerald-900/50 px-2 py-0.5 rounded-full">
                TRACTOR SERVICE • ट्रैक्टर
              </span>
            </div>
          </div>
        );

      case "rotavator":
        return (
          <div className="w-full h-full bg-gradient-to-br from-sky-800 to-slate-900 flex flex-col justify-center items-center relative p-4">
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <pattern id="soilGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#fff" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#soilGrid)" />
            </svg>
            
            <div className="relative w-28 h-20 flex justify-center items-center">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Upper Frame of the Rotavator */}
                <rect x="20" y="24" width="80" height="10" rx="3" fill="#dc2626" />
                <rect x="35" y="14" width="50" height="10" rx="2" fill="#991b1b" />
                {/* Gearbox Center */}
                <rect x="54" y="10" width="12" height="16" fill="#1e2937" rx="1" />
                <circle cx="60" cy="18" r="3" fill="#9ca3af" />
                
                {/* Soil Dust clouds (animated) */}
                <circle cx="34" cy="54" style={{ animation: "smoke-cloud 0.9s infinite ease-out" }} r="5" fill="#78350f" opacity="0.6" />
                <circle cx="86" cy="54" style={{ animation: "smoke-cloud 0.9s infinite ease-out 0.45s" }} r="6" fill="#78350f" opacity="0.6" />

                {/* Left spinning rotary blade */}
                <g style={{ animation: "gear-spin 1s infinite linear", transformOrigin: "35px 44px" }}>
                  <circle cx="35" cy="44" r="16" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="4,4" />
                  <circle cx="35" cy="44" r="5" fill="#374151" />
                  {/* Rotating spikes/blades */}
                  <path d="M 35 24 L 35 64 M 15 44 L 55 44" stroke="#d1d5db" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 21 30 L 49 58 M 21 58 L 49 30" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
                  {/* Curved L-shape agricultural blades */}
                  <path d="M35 24 H40 M35 64 H30 M15 44 V39 M55 44 V49" stroke="#f3f4f6" strokeWidth="3" strokeLinecap="square" />
                </g>

                {/* Right spinning rotary blade */}
                <g style={{ animation: "gear-spin-reverse 1s infinite linear", transformOrigin: "85px 44px" }}>
                  <circle cx="85" cy="44" r="16" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="4,4" />
                  <circle cx="85" cy="44" r="5" fill="#374151" />
                  {/* Rotating spikes/blades */}
                  <path d="M 85 24 L 85 64 M 65 44 L 105 44" stroke="#d1d5db" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 71 30 L 99 58 M 71 58 L 99 30" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
                  {/* Curved L-shape blades */}
                  <path d="M85 24 H80 M85 64 H90 M65 44 V49 M105 44 V39" stroke="#f3f4f6" strokeWidth="3" strokeLinecap="square" />
                </g>

                {/* Rear Safety Shield/Flap */}
                <path d="M15 34 L10 50 Q12 52 14 50 L20 34 Z" fill="#4b5563" />
                <path d="M105 34 L110 50 Q108 52 106 50 L100 34 Z" fill="#4b5563" />
                <rect x="25" y="34" width="70" height="4" fill="#1f2937" />
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-sky-200 bg-sky-900/50 px-2 py-0.5 rounded-full">
                ROTAVATOR • रोटावेटर जुताई
              </span>
            </div>
          </div>
        );

      case "labor":
        return (
          <div className="w-full h-full bg-gradient-to-br from-amber-700 to-amber-950 flex flex-col justify-center items-center relative p-4">
            {/* Field rows background */}
            <div className="absolute inset-x-0 bottom-0 h-10 bg-amber-900/40 border-t border-amber-800" />
            
            <div style={{ animation: "bounce-subtle 2.5s infinite ease-in-out" }} className="relative w-28 h-20 flex justify-center items-center">
              {/* Little growing crops */}
              <div style={{ animation: "plant-grow 1.8s infinite ease-in-out" }} className="absolute left-[15px] bottom-1 origin-bottom">🌱</div>
              <div style={{ animation: "plant-grow 1.8s infinite ease-in-out 0.4s" }} className="absolute right-[15px] bottom-1 origin-bottom">🌱</div>

              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Farmer hat */}
                <path d="M35 34 Q60 22 85 34 Q100 38 100 42 H20 Q20 38 35 34 Z" fill="#fcd34d" />
                <path d="M48 31 C48 22 72 22 72 31 Z" fill="#d97706" />

                {/* Face & Turban accent */}
                <ellipse cx="60" cy="46" rx="14" ry="12" fill="#fed7aa" />
                
                {/* Hardworking eyes */}
                <ellipse cx="54" cy="44" rx="1.5" ry="2" fill="#1e2937" />
                <ellipse cx="66" cy="44" rx="1.5" ry="2" fill="#1e2937" />
                <path d="M52 40 Q55 38 57 41" stroke="#1e2937" strokeWidth="1.5" fill="none" />
                <path d="M68 40 Q65 38 63 41" stroke="#1e2937" strokeWidth="1.5" fill="none" />
                
                {/* Smiling mouth */}
                <path d="M55 51 Q60 55 65 51" stroke="#1e2937" strokeWidth="1.8" fill="none" strokeLinecap="round" />

                {/* Farmer Shirt */}
                <path d="M40 58 L80 58 L84 80 L36 80 Z" fill="#0284c7" />
                
                {/* Dynamic shovel tool (swaying) */}
                <g style={{ animation: "tool-sway 2s infinite ease-in-out", transformOrigin: "85px 75px" }}>
                  <line x1="85" y1="75" x2="102" y2="30" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
                  <path d="M100 24 L110 32 L104 36 L94 28 Z" fill="#9ca3af" /> {/* shovel handle grip */}
                  {/* shovel blade */}
                  <path d="M85 75 L76 72 L72 84 L83 87 Z" fill="#4b5563" />
                  <path d="M72 84 L65 92 Q72 95 78 91 L83 87 Z" fill="#d1d5db" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-200 bg-amber-900/50 px-2 py-0.5 rounded-full">
                FARM LABOR • कुशल खेत मज़दूर
              </span>
            </div>
          </div>
        );

      case "thresher":
        return (
          <div className="w-full h-full bg-gradient-to-br from-lime-800 to-emerald-950 flex flex-col justify-center items-center relative p-4">
            <div className="relative w-28 h-20">
              {/* Rain of grain seeds */}
              <div style={{ animation: "seed-drop 0.8s infinite linear" }} className="absolute left-[30px] top-[45px] w-1 h-2 bg-yellow-300 rounded-full" />
              <div style={{ animation: "seed-drop 0.8s infinite linear 0.25s" }} className="absolute left-[45px] top-[45px] w-1.5 h-2 bg-yellow-400 rounded-full" />
              <div style={{ animation: "seed-drop 0.8s infinite linear 0.1s" }} className="absolute left-[65px] top-[45px] w-1 h-2 bg-yellow-300 rounded-full" />
              <div style={{ animation: "seed-drop 0.8s infinite linear 0.5s" }} className="absolute left-[80px] top-[45px] w-1 h-2 bg-yellow-200 rounded-full" />

              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Heavy Thresher machine casing */}
                <rect x="25" y="16" width="70" height="34" rx="4" fill="#059669" />
                <rect x="30" y="22" width="60" height="22" rx="2" fill="#047857" />
                
                {/* Intake Hopper */}
                <path d="M90 20 L108 8 L108 30 L90 26 Z" fill="#dc2626" />
                <rect x="100" y="14" width="6" height="12" fill="#ef4444" transform="rotate(15,100,14)" />

                {/* Spinning Drum indicator */}
                <g style={{ animation: "gear-spin 1.2s infinite linear", transformOrigin: "60px 33px" }}>
                  <circle cx="60" cy="33" r="10" fill="#374151" stroke="#e5e7eb" strokeWidth="2" />
                  <line x1="60" y1="23" x2="60" y2="43" stroke="#e5e7eb" strokeWidth="2.5" />
                  <line x1="50" y1="33" x2="70" y2="33" stroke="#e5e7eb" strokeWidth="2.5" />
                </g>

                {/* Straw/Bhas outlet pipe */}
                <path d="M25 24 L10 12 L8 16 L23 28 Z" fill="#1f2937" />
                {/* Puff of dust from straw outlet */}
                <circle cx="8" cy="11" style={{ animation: "smoke-cloud 1s infinite ease-out" }} r="4" fill="#d1d5db" opacity="0.5" />

                {/* Stand / Wheels */}
                <line x1="40" y1="50" x2="35" y2="65" stroke="#1f2937" strokeWidth="4.5" />
                <line x1="80" y1="50" x2="85" y2="65" stroke="#1f2937" strokeWidth="4.5" />
                
                {/* Tiny tires */}
                <circle cx="33" cy="66" r="7" fill="#111827" />
                <circle cx="33" cy="66" r="2.5" fill="#9ca3af" />
                <circle cx="87" cy="66" r="7" fill="#111827" />
                <circle cx="87" cy="66" r="2.5" fill="#9ca3af" />
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-lime-200 bg-lime-900/50 px-2 py-0.5 rounded-full">
                THRESHER SERVICE • थ्रेशर (मशीन)
              </span>
            </div>
          </div>
        );

      case "trolley":
        return (
          <div className="w-full h-full bg-gradient-to-br from-indigo-800 to-slate-900 flex flex-col justify-center items-center relative p-4">
            <div style={{ animation: "wheel-bounce 2.6s infinite ease-in-out" }} className="relative w-28 h-20">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Tractor attachment hitch */}
                <line x1="15" y1="52" x2="40" y2="52" stroke="#4b5563" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="15" cy="52" r="3" fill="#111827" />

                {/* Loaded Grain Sacks in the trolley (bouncing) */}
                <ellipse cx="50" cy="30" rx="14" ry="10" fill="#d97706" stroke="#b45309" strokeWidth="1" />
                <ellipse cx="74" cy="30" rx="14" ry="10" fill="#d97706" stroke="#b45309" strokeWidth="1" />
                <ellipse cx="62" cy="24" rx="14" ry="10" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
                <ellipse cx="88" cy="34" rx="10" ry="8" fill="#d97706" stroke="#b45309" strokeWidth="1" />

                {/* Trolley Body */}
                <rect x="36" y="34" width="68" height="20" rx="2" fill="#2563eb" /> {/* blue body */}
                <rect x="40" y="38" width="60" height="2" fill="#1d4ed8" />
                {/* Ribbed metal panels */}
                <line x1="52" y1="34" x2="52" y2="54" stroke="#1d4ed8" strokeWidth="2.5" />
                <line x1="68" y1="34" x2="68" y2="54" stroke="#1d4ed8" strokeWidth="2.5" />
                <line x1="84" y1="34" x2="84" y2="54" stroke="#1d4ed8" strokeWidth="2.5" />
                
                {/* Reflective tape */}
                <rect x="100" y="38" width="4" height="12" fill="#ef4444" />

                {/* Giant Wheels */}
                <g style={{ animation: "gear-spin 2s infinite linear", transformOrigin: "70px 58px" }}>
                  <circle cx="70" cy="58" r="14" fill="#111827" />
                  <circle cx="70" cy="58" r="6" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1" />
                  <line x1="70" y1="44" x2="70" y2="72" stroke="#111827" strokeWidth="2" />
                  <line x1="56" y1="58" x2="84" y2="58" stroke="#111827" strokeWidth="2" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200 bg-indigo-900/50 px-2 py-0.5 rounded-full">
                TROLLEY FOR TRANSPORT • ट्रॉली भाड़ा
              </span>
            </div>
          </div>
        );

      case "harvester":
        return (
          <div className="w-full h-full bg-gradient-to-br from-red-800 to-stone-900 flex flex-col justify-center items-center relative p-4">
            <div style={{ animation: "wheel-bounce 2s infinite ease-in-out" }} className="relative w-28 h-20">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Cabin */}
                <path d="M70 16 L50 28 L50 48 L90 48 L90 28 Z" fill="#ea580c" />
                <path d="M72 18 L56 28 L56 42 L84 42 L84 28 Z" fill="#93c5fd" opacity="0.8" />
                
                {/* Pipe arm */}
                <path d="M50 32 L20 18 L16 22 L46 36 Z" fill="#4b5563" />

                {/* Main Combine Harvester Body */}
                <rect x="50" y="24" width="56" height="32" rx="4" fill="#ea580c" />
                <rect x="56" y="28" width="44" height="24" rx="2" fill="#c2410c" />

                {/* Giant cutter reel (spinning front) */}
                <g style={{ animation: "gear-spin 1.4s infinite linear", transformOrigin: "102px 52px" }}>
                  <circle cx="102" cy="52" r="15" fill="none" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="6,4" />
                  <circle cx="102" cy="52" r="4" fill="#1f2937" />
                  <line x1="102" y1="37" x2="102" y2="67" stroke="#9ca3af" strokeWidth="2" />
                  <line x1="87" y1="52" x2="117" y2="52" stroke="#9ca3af" strokeWidth="2" />
                  <line x1="91" y1="41" x2="113" y2="63" stroke="#9ca3af" strokeWidth="1.5" />
                  <line x1="91" y1="63" x2="113" y2="41" stroke="#9ca3af" strokeWidth="1.5" />
                </g>

                {/* Big Tires */}
                <g style={{ animation: "gear-spin 1.8s infinite linear", transformOrigin: "64px 58px" }}>
                  <circle cx="64" cy="58" r="13" fill="#111827" />
                  <circle cx="64" cy="58" r="5" fill="#f3f4f6" />
                </g>
                <g style={{ animation: "gear-spin 1.8s infinite linear", transformOrigin: "90px 58px" }}>
                  <circle cx="90" cy="58" r="10" fill="#111827" />
                  <circle cx="90" cy="58" r="4" fill="#f3f4f6" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-red-200 bg-red-950/50 px-2 py-0.5 rounded-full">
                HARVESTER • कंबाइन हार्वेस्टर कटाई
              </span>
            </div>
          </div>
        );

      case "seeder":
        return (
          <div className="w-full h-full bg-gradient-to-br from-teal-800 to-slate-900 flex flex-col justify-center items-center relative p-4">
            <div style={{ animation: "bounce-subtle 2.4s infinite ease-in-out" }} className="relative w-28 h-20">
              {/* Pulsing seeds falling */}
              <div style={{ animation: "seed-drop 1s infinite linear" }} className="absolute left-[38px] top-[46px] w-2 h-2 bg-emerald-300 rounded-full" />
              <div style={{ animation: "seed-drop 1s infinite linear 0.5s" }} className="absolute left-[58px] top-[46px] w-2 h-2 bg-emerald-300 rounded-full" />
              <div style={{ animation: "seed-drop 1s infinite linear 0.25s" }} className="absolute left-[78px] top-[46px] w-2 h-2 bg-emerald-300 rounded-full" />

              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Seeding Box/Container */}
                <polygon points="25,18 95,18 85,42 35,42" fill="#0f766e" />
                <rect x="23" y="14" width="74" height="4" fill="#0d9488" rx="1" />
                
                {/* Seed indicators/metering box */}
                <rect x="35" y="42" width="50" height="6" fill="#1e2937" />
                
                {/* Tubes leading to ground */}
                <line x1="42" y1="48" x2="38" y2="60" stroke="#9ca3af" strokeWidth="3.5" />
                <line x1="60" y1="48" x2="58" y2="60" stroke="#9ca3af" strokeWidth="3.5" />
                <line x1="78" y1="48" x2="78" y2="60" stroke="#9ca3af" strokeWidth="3.5" />

                {/* Discs in the ground */}
                <circle cx="38" cy="62" r="5" fill="#374151" stroke="#e5e7eb" strokeWidth="1" />
                <circle cx="58" cy="62" r="5" fill="#374151" stroke="#e5e7eb" strokeWidth="1" />
                <circle cx="78" cy="62" r="5" fill="#374151" stroke="#e5e7eb" strokeWidth="1" />
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-200 bg-teal-900/50 px-2 py-0.5 rounded-full">
                SEEDER • सीड ड्रिल बुवाई
              </span>
            </div>
          </div>
        );

      case "doctor":
        return (
          <div className="w-full h-full bg-gradient-to-br from-sky-700 to-sky-950 flex flex-col justify-center items-center relative p-4">
            {/* Heart pulsing animation in background */}
            <div style={{ animation: "heart-pulse 1.5s infinite" }} className="absolute text-5xl opacity-10 text-white select-none pointer-events-none">❤️</div>
            
            <div style={{ animation: "bounce-subtle 3s infinite ease-in-out" }} className="relative w-28 h-20 flex justify-center items-center">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Red Cross Heart background */}
                <path d="M60 12 C60 12 40 -4 40 16 C40 32 60 48 60 48 C60 48 80 32 80 16 C80 -4 60 12 60 12 Z" fill="#ea2230" opacity="0.15" />
                
                {/* Stethoscope Chestpiece */}
                <circle cx="60" cy="46" r="11" fill="#4b5563" />
                <circle cx="60" cy="46" r="8" fill="#d1d5db" />
                <circle cx="60" cy="46" r="3" fill="#ea580c" style={{ animation: "heart-pulse 1s infinite" }} />

                {/* Stethoscope Tubes */}
                <path d="M42 16 Q42 36 60 46 Q78 36 78 16" fill="none" stroke="#374151" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M42 16 L42 12 Q51 16 60 14 Q69 16 78 12 L78 16" fill="none" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" />

                {/* Earpieces */}
                <circle cx="42" cy="10" r="2.5" fill="#1f2937" />
                <circle cx="78" cy="10" r="2.5" fill="#1f2937" />

                {/* Animal icon element (Cow silhouette outline) */}
                <path d="M14 44 Q14 36 22 36 H28 L34 30 Q36 34 34 38 L30 42 Q30 50 24 50" fill="none" stroke="#f3f4f6" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="20" cy="42" r="1.5" fill="#f3f4f6" />
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-sky-200 bg-sky-900/50 px-2 py-0.5 rounded-full">
                VET SERVICE • पशु डॉक्टर हेल्पलाइन
              </span>
            </div>
          </div>
        );

      case "construction_mason":
        return (
          <div className="w-full h-full bg-gradient-to-br from-amber-800 to-amber-950 flex flex-col justify-center items-center relative p-4">
            <div className="relative w-28 h-20">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Brick wall being laid */}
                <rect x="15" y="16" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />
                <rect x="45" y="16" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />
                <rect x="75" y="16" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />
                
                <rect x="10" y="26" width="20" height="10" fill="#c2410c" stroke="#fef08a" strokeWidth="1" />
                <rect x="30" y="26" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />
                <rect x="60" y="26" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />
                <rect x="90" y="26" width="20" height="10" fill="#c2410c" stroke="#fef08a" strokeWidth="1" />

                <rect x="15" y="36" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />
                <rect x="45" y="36" width="30" height="10" fill="#f97316" stroke="#fef08a" strokeWidth="1" /> {/* newly laid highlighting */}
                <rect x="75" y="36" width="30" height="10" fill="#ea580c" stroke="#fef08a" strokeWidth="1" />

                {/* Level tool indicator */}
                <rect x="25" y="49" width="70" height="5" fill="#facc15" rx="1" />
                <circle cx="60" cy="51.5" r="1.5" fill="#4ade80" /> {/* green bubble */}

                {/* Golden/Silver Trowel scraper floating */}
                <g style={{ animation: "trowel-scrape 2.2s infinite ease-in-out", transformOrigin: "60px 24px" }}>
                  <polygon points="50,20 70,25 60,34" fill="#d1d5db" stroke="#9ca3af" strokeWidth="1" />
                  <path d="M50,20 Q44,22 46,26 L50,28" fill="none" stroke="#78350f" strokeWidth="2.5" />
                  <rect x="44" y="25" width="6" height="4" fill="#d97706" rx="1" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-200 bg-amber-900/50 px-2 py-0.5 rounded-full">
                MASON • राजमिस्त्री (घर बनाने वाले)
              </span>
            </div>
          </div>
        );

      case "construction_painter":
        return (
          <div className="w-full h-full bg-gradient-to-br from-yellow-700 to-amber-900 flex flex-col justify-center items-center relative p-4">
            <div className="relative w-28 h-20">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Wall painting background */}
                <rect x="15" y="10" width="90" height="60" fill="#27272a" rx="4" />
                
                {/* Rolled out paint color stroke */}
                <path d="M35 15 H85 V38 H35 Z" fill="#a855f7" opacity="0.85" />
                
                {/* Paint roller (with sliding brush stroke) */}
                <g style={{ animation: "brush-stroke 2s infinite ease-in-out", transformOrigin: "60px 42px" }}>
                  {/* Newly painted thick wet stroke */}
                  <rect x="38" y="26" width="44" height="15" fill="#c084fc" />
                  
                  {/* Paint Roller handle */}
                  <path d="M60 41 V62 H48 V52" fill="none" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="44" y="46" width="8" height="14" fill="#e11d48" rx="1.5" /> {/* Red handle grip */}

                  {/* Metal frame holding roller */}
                  <path d="M40 34 H80 V41" fill="none" stroke="#cbd5e1" strokeWidth="2" />
                  
                  {/* Paint roller brush itself */}
                  <rect x="42" y="28" width="36" height="11" fill="#a855f7" rx="2" stroke="#f3f4f6" strokeWidth="1" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-yellow-100 bg-yellow-950/60 px-2 py-0.5 rounded-full">
                PAINTER • पेंटर (दीवार पुताई)
              </span>
            </div>
          </div>
        );

      case "construction_plumber":
        return (
          <div className="w-full h-full bg-gradient-to-br from-cyan-800 to-sky-950 flex flex-col justify-center items-center relative p-4">
            <div className="relative w-28 h-20">
              {/* Dripping blue water drop */}
              <div style={{ animation: "drip-drop 1.1s infinite cubic-bezier(0.55, 0.085, 0.68, 0.53)" }} className="absolute left-[54px] top-[40px] w-2 h-3 bg-cyan-300 rounded-b-full rounded-t-xl" />

              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Pipes */}
                <rect x="10" y="22" width="75" height="12" fill="#9ca3af" rx="2" />
                <rect x="73" y="22" width="12" height="36" fill="#7b8794" rx="2" />
                <circle cx="79" cy="28" r="4" fill="#4b5563" />
                
                {/* Golden joint brass coupling */}
                <rect x="45" y="20" width="10" height="16" fill="#eab308" rx="1" />

                {/* Animated Wrench turning coupling */}
                <g style={{ animation: "wrench-wiggle 1.8s infinite ease-in-out", transformOrigin: "50px 28px" }}>
                  <path d="M50 28 L18 52 C15 54 18 58 20 56 L52 32 Z" fill="#dc2626" /> {/* red handle */}
                  {/* heavy wrench jaw gripping */}
                  <path d="M44 22 H56 V34 H44 Z" fill="#4b5563" />
                  <circle cx="50" cy="28" r="4" fill="#d1d5db" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-200 bg-cyan-950/60 px-2 py-0.5 rounded-full">
                PLUMBER • प्लंबर (नल सुधार)
              </span>
            </div>
          </div>
        );

      case "construction_electrician":
        return (
          <div className="w-full h-full bg-gradient-to-br from-stone-800 to-yellow-950 flex flex-col justify-center items-center relative p-4">
            {/* Pulsing light rays in background */}
            <div style={{ animation: "spark-glow 1.4s infinite ease-in-out" }} className="absolute text-5xl text-yellow-300/20 font-black">⚡</div>
            
            <div className="relative w-28 h-20">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Light bulb outline */}
                <path d="M60 14 C48 14 38 24 38 36 C38 45 44 50 48 54 L48 64 H72 L72 54 C76 50 82 45 82 36 C82 24 72 14 60 14 Z" fill="#374151" stroke="#f3f4f6" strokeWidth="2.5" />
                
                {/* Glowing light bulb center (pulsing) */}
                <path d="M60 16 C50 16 41 25 41 36 C41 43 46 48 50 51 L50 62 H70 L70 51 C74 48 79 43 79 36 C79 25 70 16 60 16 Z" fill="#eab308" style={{ animation: "light-glow 1.4s infinite ease-in-out" }} />
                
                {/* Bulb thread/contacts */}
                <rect x="52" y="64" width="16" height="4" fill="#9ca3af" rx="1" />
                <rect x="54" y="68" width="12" height="4" fill="#4b5563" rx="1" />

                {/* Filament */}
                <line x1="52" y1="46" x2="57" y2="34" stroke="#f3f4f6" strokeWidth="1.5" />
                <line x1="68" y1="46" x2="63" y2="34" stroke="#f3f4f6" strokeWidth="1.5" />
                <path d="M57 34 Q60 30 63 34" fill="none" stroke="#f3f4f6" strokeWidth="1.5" />
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-yellow-200 bg-yellow-950/60 px-2 py-0.5 rounded-full">
                ELECTRICIAN • बिजली मिस्त्री
              </span>
            </div>
          </div>
        );

      case "construction_helper":
        default:
        return (
          <div className="w-full h-full bg-gradient-to-br from-stone-700 to-stone-900 flex flex-col justify-center items-center relative p-4">
            <div style={{ animation: "bounce-subtle 2s infinite ease-in-out" }} className="relative w-28 h-20">
              <svg viewBox="0 0 120 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                {/* Construction helmet */}
                <path d="M35 34 Q60 20 85 34 Q100 38 100 41 H20 Q20 38 35 34 Z" fill="#facc15" />
                <rect x="54" y="24" width="12" height="10" fill="#eab308" rx="1.5" />

                {/* Hardworking shovel & hammer crossed */}
                <g style={{ animation: "wrench-wiggle 2.5s infinite" }}>
                  {/* Hammer */}
                  <rect x="35" y="44" width="30" height="6" fill="#78350f" transform="rotate(35, 35, 44)" />
                  <rect x="54" y="34" width="12" height="16" fill="#4b5563" rx="1" transform="rotate(35, 54, 34)" />
                  
                  {/* Shovel */}
                  <rect x="50" y="44" width="35" height="4" fill="#d1d5db" transform="rotate(-35, 50, 44)" />
                  <path d="M80 20 L92 28 L86 34 L74 26 Z" fill="#4b5563" transform="rotate(-35, 80, 20)" />
                </g>
              </svg>
            </div>
            
            <div className="absolute bottom-3 text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-stone-200 bg-stone-950/60 px-2 py-0.5 rounded-full">
                HELPER LABOR • निर्माण सहयोगी मज़दूर
              </span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={wrapperClass} id={`equipment-illustration-${category}`}>
      <style dangerouslySetInnerHTML={{ __html: animationsStyle }} />
      {renderIllustration()}
    </div>
  );
}
