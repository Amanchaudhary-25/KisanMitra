import React, { useState, useEffect } from "react";
import { Language, UserProfile, UserRole, AccountType } from "../types";
import { translations, languagesList } from "../translations";
import { Tractor, Phone, MapPin, User, ArrowRight, ShieldCheck, Sparkles, Check, Moon, Sun, Eye, ChevronRight, Palette } from "lucide-react";
import { auth, isFirebaseConfigured } from "../lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";


interface AuthModalProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  theme: "light" | "black" | "eyesight";
  onThemeChange: (theme: "light" | "black" | "eyesight") => void;
  onSaveProfile: (profile: UserProfile) => void;
  onClose?: () => void;
  initialProfile?: UserProfile | null;
}

const INDIAN_STATES = [
  "Punjab", "Haryana", "Rajasthan", "Uttar Pradesh", "Gujarat", 
  "Maharashtra", "Madhya Pradesh", "Bihar", "West Bengal", "Andhra Pradesh", 
  "Telangana", "Karnataka", "Tamil Nadu", "Kerala", "Odisha", "Assam", 
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Chhattisgarh", "Uttarakhand"
];

export const AuthModal: React.FC<AuthModalProps> = ({
  currentLanguage,
  onLanguageChange,
  theme,
  onThemeChange,
  onSaveProfile,
  onClose,
  initialProfile,
}) => {
  // Mode selection: "login" or "register"
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  
  // OTP state tracking
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [generatedOtp, setGeneratedOtp] = useState<string>("");
  const [userOtp, setUserOtp] = useState<string>("");
  const [smsNotification, setSmsNotification] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const [otpError, setOtpError] = useState<string>("");
  const [resendCountdown, setResendCountdown] = useState<number>(0);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState<boolean>(false);
  const [confirmationResult, setConfirmationResult] = useState<any>(null);


  // Registration Form fields
  const [role, setRole] = useState<UserRole>("farmer");
  const [accountType, setAccountType] = useState<AccountType>("both");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("Punjab");

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  // Populate from initialProfile if any
  useEffect(() => {
    if (initialProfile) {
      setName(initialProfile.name || "");
      setPhone(initialProfile.phone || "");
      setVillage(initialProfile.village || "");
      setDistrict(initialProfile.district || "");
      setState(initialProfile.state || "Punjab");
      setRole(initialProfile.role || "farmer");
      setAccountType(initialProfile.accountType || "both");
    }
  }, [initialProfile]);

  // Handle countdown timer
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  // Helper theme styling dictionary
  const themeStyles = (() => {
    if (theme === "black") {
      return {
        bg: "bg-zinc-900 border-zinc-850 text-zinc-100",
        input: "bg-zinc-800 border-zinc-700 text-zinc-100 focus:ring-emerald-500/20 focus:border-emerald-500 disabled:opacity-50 disabled:bg-zinc-850",
        label: "text-zinc-300",
        btnPrimary: "bg-green-600 hover:bg-green-700 text-white",
        btnSecondary: "bg-zinc-800 hover:bg-zinc-750 text-zinc-200 border-zinc-700",
        hr: "border-zinc-800",
        cardActive: "border-green-600 bg-zinc-800 text-green-400",
        cardInactive: "border-zinc-800 hover:border-zinc-750 text-zinc-400",
        accentText: "text-green-400",
        modalOverlay: "bg-black/85 backdrop-blur-md",
        headerBanner: "bg-zinc-950 border-b border-zinc-850 text-white"
      };
    } else if (theme === "eyesight") {
      return {
        bg: "bg-[#fffcf7] border-amber-200 text-[#4a2e1b]",
        input: "bg-[#faf5eb] border-amber-200 text-[#4a2e1b] focus:ring-amber-500/20 focus:border-amber-500 disabled:opacity-50 disabled:bg-amber-50/40",
        label: "text-[#5c3e2b]",
        btnPrimary: "bg-amber-700 hover:bg-amber-800 text-white",
        btnSecondary: "bg-amber-50 hover:bg-amber-100 text-[#4a2e1b] border-amber-200",
        hr: "border-amber-100",
        cardActive: "border-amber-700 bg-amber-50 text-amber-950",
        cardInactive: "border-amber-100 hover:border-amber-200 text-amber-800",
        accentText: "text-amber-700",
        modalOverlay: "bg-[#1c130c]/75 backdrop-blur-sm",
        headerBanner: "bg-[#FAF1E4] border-b border-amber-200 text-[#4a2e1b]"
      };
    } else {
      // Light mode default
      return {
        bg: "bg-white border-stone-200 text-stone-900",
        input: "bg-stone-50 border-stone-200 text-stone-800 focus:ring-emerald-500/20 focus:border-emerald-500 disabled:opacity-50 disabled:bg-stone-100/50",
        label: "text-stone-600",
        btnPrimary: "bg-emerald-600 hover:bg-emerald-700 text-white",
        btnSecondary: "bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-200",
        hr: "border-stone-100",
        cardActive: "border-emerald-600 bg-emerald-50 text-emerald-950",
        cardInactive: "border-stone-200 hover:border-stone-300 text-stone-700",
        accentText: "text-emerald-700",
        modalOverlay: "bg-stone-900/60 backdrop-blur-sm",
        headerBanner: "bg-emerald-700 border-b border-emerald-850 text-white"
      };
    }
  })();

  // Save/Complete registration or login profile local helper
  const completeAuthSuccess = () => {
    // Clear SMS Notification
    setSmsNotification(null);

    const accountsRaw = localStorage.getItem("kisan_accounts");
    const accounts: UserProfile[] = accountsRaw ? JSON.parse(accountsRaw) : [];
    const matchedAccount = accounts.find((acc) => acc.phone === phone.trim());

    if (authMode === "login") {
      if (matchedAccount) {
        onSaveProfile(matchedAccount);
      } else {
        setOtpError(t("wrongOtp"));
      }
    } else {
      // Register Mode - Save new profile
      const newProfile: UserProfile = {
        id: "usr-" + Math.random().toString(36).substring(2, 11),
        name: name.trim(),
        phone: phone.trim(),
        role: accountType === "provider" ? "provider" : "farmer",
        accountType,
        village: village.trim(),
        district: district.trim(),
        state,
        language: currentLanguage,
      };

      const updatedAccounts = [...accounts.filter(a => a.phone !== phone.trim()), newProfile];
      localStorage.setItem("kisan_accounts", JSON.stringify(updatedAccounts));
      onSaveProfile(newProfile);
    }
  };

  // Trigger simulated or Firebase OTP sending
  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setOtpError("");

    // Validate inputs
    if (!phone.trim() || phone.length < 10) {
      setError(currentLanguage === "hi" ? "कृपया एक मान्य 10-अंकीय फ़ोन नंबर दर्ज करें" : "Please enter a valid 10-digit phone number");
      return;
    }

    if (authMode === "register") {
      if (!name.trim()) {
        setError(currentLanguage === "hi" ? "कृपया अपना नाम दर्ज करें" : "Please enter your full name");
        return;
      }
      if (!village.trim()) {
        setError(currentLanguage === "hi" ? "कृपया अपने गाँव का नाम दर्ज करें" : "Please enter your village");
        return;
      }
      if (!district.trim()) {
        setError(currentLanguage === "hi" ? "कृपया अपने जिले/शहर का नाम दर्ज करें" : "Please enter your city/district");
        return;
      }
    } else {
      // Login mode - verify phone is already registered
      const accountsRaw = localStorage.getItem("kisan_accounts");
      const accounts: UserProfile[] = accountsRaw ? JSON.parse(accountsRaw) : [];
      const matchedAccount = accounts.find((acc) => acc.phone === phone.trim());

      if (!matchedAccount) {
        setError(currentLanguage === "hi" 
          ? "यह नंबर पंजीकृत नहीं है। कृपया नया खाता बनाने के लिए 'पंजीकरण' चुनें।" 
          : "This number is not registered. Please switch to 'Register' to create a new profile.");
        return;
      }
    }

    let formattedPhone = phone.trim();
    if (formattedPhone.length === 10) {
      formattedPhone = `+91${formattedPhone}`;
    }

    // IF Firebase Client is Configured, run Real Phone OTP
    if (isFirebaseConfigured && auth) {
      try {
        // Reset or clear previous recaptcha container content
        const container = document.getElementById("recaptcha-container-wrapper");
        if (container) {
          container.innerHTML = '<div id="recaptcha-container"></div>';
        }

        const appVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
          size: "invisible",
          callback: () => {
            console.log("reCAPTCHA solved, proceeding with OTP send");
          }
        });

        signInWithPhoneNumber(auth, formattedPhone, appVerifier)
          .then((result) => {
            setConfirmationResult(result);
            setOtpSent(true);
            setResendCountdown(30);
            
            setSmsNotification(currentLanguage === "hi"
              ? `🔥 रीयल-टाइम ओटीपी कोड आपके फोन +91${phone} पर भेजा गया है! कोड प्राप्त होने पर नीचे दर्ज करें।`
              : `🔥 Real OTP code sent to your phone +91${phone}! Enter the code received in SMS below.`);
          })
          .catch((err: any) => {
            console.error("Firebase Auth sign in failed:", err);
            setError(currentLanguage === "hi"
              ? `ओटीपी भेजने में विफल: ${err.message || "कृपया बाद में पुनः प्रयास करें"}`
              : `OTP delivery failed: ${err.message || "Please try again later"}`);
          });
      } catch (err: any) {
        console.error("Firebase Recaptcha init failed:", err);
        setError(`Recaptcha error: ${err.message}`);
      }
      return;
    }

    // Otherwise use Simulation fallback
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);

    // Call simulated SMS backend
    fetch("/api/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: phone.trim(), code }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.simulated) {
          // If simulated, auto-fill for frictionless testing
          setUserOtp(code);
          setSmsNotification(data.message);
        } else {
          // Real Twilio successfully sent! Do not auto-fill.
          setUserOtp("");
          setSmsNotification(currentLanguage === "hi" 
            ? `✅ असली ओटीपी +91${phone} पर भेजा गया है!` 
            : `✅ Real OTP has been sent to your mobile number +91${phone}!`);
        }
      })
      .catch((err) => {
        console.error("SMS API error:", err);
        setUserOtp(code);
        setSmsNotification(`💬 SMS Alert (Offline Fallback):\nKisanMitra One-Time Password is ${code}. Verify to log in securely.`);
      });

    setOtpSent(true);
    setResendCountdown(30);
  };

  // Verify entered OTP & Complete login/registration
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");

    if (isFirebaseConfigured && auth && confirmationResult) {
      confirmationResult.confirm(userOtp)
        .then((result: any) => {
          console.log("Firebase Phone Auth code verified successfully!", result.user);
          completeAuthSuccess();
        })
        .catch((err: any) => {
          console.error("Firebase confirm code failed:", err);
          setOtpError(currentLanguage === "hi"
            ? "गलत ओटीपी कोड! कृपया पुन: प्रयास करें।"
            : "Invalid OTP code! Please check the SMS and try again.");
        });
    } else {
      if (userOtp !== generatedOtp) {
        setOtpError(t("wrongOtp"));
        return;
      }
      completeAuthSuccess();
    }
  };


  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${themeStyles.modalOverlay} overflow-y-auto`}>
      <div className={`w-full max-w-xl rounded-3xl shadow-2xl border overflow-hidden transform transition-all duration-300 scale-100 my-8 ${themeStyles.bg}`}>
        
        {/* Real-time high-visibility visual mock mobile phone alert */}
        {smsNotification && (
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 font-sans text-xs md:text-sm shadow-xl flex items-start space-x-3 border-b-4 border-amber-700 animate-bounce">
            <div className="p-1.5 bg-white/20 rounded-xl">
              <span className="text-xl">💬</span>
            </div>
            <div className="flex-1">
              <p className="font-extrabold uppercase tracking-wider text-[10px] text-amber-100 leading-none">Simulated SMS Message Received</p>
              <p className="font-mono text-xs mt-1.5 font-bold leading-normal bg-amber-950/20 p-2 rounded-xl border border-white/10">{smsNotification}</p>
              <p className="text-[10px] text-amber-100/90 mt-1 font-semibold italic">✨ Note: We have automatically filled the OTP input field with this code for your convenience!</p>
            </div>
            <button 
              onClick={() => setSmsNotification(null)}
              className="bg-white/20 hover:bg-white/30 text-white font-black h-6 w-6 rounded-lg flex items-center justify-center text-xs transition shrink-0"
            >
              ✕
            </button>
          </div>
        )}

        {/* Dynamic Theme switcher and Language Selector in Header */}
        <div className="p-3 bg-stone-900/5 flex flex-wrap gap-2 justify-between items-center text-xs border-b border-stone-200/40">
          
          {/* Theme switcher */}
          <div className="relative">
            <button
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="p-1.5 rounded-xl bg-white/80 border border-stone-200/60 text-stone-850 hover:bg-white flex items-center space-x-1 font-bold shadow-sm transition cursor-pointer"
              id="auth-theme-dropdown-trigger"
            >
              <Palette className="h-3.5 w-3.5 text-emerald-600" />
              <span>Theme:</span>
              <span className="text-emerald-700 font-extrabold uppercase text-[10px] bg-emerald-50 px-1.5 py-0.5 rounded-lg">
                {theme}
              </span>
            </button>

            {themeDropdownOpen && (
              <div className="absolute left-0 mt-1.5 bg-white text-stone-850 rounded-2xl border border-stone-200 p-2 shadow-2xl z-50 flex flex-col space-y-1 w-40">
                <button
                  type="button"
                  onClick={() => {
                    onThemeChange("light");
                    setThemeDropdownOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-2 py-1.5 rounded-lg text-xs transition cursor-pointer font-bold ${theme === "light" ? "bg-emerald-50 text-emerald-800" : "hover:bg-stone-50"}`}
                >
                  <Sun className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("theme_light")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onThemeChange("black");
                    setThemeDropdownOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-2 py-1.5 rounded-lg text-xs transition cursor-pointer font-bold ${theme === "black" ? "bg-stone-100 text-stone-900" : "hover:bg-stone-50"}`}
                >
                  <Moon className="h-3.5 w-3.5 text-blue-500" />
                  <span>{t("theme_black")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onThemeChange("eyesight");
                    setThemeDropdownOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-2 py-1.5 rounded-lg text-xs transition cursor-pointer font-bold ${theme === "eyesight" ? "bg-amber-50 text-amber-900" : "hover:bg-stone-50"}`}
                >
                  <Eye className="h-3.5 w-3.5 text-orange-500" />
                  <span>{t("theme_eyesight")}</span>
                </button>
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="flex items-center space-x-1">
            <select
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-white/80 border border-stone-300 text-stone-800 text-[11px] rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 font-bold"
              id="auth-lang-switcher"
            >
              {languagesList.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Banner */}
        <div className={`px-6 py-5 text-center relative ${themeStyles.headerBanner}`}>
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-stone-500 hover:text-stone-800 bg-white/25 hover:bg-white/40 p-1.5 rounded-full text-xs font-bold shadow-sm transition cursor-pointer"
              id="auth-close-btn"
            >
              ✕
            </button>
          )}
          
          <div className="inline-flex bg-white/20 p-2.5 rounded-2xl mb-1.5 shadow-inner">
            <Tractor className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight flex items-center justify-center space-x-1.5">
            <span>{t("appName")}</span>
            <Sparkles className="h-4 w-4 text-amber-300 fill-amber-300 animate-pulse" />
          </h2>
          <p className="text-[11px] font-bold opacity-90 mt-1 max-w-sm mx-auto leading-tight">
            {t("tagline")}
          </p>
        </div>

        {/* Auth Mode Toggle Tabs (Only shown if OTP is not yet sent) */}
        {!otpSent && (
          <div className="px-6 pt-4">
            <div className={`flex border rounded-2xl overflow-hidden p-1 ${theme === "black" ? "border-zinc-850 bg-zinc-950" : theme === "eyesight" ? "border-amber-200 bg-[#faf5eb]" : "border-stone-100 bg-stone-50"}`}>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setError("");
                }}
                className={`flex-1 text-center py-2.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                  authMode === "register"
                    ? themeStyles.btnPrimary + " shadow-md"
                    : "text-stone-500 hover:text-stone-700"
                }`}
                id="toggle-register-btn"
              >
                📝 {currentLanguage === "hi" ? "नया पंजीकरण" : "Register Profile"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setError("");
                }}
                className={`flex-1 text-center py-2.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                  authMode === "login"
                    ? themeStyles.btnPrimary + " shadow-md"
                    : "text-stone-500 hover:text-stone-700"
                }`}
                id="toggle-login-btn"
              >
                🔑 {currentLanguage === "hi" ? "सीधा लॉगिन" : "Direct Number Login"}
              </button>
            </div>
          </div>
        )}

        {/* MAIN FORM CONTAINER */}
        <div className="p-6">
          {/* Firebase / Sandbox status badge */}
          {isFirebaseConfigured ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-[11px] font-bold py-2 px-3 rounded-xl mb-4 flex items-center justify-between shadow-sm">
              <span className="flex items-center space-x-1.5">
                <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse shrink-0"></span>
                <span>⚡ Real Firebase Phone OTP Active</span>
              </span>
              <span className="text-[9px] bg-emerald-500/20 px-1.5 py-0.5 rounded font-black tracking-wider">REAL CARRIER SMS</span>
            </div>
          ) : (
            <div className="bg-amber-500/10 border border-amber-500/30 text-amber-700 text-[11px] font-bold py-2.5 px-3 rounded-xl mb-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 bg-amber-500 rounded-full shrink-0"></span>
                  <span>🧪 Simulated OTP Sandbox Mode Active</span>
                </span>
                <span className="text-[9px] bg-amber-500/20 px-1.5 py-0.5 rounded font-black tracking-wider">SANDBOX</span>
              </div>
              <p className="text-[9px] text-amber-600/80 mt-1 font-semibold leading-tight">
                To trigger real SMS deliveries, configure your Firebase Web client keys in environment secrets.
              </p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-800 text-xs font-extrabold p-3 rounded-2xl border border-red-200 mb-4 animate-shake">
              ⚠️ {error}
            </div>
          )}

          {/* REGISTRATION FORM (arranged in 2 beautiful columns) */}
          {authMode === "register" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Name Column */}
                <div className="space-y-1">
                  <label className={`text-xs font-extrabold block ${themeStyles.label}`}>{t("fullName")} *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                      <User className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Baldev Singh"
                      disabled={otpSent}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 transition ${themeStyles.input}`}
                      required
                      id="profile-name"
                    />
                  </div>
                </div>

                {/* Number Column */}
                <div className="space-y-1">
                  <label className={`text-xs font-extrabold block ${themeStyles.label}`}>{t("phoneNumber")} *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      placeholder="e.g. 9876543210"
                      disabled={otpSent}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 transition font-mono ${themeStyles.input}`}
                      required
                      id="phone-input"
                    />
                  </div>
                </div>

                {/* Village Column */}
                <div className="space-y-1">
                  <label className={`text-xs font-extrabold block ${themeStyles.label}`}>{t("village")} *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      placeholder="e.g. Moga"
                      disabled={otpSent}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 transition ${themeStyles.input}`}
                      required
                      id="profile-village"
                    />
                  </div>
                </div>

                {/* City / District Column */}
                <div className="space-y-1">
                  <label className={`text-xs font-extrabold block ${themeStyles.label}`}>{t("district")} / City *</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Ludhiana"
                    disabled={otpSent}
                    className={`w-full px-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 transition ${themeStyles.input}`}
                    required
                    id="profile-district"
                  />
                </div>

                {/* State Column */}
                <div className="space-y-1">
                  <label className={`text-xs font-extrabold block ${themeStyles.label}`}>{t("state")} *</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    disabled={otpSent}
                    className={`w-full px-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 transition ${themeStyles.input} cursor-pointer`}
                    id="profile-state"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Choose Account Type Column */}
                <div className="space-y-1.5 md:col-span-2">
                  <label className={`text-xs font-extrabold block ${themeStyles.label}`}>
                    {currentLanguage === "hi" ? "खाता प्रकार (Account Type) *" : "Account Type *"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      disabled={otpSent}
                      onClick={() => setAccountType("seeker")}
                      className={`px-3 py-2.5 rounded-2xl border text-center transition flex flex-col justify-center items-center h-auto cursor-pointer disabled:opacity-50 ${
                        accountType === "seeker" ? themeStyles.cardActive : themeStyles.cardInactive
                      }`}
                      id="acct-seeker-btn"
                    >
                      <span className="text-xs font-black leading-none">
                        {currentLanguage === "hi" ? "केवल ग्राहक (सेवा चाहिए)" : "Need Services"}
                      </span>
                      <span className="text-[9px] opacity-75 mt-1 font-semibold">
                        {currentLanguage === "hi" ? "मजदूर, ट्रैक्टर आदि बुक करने के लिए" : "Seek tractor, labor nearby"}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={otpSent}
                      onClick={() => setAccountType("provider")}
                      className={`px-3 py-2.5 rounded-2xl border text-center transition flex flex-col justify-center items-center h-auto cursor-pointer disabled:opacity-50 ${
                        accountType === "provider" ? themeStyles.cardActive : themeStyles.cardInactive
                      }`}
                      id="acct-provider-btn"
                    >
                      <span className="text-xs font-black leading-none">
                        {currentLanguage === "hi" ? "केवल प्रदाता (काम चाहिए)" : "Provide Services"}
                      </span>
                      <span className="text-[9px] opacity-75 mt-1 font-semibold">
                        {currentLanguage === "hi" ? "अपनी सेवाएं/गाड़ियां किराए पर देने के लिए" : "Rent out equipment/labor"}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={otpSent}
                      onClick={() => setAccountType("both")}
                      className={`px-3 py-2.5 rounded-2xl border text-center transition flex flex-col justify-center items-center h-auto cursor-pointer disabled:opacity-50 ${
                        accountType === "both" ? themeStyles.cardActive : themeStyles.cardInactive
                      }`}
                      id="acct-both-btn"
                    >
                      <span className="text-xs font-black leading-none">
                        {currentLanguage === "hi" ? "दोनों (जरूरत और प्रदाता)" : "Both (Need & Provide)"}
                      </span>
                      <span className="text-[9px] opacity-75 mt-1 font-semibold">
                        {currentLanguage === "hi" ? "दोनों सुविधाओं का लाभ उठाने के लिए" : "Access all features & switch anytime"}
                      </span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Action Buttons for Registration */}
              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleRequestOtp}
                  className={`w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm py-3 px-4 rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer ${themeStyles.btnPrimary}`}
                  id="request-otp-btn-register"
                >
                  <span>{currentLanguage === "hi" ? "सत्यापित करें और ओटीपी भेजें" : "Verify & Send OTP"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="pt-2 border-t border-dashed border-stone-200 mt-4 space-y-4">
                  <div className="bg-emerald-50 text-emerald-950 p-3.5 rounded-2xl border border-emerald-200/50 flex items-start space-x-2 text-xs">
                    <span className="text-base">🚀</span>
                    <div>
                      <p className="font-extrabold">{currentLanguage === "hi" ? "ओटीपी भेजा गया!" : "OTP Sent Successfully!"}</p>
                      <p className="text-[10px] opacity-80 mt-0.5">{currentLanguage === "hi" ? "नीचे दिया गया 4-अंकीय ओटीपी सत्यापित करके पंजीकरण पूरा करें।" : "Complete registration by typing and verifying the code below."}</p>
                    </div>
                  </div>

                  {/* OTP Digits input */}
                  <form onSubmit={handleVerifyOtp} className="space-y-3">
                    {otpError && (
                      <div className="bg-red-50 text-red-800 text-xs font-extrabold p-2.5 rounded-xl border border-red-200 animate-shake">
                        ⚠️ {otpError}
                      </div>
                    )}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-extrabold block text-center ${themeStyles.label}`}>{t("enterOtp")}</label>
                      <input
                        type="text"
                        maxLength={4}
                        value={userOtp}
                        onChange={(e) => setUserOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="XXXX"
                        className={`w-full py-2.5 text-center text-lg font-black rounded-2xl focus:outline-none focus:ring-2 transition tracking-widest font-mono ${themeStyles.input}`}
                        required
                        id="otp-digits-input"
                      />
                    </div>

                    <div className="flex justify-between items-center text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="text-stone-500 hover:text-stone-800 flex items-center"
                        id="back-to-phone-btn"
                      >
                        ← {currentLanguage === "hi" ? "विवरण बदलें" : "Change Details"}
                      </button>

                      {resendCountdown > 0 ? (
                        <span className="text-stone-400">
                          Resend in {resendCountdown}s
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            const code = Math.floor(1000 + Math.random() * 9000).toString();
                            setGeneratedOtp(code);
                            
                            fetch("/api/send-otp", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ phone: phone.trim(), code }),
                            })
                              .then((res) => res.json())
                              .then((data) => {
                                if (data.simulated) {
                                  setUserOtp(code);
                                  setSmsNotification(`💬 SMS Alert:\nKisanMitra OTP has been resent. Your verification code is ${code}.`);
                                } else {
                                  setUserOtp("");
                                  setSmsNotification(currentLanguage === "hi" 
                                    ? `✅ नया असली ओटीपी +91${phone} पर भेजा गया है!` 
                                    : `✅ New Real OTP has been resent to your mobile number +91${phone}!`);
                                }
                              })
                              .catch(() => {
                                setUserOtp(code);
                                setSmsNotification(`💬 SMS Alert:\nKisanMitra OTP has been resent. Your verification code is ${code}.`);
                              });

                            setResendCountdown(30);
                          }}
                          className={`hover:underline ${themeStyles.accentText}`}
                          id="resend-otp-btn"
                        >
                          {currentLanguage === "hi" ? "पुनः भेजें" : "Resend OTP"}
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      className={`w-full font-extrabold text-xs md:text-sm py-3 px-4 rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer ${themeStyles.btnPrimary}`}
                      id="verify-otp-submit"
                    >
                      <span>✨ {currentLanguage === "hi" ? "सत्यापित करें और पंजीकरण करें" : "Verify & Complete Registration"}</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* DIRECT PHONE LOGIN FORM */}
          {authMode === "login" && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className={`text-xs font-extrabold block ${themeStyles.label}`}>{t("phoneNumber")}</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                    <Phone className="h-4 w-4" />
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="e.g. 9876543210"
                    disabled={otpSent}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 transition font-mono ${themeStyles.input}`}
                    required
                    id="phone-input-login"
                  />
                </div>
                <p className="text-[10px] text-stone-400 font-semibold leading-normal">
                  {currentLanguage === "hi" ? "पहले से पंजीकृत होने पर केवल अपना फ़ोन नंबर दर्ज करके लॉगिन करें।" : "Use only your phone number to sign in securely if you have registered previously."}
                </p>
              </div>

              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleRequestOtp}
                  className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm py-3 px-4 rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer ${themeStyles.btnPrimary}`}
                  id="request-otp-btn-login"
                >
                  <span>{t("sendOtp")}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="pt-2 border-t border-dashed border-stone-200 mt-2 space-y-4">
                  
                  {/* Enter OTP */}
                  <form onSubmit={handleVerifyOtp} className="space-y-3">
                    {otpError && (
                      <div className="bg-red-50 text-red-800 text-xs font-extrabold p-2.5 rounded-xl border border-red-200 animate-shake">
                        ⚠️ {otpError}
                      </div>
                    )}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-extrabold block text-center ${themeStyles.label}`}>{t("enterOtp")}</label>
                      <input
                        type="text"
                        maxLength={4}
                        value={userOtp}
                        onChange={(e) => setUserOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="XXXX"
                        className={`w-full py-2.5 text-center text-lg font-black rounded-2xl focus:outline-none focus:ring-2 transition tracking-widest font-mono ${themeStyles.input}`}
                        required
                        id="otp-digits-input-login"
                      />
                    </div>

                    <div className="flex justify-between items-center text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="text-stone-500 hover:text-stone-800"
                        id="back-to-phone-btn"
                      >
                        ← {currentLanguage === "hi" ? "नंबर बदलें" : "Change Number"}
                      </button>

                      {resendCountdown > 0 ? (
                        <span className="text-stone-400">
                          Resend in {resendCountdown}s
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            const code = Math.floor(1000 + Math.random() * 9000).toString();
                            setGeneratedOtp(code);
                            
                            fetch("/api/send-otp", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ phone: phone.trim(), code }),
                            })
                              .then((res) => res.json())
                              .then((data) => {
                                if (data.simulated) {
                                  setUserOtp(code);
                                  setSmsNotification(`💬 SMS Alert:\nKisanMitra login OTP code is ${code}. Please verify to sign in.`);
                                } else {
                                  setUserOtp("");
                                  setSmsNotification(currentLanguage === "hi" 
                                    ? `✅ नया असली ओटीपी +91${phone} पर भेजा गया है!` 
                                    : `✅ New Real OTP has been resent to your mobile number +91${phone}!`);
                                }
                              })
                              .catch(() => {
                                setUserOtp(code);
                                setSmsNotification(`💬 SMS Alert:\nKisanMitra login OTP code is ${code}. Please verify to sign in.`);
                              });

                            setResendCountdown(30);
                          }}
                          className={`hover:underline ${themeStyles.accentText}`}
                          id="resend-otp-btn"
                        >
                          {currentLanguage === "hi" ? "ओटीपी पुनः भेजें" : "Resend OTP"}
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      className={`w-full font-extrabold text-xs md:text-sm py-3 px-4 rounded-2xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer ${themeStyles.btnPrimary}`}
                      id="verify-otp-submit-login"
                    >
                      <span>🔑 {currentLanguage === "hi" ? "सत्यापित करें और लॉगिन करें" : "Verify & Log In"}</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Invisible ReCAPTCHA Container for Firebase Phone Auth */}
        <div id="recaptcha-container-wrapper" className="hidden">
          <div id="recaptcha-container"></div>
        </div>

      </div>
    </div>
  );
};
