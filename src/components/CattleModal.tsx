import React, { useState } from "react";
import { Language, CattleListing, UserProfile } from "../types";
import { translations } from "../translations";
import { X, ShieldCheck, HelpCircle } from "lucide-react";

interface CattleModalProps {
  currentLanguage: Language;
  onAddCattle: (newCattleData: Omit<CattleListing, "id" | "sellerId" | "sellerName" | "sellerPhone" | "available">) => void;
  onClose: () => void;
  currentUser: UserProfile;
}

export const CattleModal: React.FC<CattleModalProps> = ({
  currentLanguage,
  onAddCattle,
  onClose,
  currentUser,
}) => {
  const [type, setType] = useState<CattleListing["type"]>("cow");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState<number>(3);
  const [milkYield, setMilkYield] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [description, setDescription] = useState("");
  const [village, setVillage] = useState(currentUser.village || "");
  const [district, setDistrict] = useState(currentUser.district || "");
  const [state, setState] = useState(currentUser.state || "");

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!breed.trim() || !price || !village.trim() || !district.trim() || !state.trim()) {
      return;
    }

    onAddCattle({
      type,
      breed: breed.trim(),
      age: Number(age),
      milkYield: milkYield ? Number(milkYield) : undefined,
      price: Number(price),
      description: description.trim(),
      village: village.trim(),
      district: district.trim(),
      state: state.trim(),
    });

    onClose();
  };

  const isMilker = type === "cow" || type === "buffalo" || type === "goat";

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-stone-200 shadow-2xl relative overflow-hidden my-8" id="cattle-modal-container">
        
        {/* Decorative Top Bar */}
        <div className="bg-emerald-800 text-white p-6 pb-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-emerald-900 hover:bg-emerald-950 text-emerald-200 h-9 w-9 rounded-xl flex items-center justify-center transition cursor-pointer"
            id="close-cattle-modal"
          >
            <X className="h-4 w-4" />
          </button>
          
          <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-700/60 text-emerald-200 border border-emerald-600/50 px-3 py-1 rounded-full">
            {t("cattleMarket")}
          </span>
          <h3 className="text-xl md:text-2xl font-black mt-2 leading-tight">
            {t("postCattle")}
          </h3>
          <p className="text-emerald-200/90 text-xs font-semibold mt-1">
            {t("cattleMarketDesc")}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          
          {/* Main Attributes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Cattle Type */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-stone-500 uppercase tracking-wider block">
                {t("cattleType")} *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as CattleListing["type"])}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                required
                id="cattle-type-select"
              >
                <option value="cow">🐄 {t("cow")}</option>
                <option value="buffalo">🐃 {t("buffalo")}</option>
                <option value="goat">🐐 {t("goat")}</option>
                <option value="sheep">🐏 {t("sheep")}</option>
                <option value="bull">🐂 {t("bull")}</option>
                <option value="other">🧬 {t("other")}</option>
              </select>
            </div>

            {/* Breed Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-stone-500 uppercase tracking-wider block">
                {t("breed")} *
              </label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="e.g. Sahiwal, Murrah, Sirohi"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                required
                id="cattle-breed-input"
              />
            </div>

            {/* Age in Years */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-stone-500 uppercase tracking-wider block">
                {t("age")} *
              </label>
              <input
                type="number"
                min={0}
                max={25}
                step={0.5}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                required
                id="cattle-age-input"
              />
            </div>

            {/* Price */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-stone-500 uppercase tracking-wider block">
                {t("priceLabel")} *
              </label>
              <input
                type="number"
                min={100}
                max={500000}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 45000"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                required
                id="cattle-price-input"
              />
            </div>
          </div>

          {/* Conditional Milk Yield */}
          {isMilker && (
            <div className="space-y-1 animate-slide-down">
              <label className="text-[10px] font-black text-stone-500 uppercase tracking-wider block">
                {t("milkYieldLabel")}
              </label>
              <input
                type="number"
                min={0}
                max={60}
                step={0.5}
                value={milkYield}
                onChange={(e) => setMilkYield(e.target.value)}
                placeholder="Liters per day (optional)"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                id="cattle-milkyield-input"
              />
            </div>
          )}

          {/* Description */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-stone-500 uppercase tracking-wider block">
              {currentLanguage === "hi" ? "विवरण (स्वास्थ्य, स्वभाव, टीकाकरण)" : "Description (Health, feeding, lactation info)"}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell buyers about your cattle's health history, lactation stage, temperament, etc."
              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              id="cattle-description-input"
            />
          </div>

          {/* Location Area */}
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-150 space-y-3">
            <span className="text-[9px] font-black uppercase tracking-wider text-stone-500 block">
              📍 {currentLanguage === "hi" ? "पशु का स्थान" : "Cattle's Location"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {t("village")}
                </label>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-stone-800"
                  required
                  id="cattle-village"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {t("district")}
                </label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-stone-800"
                  required
                  id="cattle-district"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {t("state")}
                </label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-stone-800"
                  required
                  id="cattle-state"
                />
              </div>
            </div>
          </div>

          {/* Secure Trust Banner */}
          <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl flex items-start space-x-2 text-emerald-800 text-[10px] font-semibold">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="leading-tight">
              {currentLanguage === "hi" 
                ? "विज्ञापन प्रकाशित करने के बाद, खरीदार आपसे सीधे फ़ोन पर संपर्क करेंगे। KisanMitra दलाली नहीं लेता है।" 
                : "Your cattle listing will be visible to farmers in nearby villages. Buyers will contact you directly. We take zero commission!"}
            </p>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-black py-3 rounded-2xl shadow-md border-b-2 border-emerald-900 transition flex items-center justify-center space-x-2 cursor-pointer"
              id="submit-cattle-btn"
            >
              <span>{t("postCattleBtn")}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
