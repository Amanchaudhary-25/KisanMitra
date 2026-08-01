import React, { useState } from "react";
import { Language, UserProfile, UserRole, AccountType } from "../types";
import { translations, languagesList } from "../translations";
import { Globe, Users, Tractor, LogOut, HelpCircle, User, Trash2, Palette, Sun, Moon, Eye, Check, Download, PlusCircle } from "lucide-react";
import { ProfileModal } from "./ProfileModal";

interface NavbarProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  onToggleRole: () => void;
  onDeleteAccount: () => void;
  theme: "light" | "black" | "eyesight";
  onThemeChange: (theme: "light" | "black" | "eyesight") => void;
  onChangeAccountType: (newType: AccountType) => void;
  hasServiceListing: boolean;
  onRegisterService?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLanguage,
  onLanguageChange,
  currentUser,
  onLogout,
  onOpenAuth,
  onToggleRole,
  onDeleteAccount,
  theme,
  onThemeChange,
  onChangeAccountType,
  hasServiceListing,
  onRegisterService,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBtn, setShowInstallBtn] = useState(false);

  React.useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    if (window.matchMedia("(display-mode: standalone)").matches) {
      setShowInstallBtn(false);
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
    if (isIOS && !isStandalone) {
      setShowInstallBtn(true);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    if (isIOS && !deferredPrompt) {
      alert(
        currentLanguage === "hi"
          ? "📲 आईफोन/आईपैड (iOS) पर किसानमित्र ऐप डाउनलोड करने के लिए:\n1. नीचे सफारी (Safari) ब्राउज़र के 'Share' (शेयर) बटन पर क्लिक करें।\n2. 'Add to Home Screen' (होम स्क्रीन में जोड़ें) विकल्प चुनें।"
          : "📲 To download KisanMitra App on your iPhone/iPad:\n1. Tap the 'Share' button in your Safari browser.\n2. Scroll down and select 'Add to Home Screen'!"
      );
      return;
    }

    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User PWA installation choice: ${outcome}`);
    setDeferredPrompt(null);
    setShowInstallBtn(false);
  };

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-40 w-full bg-emerald-800 text-white p-3 md:py-4 shadow-lg border-b-4 border-emerald-950 mb-6">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
        {/* Logo */}
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="bg-white p-2 md:p-2.5 rounded-2xl text-emerald-800 shadow-inner flex items-center justify-center shrink-0">
            <Tractor className="h-5 w-5 md:h-6 md:w-6" id="app-logo-icon" />
          </div>
          <div>
            <span className="text-lg md:text-2xl font-black tracking-tight text-white flex items-center leading-none">
              {t("appName")}
              <span className="text-[9px] md:text-[10px] bg-emerald-700/60 text-emerald-200 border border-emerald-600/50 font-bold px-2 py-0.5 rounded-full ml-2 uppercase tracking-wider">
                Beta
              </span>
            </span>
            <p className="text-[8px] md:text-[9px] text-emerald-200/90 hidden sm:block tracking-widest uppercase font-semibold mt-1">
              Empowering Indian Agriculture • किसान मित्र
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2.5 md:gap-4 w-full sm:w-auto justify-start sm:justify-end">
          {/* PWA Install Button */}
          {showInstallBtn && (
            <button
              onClick={handleInstallClick}
              className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-stone-950 font-extrabold text-[10px] sm:text-xs px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl transition shadow-md hover:scale-[1.03] active:scale-[0.98] flex items-center space-x-1 sm:space-x-1.5 cursor-pointer border border-amber-300 animate-pulse shrink-0"
              id="pwa-install-btn"
              title={currentLanguage === "hi" ? "किसानमित्र ऐप डाउनलोड करें" : "Download KisanMitra App"}
            >
              <Download className="h-3.5 w-3.5 text-stone-900 animate-bounce" />
              <span>{currentLanguage === "hi" ? "ऐप डाउनलोड" : "Download App"}</span>
            </button>
          )}

          {/* Language Dropdown */}
          <div className="relative flex items-center bg-emerald-900/60 hover:bg-emerald-900/85 border border-emerald-700/50 transition rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-white">
            <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 sm:mr-1.5 text-emerald-300 shrink-0" />
            <select
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent border-none text-[10px] sm:text-xs font-extrabold focus:outline-none cursor-pointer pr-1 text-white uppercase tracking-wider"
              id="language-select"
            >
              {languagesList.map((lang) => (
                <option key={lang.code} value={lang.code} className="text-stone-900 font-sans">
                  {lang.native}
                </option>
              ))}
            </select>
          </div>

          {/* Direct Click Theme Switcher */}
          <button
            onClick={() => {
              if (theme === "light") {
                onThemeChange("black");
              } else if (theme === "black") {
                onThemeChange("eyesight");
              } else {
                onThemeChange("light");
              }
            }}
            className="bg-emerald-900/60 hover:bg-emerald-900/85 border border-emerald-700/50 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl text-white transition flex items-center justify-center shadow-md relative cursor-pointer"
            title={
              theme === "light"
                ? currentLanguage === "hi" ? "डार्क मोड पर स्विच करें" : "Switch to Dark Mode"
                : theme === "black"
                ? currentLanguage === "hi" ? "आंखों के अनुकूल मोड पर स्विच करें" : "Switch to Eyesight Mode"
                : currentLanguage === "hi" ? "लाइट मोड पर स्विच करें" : "Switch to Light Mode"
            }
            id="theme-click-trigger"
          >
            {theme === "light" && <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-300" />}
            {theme === "black" && <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-sky-200" />}
            {theme === "eyesight" && <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-300" />}
          </button>

          {/* User Section */}
          {currentUser ? (
            <div className="flex items-center flex-wrap gap-1.5 sm:gap-2.5 md:gap-3">
              {/* Role Toggle or Register Service Button */}
              {hasServiceListing ? (
                // They have registered services, show the normal dashboard switcher
                (currentUser.accountType === "both" || !currentUser.accountType) && (
                  <button
                    onClick={onToggleRole}
                    className={`flex items-center space-x-1 sm:space-x-1.5 px-2 py-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-extrabold transition shadow-md border-b-2 ${
                      currentUser.role === "provider"
                        ? "bg-amber-500 hover:bg-amber-600 text-white border-amber-750"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800"
                    }`}
                    id="role-toggle-btn"
                  >
                    <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span className="hidden sm:inline">
                      {currentUser.role === "provider" ? t("provider") : t("farmer")}
                    </span>
                  </button>
                )
              ) : (
                // They have NOT registered any service yet
                (currentUser.accountType === "both" || currentUser.accountType === "provider" || !currentUser.accountType) && (
                  currentUser.role === "farmer" ? (
                    // Show Register Service button to go to registration form
                    <button
                      onClick={onRegisterService}
                      className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-extrabold transition shadow-md bg-amber-500 hover:bg-amber-600 text-white border-b-2 border-amber-700 cursor-pointer"
                      id="navbar-register-service-btn"
                    >
                      <PlusCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span>
                        {t("registerService")}
                      </span>
                    </button>
                  ) : (
                    // Show a Cancel/Go Back to Farmer button if they are in the Provider dashboard on the list-service tab
                    (currentUser.accountType === "both" || !currentUser.accountType) && (
                      <button
                        onClick={onToggleRole}
                        className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-extrabold transition shadow-md bg-stone-500 hover:bg-stone-600 text-white border-b-2 border-stone-700 cursor-pointer"
                        id="navbar-cancel-register-btn"
                      >
                        <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        <span>
                          {currentLanguage === "hi" ? "किसान होमपेज" : "Farmer Mode"}
                        </span>
                      </button>
                    )
                  )
                )
              )}

              {/* Profile Badge (Clickable button to open dashboard modal) */}
              <button
                onClick={() => setProfileOpen(true)}
                className="flex items-center space-x-1.5 bg-emerald-900/40 hover:bg-emerald-900/60 border border-emerald-700/40 px-2 py-1 sm:px-3 sm:py-1.5 rounded-xl sm:rounded-2xl shadow-inner text-left cursor-pointer transition max-w-[130px] sm:max-w-none"
                title={currentLanguage === "hi" ? "प्रोफ़ाइल विवरण" : "View Profile"}
                id="profile-badge-btn"
              >
                <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-lg sm:rounded-xl bg-white text-emerald-800 flex items-center justify-center font-black text-[10px] sm:text-xs uppercase shadow shrink-0">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="text-left font-sans leading-none truncate flex-1">
                  <p className="text-[10px] sm:text-xs font-bold text-white truncate max-w-[55px] sm:max-w-[90px] md:max-w-none">{currentUser.name}</p>
                  <p className="text-[8px] sm:text-[9px] text-emerald-300 font-bold mt-0.5 truncate max-w-[55px] sm:max-w-[90px] md:max-w-none">{currentUser.village}</p>
                </div>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center space-x-1.5 bg-white hover:bg-stone-100 text-emerald-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl text-[10px] sm:text-xs font-extrabold transition shadow-md hover:scale-[1.02] duration-200 cursor-pointer"
              id="login-register-btn"
            >
              <User className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-800 shrink-0" />
              <span>{t("enterDetails")}</span>
            </button>
          )}
        </div>
      </div>
    </div>

      {/* Professional Profile Dashboard Modal */}
      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        currentUser={currentUser}
        onLogout={onLogout}
        onDeleteAccount={onDeleteAccount}
        currentLanguage={currentLanguage}
        onChangeAccountType={onChangeAccountType}
        hasServiceListing={hasServiceListing}
      />
    </header>
  );
};
