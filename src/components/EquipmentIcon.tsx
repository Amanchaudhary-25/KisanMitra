import React from "react";
import { ServiceCategory } from "../types";

interface Props {
  category: ServiceCategory | "all";
  className?: string;
}

export function EquipmentIcon({ category, className = "w-10 h-10" }: Props) {
  switch (category) {
    case "all":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Soil/Land base line */}
          <path d="M4 42 H44" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          {/* Rising warm sun */}
          <circle cx="24" cy="26" r="8" fill="#fef08a" opacity="0.6" />
          <circle cx="24" cy="26" r="6" fill="#facc15" />
          {/* Wheat crops */}
          <path d="M16 42 V20" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 24 Q11 20 9 24 Q11 28 16 30" fill="#f59e0b" />
          <path d="M16 24 Q21 20 23 24 Q21 28 16 30" fill="#f59e0b" />
          <path d="M16 31 Q11 27 9 31 Q11 35 16 37" fill="#f59e0b" />
          <path d="M16 31 Q21 27 23 31 Q21 35 16 37" fill="#f59e0b" />
          
          {/* Fresh green leaves */}
          <path d="M32 42 Q38 32 35 18 Q25 24 32 42 Z" fill="#22c55e" />
          <path d="M32 42 Q22 36 24 28 Q30 32 32 42 Z" fill="#15803d" opacity="0.85" />
        </svg>
      );

    case "tractor":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Soil ground line */}
          <line x1="4" y1="42" x2="44" y2="42" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
          {/* Main tractor frame and body */}
          <rect x="14" y="22" width="18" height="12" fill="#10b981" rx="2" />
          <path d="M30 22 L39 22 L39 34 L30 34 Z" fill="#047857" />
          <rect x="15" y="25" width="6" height="5" fill="#111827" rx="0.5" /> {/* Engine block grill */}
          
          {/* Driver's cabin canopy */}
          <path d="M28 22 L22 12 L37 12 L34 22 Z" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="25" y="14" width="9" height="6" fill="#93c5fd" opacity="0.7" />
          
          {/* Exhaust pipe with a little bend */}
          <line x1="18" y1="22" x2="18" y2="8" stroke="#1f2937" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 8 Q20 7 21 8" fill="none" stroke="#1f2937" strokeWidth="2" />
          
          {/* Front tiny headlight */}
          <circle cx="15" cy="24" r="2.5" fill="#fef08a" />
          
          {/* Wheels */}
          {/* Small Front Wheel */}
          <circle cx="18" cy="35" r="5" fill="#1f2937" />
          <circle cx="18" cy="35" r="2" fill="#9ca3af" />
          
          {/* Big Rear Wheel */}
          <circle cx="34" cy="32" r="8" fill="#111827" />
          <circle cx="34" cy="32" r="3.5" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1" />
        </svg>
      );

    case "labor":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Sowing/Digging soil background */}
          <path d="M6 42 Q24 38 42 42" fill="none" stroke="#78350f" strokeWidth="2.5" />
          
          {/* Farmer Head */}
          <ellipse cx="24" cy="22" rx="7.5" ry="7" fill="#fed7aa" />
          
          {/* Traditional Colorful Indian Pagri/Turban */}
          <path d="M14 18 Q24 7 34 18 Q31 12 24 12 Q17 12 14 18 Z" fill="#ea580c" />
          <path d="M15 15 Q24 9 33 15" stroke="#f97316" strokeWidth="1.5" fill="none" />
          
          {/* Face Details */}
          <circle cx="21.5" cy="21" r="1" fill="#1e2937" />
          <circle cx="26.5" cy="21" r="1" fill="#1e2937" />
          <path d="M21 25 Q24 28 27 25" fill="none" stroke="#1e2937" strokeWidth="1.5" strokeLinecap="round" />
          
          {/* Traditional Kurta shirt */}
          <path d="M15 29 L33 29 L35 42 L13 42 Z" fill="#0284c7" />
          <path d="M24 29 V34" stroke="#e0f2fe" strokeWidth="1.5" />
          
          {/* Shovel tool over his shoulder */}
          <g>
            <line x1="33" y1="36" x2="42" y2="16" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
            {/* Shovel blade */}
            <path d="M38 17 L44 13 L43 21 Z" fill="#9ca3af" stroke="#4b5563" strokeWidth="1" />
          </g>
        </svg>
      );

    case "rotavator":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Tilled soil dust particles at bottom */}
          <circle cx="8" cy="38" r="2" fill="#78350f" opacity="0.8" />
          <circle cx="16" cy="42" r="2.5" fill="#78350f" opacity="0.9" />
          <circle cx="32" cy="41" r="1.8" fill="#78350f" opacity="0.8" />
          <circle cx="40" cy="37" r="2.2" fill="#78350f" opacity="0.9" />
          <path d="M4 42 H44" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />

          {/* Heavy chassis framework */}
          <rect x="8" y="16" width="32" height="6" fill="#ef4444" rx="1.5" />
          <rect x="17" y="10" width="14" height="6" fill="#b91c1c" rx="1" />
          
          {/* Main rotating gear box center */}
          <circle cx="24" cy="24" r="5" fill="#374151" />
          <circle cx="24" cy="24" r="2.5" fill="#d1d5db" />
          
          {/* Tillage rotary blades */}
          <circle cx="24" cy="30" r="10" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="5,3" />
          {/* Tilling claws (L-blades) */}
          <path d="M14 30 H18 M30 30 H34" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 20 V16 M24 40 V44" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
          <path d="M17 23 L20 26 M31 23 L28 26" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M17 37 L20 34 M31 37 L28 34" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "thresher":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Ground line */}
          <line x1="4" y1="42" x2="44" y2="42" stroke="#4b5563" strokeWidth="1.5" />
          
          {/* Thresher heavy drum box */}
          <rect x="12" y="14" width="24" height="18" fill="#059669" rx="2.5" />
          {/* Inner machinery plate */}
          <rect x="15" y="18" width="18" height="10" fill="#047857" rx="1" />
          
          {/* Feed Hopper on right (for insertion of crops) */}
          <path d="M36 16 L44 8 L44 22 L36 20 Z" fill="#ef4444" />
          <line x1="40" y1="12" x2="40" y2="18" stroke="#fca5a5" strokeWidth="1.5" />
          
          {/* Left Straw release pipe */}
          <path d="M12 20 L4 12 L3 15 L11 23 Z" fill="#374151" />
          {/* Grains separating at the bottom */}
          <rect x="20" y="32" width="8" height="4" fill="#1f2937" />
          <circle cx="21" cy="40" r="1.5" fill="#fbbf24" />
          <circle cx="24" cy="38" r="1.2" fill="#fbbf24" />
          <circle cx="27" cy="41" r="1.5" fill="#f59e0b" />
          
          {/* Wheel/Stand support */}
          <circle cx="18" cy="35" r="4.5" fill="#111827" />
          <circle cx="30" cy="35" r="4.5" fill="#111827" />
        </svg>
      );

    case "trolley":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Hitched towing connector tube on left */}
          <line x1="2" y1="34" x2="14" y2="34" stroke="#4b5563" strokeWidth="3" strokeLinecap="round" />
          <circle cx="3" cy="34" r="2.5" fill="#111827" />

          {/* Sacks loaded inside the trolley */}
          <ellipse cx="18" cy="18" rx="6" ry="4" fill="#b45309" />
          <ellipse cx="30" cy="18" rx="6" ry="4" fill="#b45309" />
          <ellipse cx="24" cy="15" rx="7" ry="4.5" fill="#d97706" />
          <ellipse cx="34" cy="15" rx="5" ry="3.5" fill="#f59e0b" />

          {/* Trolley Box container */}
          <rect x="12" y="20" width="30" height="13" rx="1.5" fill="#2563eb" />
          {/* Vertical reinforcing structural grooves */}
          <line x1="20" y1="20" x2="20" y2="33" stroke="#1d4ed8" strokeWidth="2.5" />
          <line x1="27" y1="20" x2="27" y2="33" stroke="#1d4ed8" strokeWidth="2.5" />
          <line x1="34" y1="20" x2="34" y2="33" stroke="#1d4ed8" strokeWidth="2.5" />
          
          {/* Large heavy load tires */}
          <circle cx="27" cy="35" r="6.5" fill="#111827" />
          <circle cx="27" cy="35" r="2.5" fill="#f3f4f6" />
        </svg>
      );

    case "harvester":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Ground line */}
          <line x1="4" y1="42" x2="44" y2="42" stroke="#4b5563" strokeWidth="1.5" />
          
          {/* Main Harvester container structure */}
          <rect x="18" y="16" width="22" height="16" rx="3" fill="#ea580c" />
          {/* Cabin window */}
          <rect x="22" y="18" width="13" height="7" fill="#93c5fd" opacity="0.8" />
          
          {/* Upper discharge tube */}
          <path d="M26 16 L12 8 L9 11 L23 19 Z" fill="#4b5563" />
          
          {/* Huge spinning cutter wheel on front right side */}
          <g>
            {/* Reel boom arm */}
            <line x1="18" y1="28" x2="6" y2="28" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
            {/* Spinning metal teeth cutter reel */}
            <circle cx="6" cy="28" r="6.5" fill="none" stroke="#dc2626" strokeWidth="2" />
            {/* Spokes */}
            <line x1="6" y1="21" x2="6" y2="35" stroke="#111827" strokeWidth="1.2" />
            <line x1="-1" y1="28" x2="13" y2="28" stroke="#111827" strokeWidth="1.2" />
          </g>
          
          {/* Heavy tread tires */}
          <circle cx="24" cy="34" r="6.5" fill="#111827" />
          <circle cx="24" cy="34" r="2" fill="#9ca3af" />
          
          <circle cx="35" cy="34" r="4.5" fill="#111827" />
        </svg>
      );

    case "seeder":
      return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Ground fertile dark brown soil line */}
          <path d="M4 42 H44" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
          {/* Small freshly growing green plant sprouts */}
          <path d="M8 42 Q9 37 11 38" stroke="#22c55e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M8 42 Q7 38 5 39" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M38 42 Q39 36 41 38" stroke="#22c55e" strokeWidth="2.2" fill="none" strokeLinecap="round" />

          {/* Sowing hand broadcasting seeds */}
          {/* Blue shirt sleeve */}
          <path d="M4 12 L14 16 L12 22 L4 18 Z" fill="#06b6d4" />
          
          {/* Hand arm reaching out to scatter seeds */}
          <path d="M14 16 L24 20 C26 21 27 23 25 25 C24 26 22 25 20 23 L16 21" stroke="#fed7aa" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Palm */}
          <circle cx="23" cy="22" r="3" fill="#fed7aa" />
          {/* Fingers release pattern */}
          <path d="M23 22 Q27 20 29 21" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M23 23 Q28 23 30 25" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />
          
          {/* Golden seeds dropping in mid-air towards soil */}
          <circle cx="28" cy="18" r="1.5" fill="#fbbf24" />
          <circle cx="32" cy="20" r="1.5" fill="#f59e0b" />
          <circle cx="29" cy="25" r="1.5" fill="#fbbf24" />
          <circle cx="33" cy="28" r="1.2" fill="#d97706" />
          <circle cx="26" cy="30" r="1.5" fill="#f59e0b" />
          <circle cx="30" cy="33" r="1.2" fill="#fbbf24" />
          <circle cx="35" cy="34" r="1.5" fill="#d97706" />
          <circle cx="22" cy="35" r="1.2" fill="#f59e0b" />
        </svg>
      );

    default:
      return (
        <span className="text-2xl">🚜</span>
      );
  }
}
