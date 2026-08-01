import React, { useState } from "react";
import { UserProfile, AccountType, Language } from "../types";
import { X, LogOut, Trash2, MapPin, Phone, ShieldCheck, AlertTriangle } from "lucide-react";
import { translations } from "../translations";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
  onDeleteAccount: () => void;
  currentLanguage: Language;
  onChangeAccountType: (newType: AccountType) => void;
  hasServiceListing: boolean;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogout,
  onDeleteAccount,
  currentLanguage,
  onChangeAccountType,
  hasServiceListing,
}) => {
  const [pendingType, setPendingType] = useState<AccountType | null>(null);

  if (!isOpen || !currentUser) return null;

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  const getPopupExplanation = (type: AccountType) => {
    if (type === "seeker") {
      return {
        title: currentLanguage === "hi" ? "केवल ग्राहक मोड में बदलें?" : "Switch to Seeker Only?",
        body: currentLanguage === "hi" 
          ? "आप अपने खाते को केवल सेवा ग्राहक (किसान) मोड में बदल रहे हैं। आप सेवा प्रदाता डैशबोर्ड तक नहीं पहुंच पाएंगे और आपकी सूचीबद्ध सेवाएं अन्य उपयोगकर्ताओं से छिपाई जा सकती हैं।" 
          : "You are changing your account type to Service Seeker only. You will lose access to the Service Provider dashboard, and your listings will be hidden from other users.",
        alert: currentLanguage === "hi" ? "⚠️ आप भविष्य में इसे वापस बदल सकते हैं।" : "⚠️ You can switch this back anytime in your profile."
      };
    } else if (type === "provider") {
      return {
        title: currentLanguage === "hi" ? "केवल प्रदाता मोड में बदलें?" : "Switch to Provider Only?",
        body: currentLanguage === "hi"
          ? `आप अपने खाते को केवल सेवा प्रदाता मोड में बदल रहे हैं। आप ग्राहक/किसान होमपेज नहीं देख पाएंगे। ${
              hasServiceListing 
                ? "आपके पास पहले से ही सेवा पंजीकृत है, इसलिए यह तुरंत सक्रिय हो जाएगी।" 
                : "चूँकि आपके पास कोई सेवा पंजीकृत नहीं है, इसलिए आपको सेवा पंजीकरण फॉर्म पर निर्देशित किया जाएगा।"
            }`
          : `You are changing your account to Service Provider only. You will not see the customer search page. ${
              hasServiceListing 
                ? "You already have registered service details, so they will be activated immediately." 
                : "Since you don't have registered services, you will be redirected to list/register your service."
            }`,
        alert: currentLanguage === "hi" 
          ? "👉 प्रदाता के रूप में आपकी सेवा रिकॉर्ड्स यहाँ सुरक्षित रहेंगे।" 
          : "👉 Your service records will be securely maintained here."
      };
    } else {
      // both
      return {
        title: currentLanguage === "hi" ? "दोनों मोड (ग्राहक और प्रदाता) में बदलें?" : "Switch to Both Modes?",
        body: currentLanguage === "hi"
          ? `आप ग्राहक (सेवा चाहिए) और प्रदाता (सेवा प्रदान करें) दोनों मोड्स को सक्षम कर रहे हैं। आप शीर्ष मेनू से कभी भी स्विच कर सकेंगे। ${
              hasServiceListing 
                ? "आपकी पूर्व सेवा जानकारी स्वचालित रूप से पुनः सक्रिय हो जाएगी।" 
                : "यदि आपके पास कोई सेवा सूची नहीं है और आप प्रदाता मोड पर जाते हैं, तो आपको पंजीकरण करने के लिए कहा जाएगा।"
            }`
          : `You are enabling both customer and provider modes. You can easily toggle between views anytime. ${
              hasServiceListing 
                ? "Your existing service listing will be reactivated automatically." 
                : "If you don't have a listing and switch to provider, you will be redirected to register."
            }`,
        alert: currentLanguage === "hi" ? "✨ आपको दोनों सुविधाएँ एक साथ मिलेंगी!" : "✨ You will get access to all features concurrently!"
      };
    }
  };

  const currentType = currentUser.accountType || "both";

  const getAccountTypeLabel = (type: AccountType) => {
    if (type === "seeker") return currentLanguage === "hi" ? "केवल ग्राहक (Seeker)" : "Seeker Only";
    if (type === "provider") return currentLanguage === "hi" ? "केवल प्रदाता (Provider)" : "Provider Only";
    return currentLanguage === "hi" ? "दोनों (Both Modes)" : "Both Modes";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fade-in" id="profile-modal-overlay">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-stone-100 overflow-hidden text-stone-900 animate-scale-up relative" id="profile-modal-container">
        
        {/* Header Banner */}
        <div className="bg-emerald-800 text-white p-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 text-9xl opacity-[0.05] pointer-events-none select-none">🌾</div>
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-3">
              <div className="h-14 w-14 rounded-2xl bg-white text-emerald-800 flex items-center justify-center font-black text-2xl shadow-inner uppercase">
                {currentUser.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-black tracking-tight leading-tight">{currentUser.name}</h3>
                <p className="text-emerald-200 text-xs font-bold mt-1 uppercase tracking-wider flex items-center">
                  <span className="h-2 w-2 bg-emerald-400 rounded-full mr-1.5 animate-pulse"></span>
                  {currentUser.role === "provider" ? t("provider") : t("farmer")}
                  <span className="mx-1.5 opacity-60">•</span>
                  <span className="text-white bg-emerald-700/60 px-2 py-0.5 rounded-full text-[10px]">
                    {getAccountTypeLabel(currentType)}
                  </span>
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-xl transition cursor-pointer"
              id="close-profile-modal-btn"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div className="p-6 space-y-5">
          <div className="space-y-4 font-sans">
            
            {/* Phone */}
            <div className="flex items-center space-x-3.5 pb-3 border-b border-stone-100">
              <div className="p-2.5 bg-stone-50 rounded-xl text-stone-500">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-stone-400 tracking-wider leading-none">
                  {currentLanguage === "hi" ? "फोन नंबर" : "Phone Number"}
                </p>
                <p className="text-sm font-black font-mono text-stone-800 mt-1">+91 {currentUser.phone}</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center space-x-3.5 pb-3 border-b border-stone-100">
              <div className="p-2.5 bg-stone-50 rounded-xl text-stone-500">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-stone-400 tracking-wider leading-none">
                  {currentLanguage === "hi" ? "स्थान (गाँव, जिला, राज्य)" : "Location (Village, City, State)"}
                </p>
                <p className="text-sm font-bold text-stone-800 mt-1">
                  {currentUser.village}, {currentUser.district}, {currentUser.state}
                </p>
              </div>
            </div>

            {/* Verification Status */}
            <div className="flex items-center space-x-3.5 pb-3 border-b border-stone-100">
              <div className="p-2.5 bg-stone-50 rounded-xl text-stone-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-stone-400 tracking-wider leading-none">
                  {currentLanguage === "hi" ? "सुरक्षा एवं सत्यापन" : "Security & Verification"}
                </p>
                <p className="text-xs font-bold text-emerald-800 mt-1">
                  {currentLanguage === "hi" ? "ओटीपी द्वारा सत्यापित खाता" : "Verified Profile via SMS OTP"}
                </p>
              </div>
            </div>

            {/* Service Account Type Settings */}
            <div className="pt-2">
              <p className="text-[10px] font-black uppercase text-stone-400 tracking-wider leading-none mb-3">
                {currentLanguage === "hi" ? "खाता प्रकार (Account Type) बदलें" : "Change Account Type"}
              </p>
              <div className="grid grid-cols-3 gap-1.5 font-sans">
                {(["seeker", "provider", "both"] as AccountType[]).map((type) => {
                  const isActive = currentType === type;
                  const label = type === "seeker" 
                    ? (currentLanguage === "hi" ? "केवल ग्राहक" : "Seeker Only")
                    : type === "provider"
                    ? (currentLanguage === "hi" ? "केवल प्रदाता" : "Provider Only")
                    : (currentLanguage === "hi" ? "दोनों मोड" : "Both Mode");
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        if (!isActive) {
                          setPendingType(type);
                        }
                      }}
                      className={`py-2 px-1 text-[10px] md:text-xs font-extrabold rounded-xl text-center border cursor-pointer transition ${
                        isActive
                          ? "bg-emerald-600 text-white border-emerald-700 shadow-sm"
                          : "bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-dashed border-stone-200 font-sans">
            {/* Logout button */}
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="px-4 py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-extrabold text-xs md:text-sm rounded-2xl transition flex items-center justify-center space-x-2 cursor-pointer"
              id="profile-logout-btn"
            >
              <LogOut className="h-4 w-4 text-stone-600" />
              <span>{t("logout")}</span>
            </button>

            {/* Delete account button */}
            <button
              onClick={() => {
                onDeleteAccount();
                onClose();
              }}
              className="px-4 py-3 bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-xs md:text-sm rounded-2xl border border-red-200/40 transition flex items-center justify-center space-x-2 cursor-pointer"
              id="profile-delete-btn"
            >
              <Trash2 className="h-4 w-4 text-red-600" />
              <span>{currentLanguage === "hi" ? "खाता हटाएँ" : "Delete Profile"}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Confirmation Popup */}
      {pendingType && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md animate-fade-in" id="confirm-popup-overlay">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-stone-100 text-stone-900 animate-scale-up space-y-4" id="confirm-popup-container">
            <div className="flex items-center space-x-2.5 text-amber-600">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              <h4 className="text-base font-black tracking-tight leading-tight">
                {getPopupExplanation(pendingType).title}
              </h4>
            </div>
            
            <p className="text-xs text-stone-600 font-semibold leading-relaxed">
              {getPopupExplanation(pendingType).body}
            </p>

            <div className="bg-stone-50 border border-stone-100 p-3 rounded-2xl text-[11px] font-bold text-stone-700">
              {getPopupExplanation(pendingType).alert}
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-sans pt-2">
              <button
                type="button"
                onClick={() => setPendingType(null)}
                className="py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 font-extrabold text-xs rounded-xl transition cursor-pointer text-center"
                id="cancel-confirm-btn"
              >
                {currentLanguage === "hi" ? "रद्द करें" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeAccountType(pendingType);
                  setPendingType(null);
                }}
                className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition cursor-pointer text-center"
                id="proceed-confirm-btn"
              >
                {currentLanguage === "hi" ? "आगे बढ़ें" : "Proceed"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
