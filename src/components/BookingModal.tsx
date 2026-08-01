import React, { useState, useEffect } from "react";
import { Booking, Language, Listing, UserProfile } from "../types";
import { translations } from "../translations";
import { Calendar, Clock, MapPin, Check, DollarSign, Tractor } from "lucide-react";

interface BookingModalProps {
  currentLanguage: Language;
  listing: Listing;
  currentUser: UserProfile;
  onConfirmBooking: (booking: Booking) => void;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  currentLanguage,
  listing,
  currentUser,
  onConfirmBooking,
  onClose,
}) => {
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(1);
  const [address, setAddress] = useState(`${currentUser.village}, Dist: ${currentUser.district}, State: ${currentUser.state}`);
  const [error, setError] = useState("");

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  // Pre-fill today's date if empty
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  const totalCost = listing.rate * duration;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError(currentLanguage === "hi" ? "कृपया तारीख चुनें" : "Please select a date");
      return;
    }
    if (duration <= 0) {
      setError(currentLanguage === "hi" ? "कृपया कार्य की वैध अवधि दर्ज करें" : "Please enter a valid work duration");
      return;
    }
    if (!address.trim()) {
      setError(currentLanguage === "hi" ? "कृपया कार्य स्थल का पता दर्ज करें" : "Please enter the work location address");
      return;
    }

    const booking: Booking = {
      id: "bkg-" + Math.random().toString(36).substr(2, 9),
      listingId: listing.id,
      listingTitle: listing.title,
      category: listing.category,
      providerId: listing.providerId,
      providerName: listing.providerName,
      providerPhone: listing.providerPhone,
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmerPhone: currentUser.phone,
      date,
      duration,
      totalCost,
      status: "pending",
      location: address.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(booking);
  };

  const getUnitLabel = () => {
    if (listing.rateUnit === "hour") return t("unit_hour");
    if (listing.rateUnit === "day") return t("unit_day");
    return t("unit_acre");
  };

  const getDurationUnit = () => {
    if (listing.rateUnit === "hour") return currentLanguage === "hi" ? "घंटे" : "Hours";
    if (listing.rateUnit === "day") return currentLanguage === "hi" ? "दिन" : "Days";
    return currentLanguage === "hi" ? "एकड़" : "Acres";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-stone-200 overflow-hidden transform transition-all">
        
        {/* Header */}
        <div className="bg-emerald-800 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full text-xs"
            id="booking-close-btn"
          >
            ✕
          </button>
          <div className="flex items-center space-x-3">
            <Tractor className="h-5 w-5 text-emerald-200" />
            <h3 className="text-xl font-extrabold tracking-tight">
              {t("bookNow")}
            </h3>
          </div>
          <p className="text-xs text-emerald-100 font-medium mt-1 leading-tight">
            {listing.title}
          </p>
          <p className="text-xs text-emerald-200 font-bold mt-2">
            By: {listing.providerName} • {listing.providerPhone}
          </p>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-700 text-xs font-semibold p-3 rounded-xl border border-red-100">
              ⚠️ {error}
            </div>
          )}

          {/* Date Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-600 block">
              {t("selectDate")}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                id="booking-date-input"
              />
            </div>
          </div>

          {/* Duration Counter */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-600 block">
              {t("selectDuration")} ({getDurationUnit()})
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                <Clock className="h-4 w-4" />
              </span>
              <input
                type="number"
                min={1}
                value={duration}
                onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition font-mono"
                id="booking-duration-input"
              />
            </div>
          </div>

          {/* Address Location */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-600 block">
              {t("locationDetails")}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                <MapPin className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Village name, farm field location landmark"
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                id="booking-address-input"
              />
            </div>
          </div>

          {/* Cost breakdown panel */}
          <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100 p-4 mt-2 space-y-1.5">
            <div className="flex justify-between items-center text-xs text-stone-600">
              <span>{currentLanguage === "hi" ? "सेवा दर" : "Service Rate"}:</span>
              <span className="font-bold text-stone-800">₹{listing.rate} {getUnitLabel()}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-stone-600">
              <span>{currentLanguage === "hi" ? "कार्य मात्रा" : "Work Volume"}:</span>
              <span className="font-bold text-stone-800 font-mono">{duration} {getDurationUnit()}</span>
            </div>
            <hr className="border-emerald-100/80 my-1" />
            <div className="flex justify-between items-center font-bold text-emerald-950">
              <span className="text-sm">{currentLanguage === "hi" ? "अनुमानित कुल लागत" : "Estimated Total Cost"}:</span>
              <span className="text-lg text-emerald-800">₹{totalCost}</span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg transition flex items-center justify-center space-x-1.5"
            id="booking-submit-btn"
          >
            <Check className="h-4 w-4" />
            <span>{t("confirmBooking")}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
