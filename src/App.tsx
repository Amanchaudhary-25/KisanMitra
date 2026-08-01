import React, { useState, useEffect } from "react";
import { Booking, Language, Listing, ServiceCategory, UserProfile, CattleListing, Doctor, AccountType } from "./types";
import { translations, languagesList } from "./translations";
import { initialListings, initialCattleListings, initialDoctors } from "./initialData";
import { Navbar } from "./components/Navbar";
import { AuthModal } from "./components/AuthModal";
import { BookingModal } from "./components/BookingModal";
import { ProviderDashboard } from "./components/ProviderDashboard";
import { AiAssistant } from "./components/AiAssistant";
import { CattleModal } from "./components/CattleModal";
import { EquipmentIllustration } from "./components/EquipmentIllustration";
import { TranslatedText } from "./components/TranslatedText";
import { EquipmentIcon } from "./components/EquipmentIcon";
import { SplashScreen } from "./components/SplashScreen";
import { VoiceSearchButton } from "./components/VoiceSearchButton";
import { 
  Tractor, Search, MapPin, Star, Phone, Calendar, Filter, 
  MessageSquare, User, CheckCircle2, ChevronRight, RefreshCw, X, ShieldCheck,
  Stethoscope, Plus, Activity, Sparkles, Heart
} from "lucide-react";

export default function App() {
  // --- States ---
  const [showSplash, setShowSplash] = useState(true);
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en");
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [theme, setTheme] = useState<"light" | "black" | "eyesight">("light");

  const handleThemeChange = (newTheme: "light" | "black" | "eyesight") => {
    setTheme(newTheme);
    localStorage.setItem("kisan_theme", newTheme);
  };

  const renderThemeStyles = () => {
    if (theme === "black") {
      return (
        <style dangerouslySetInnerHTML={{ __html: `
          body { background-color: #09090b !important; color: #f4f4f5 !important; }
          .bg-white, .bg-stone-50, .bg-stone-50\\/50 { background-color: #18181b !important; color: #f4f4f5 !important; }
          .border, .border-stone-200, .border-stone-150 { border-color: #27272a !important; }
          .text-stone-900, .text-stone-800, .text-stone-700, .text-stone-850 { color: #f4f4f5 !important; }
          .text-stone-500, .text-stone-600, .text-stone-400 { color: #a1a1aa !important; }
          .bg-stone-100 { background-color: #27272a !important; color: #f4f4f5 !important; }
          .hover\\:bg-stone-50:hover, .hover\\:bg-stone-100:hover { background-color: #27272a !important; }
          input, select, textarea { background-color: #27272a !important; color: #ffffff !important; border-color: #3f3f46 !important; }
          .text-emerald-800, .text-emerald-700, .text-emerald-600 { color: #4ade80 !important; }
          .bg-emerald-50, .bg-emerald-50\\/50 { background-color: #1b2e1e !important; color: #4ade80 !important; }
          .border-emerald-600 { border-color: #22c55e !important; }
          .bg-emerald-600, .bg-emerald-700, .bg-emerald-800 { background-color: #16a34a !important; color: #ffffff !important; }
          .hover\\:bg-emerald-700:hover, .hover\\:bg-emerald-800:hover { background-color: #15803d !important; }
        `}} />
      );
    } else if (theme === "eyesight") {
      return (
        <style dangerouslySetInnerHTML={{ __html: `
          body { background-color: #faf1e4 !important; color: #4a2e1b !important; }
          .bg-white, .bg-stone-50, .bg-stone-50\\/50 { background-color: #fffcf7 !important; color: #4a2e1b !important; }
          .border, .border-stone-200, .border-stone-150 { border-color: #e6dfd3 !important; }
          .text-stone-900, .text-stone-800, .text-stone-700, .text-stone-850 { color: #4a2e1b !important; }
          .text-stone-500, .text-stone-600, .text-stone-400 { color: #73543f !important; }
          .bg-stone-100 { background-color: #f3eae0 !important; color: #4a2e1b !important; }
          .hover\\:bg-stone-50:hover, .hover\\:bg-stone-100:hover { background-color: #f3eae0 !important; }
          input, select, textarea { background-color: #fffcf7 !important; color: #4a2e1b !important; border-color: #d1c7b7 !important; }
          .text-emerald-800, .text-emerald-700, .text-emerald-600 { color: #b45309 !important; }
          .bg-emerald-50, .bg-emerald-50\\/50 { background-color: #fffbeb !important; color: #b45309 !important; }
          .border-emerald-600 { border-color: #d97706 !important; }
          .bg-emerald-600, .bg-emerald-700, .bg-emerald-800 { background-color: #b45309 !important; color: #ffffff !important; }
          .hover\\:bg-emerald-700:hover, .hover\\:bg-emerald-800:hover { background-color: #92400e !important; }
        `}} />
      );
    }
    return null;
  };
  
  // App views & filters
  const [activeTab, setActiveTab] = useState<"services" | "bookings" | "ai">("services");
  const [portalTab, setPortalTab] = useState<"services" | "cattle" | "doctors" | "construction">("services");
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [cattleListings, setCattleListings] = useState<CattleListing[]>(initialCattleListings);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [providerDashboardInitialTab, setProviderDashboardInitialTab] = useState<"bookings" | "listings" | "add">("bookings");
  
  // Cattle filtering
  const [selectedCattleType, setSelectedCattleType] = useState<"all" | CattleListing["type"]>("all");
  const [showAddCattleModal, setShowAddCattleModal] = useState(false);
  const [doctorConsultSuccessMsg, setDoctorConsultSuccessMsg] = useState<string | null>(null);
  
  // Auth Modal & Booking Modal states
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedListingForBooking, setSelectedListingForBooking] = useState<Listing | null>(null);
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | "all">("all");
  const [selectedState, setSelectedState] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  // --- Initial Load from localStorage ---
  useEffect(() => {
    // 0. Theme
    const savedTheme = localStorage.getItem("kisan_theme") as "light" | "black" | "eyesight";
    if (savedTheme) {
      setTheme(savedTheme);
    }

    // 1. Language
    const savedLang = localStorage.getItem("kisan_lang") as Language;
    if (savedLang) {
      setCurrentLanguage(savedLang);
    } else {
      // Try to auto-detect Indian locale or default to 'hi'
      setCurrentLanguage("hi");
    }

    // 2. User Profile
    const savedUser = localStorage.getItem("kisan_user");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    // 3. Custom Listings
    const savedListings = localStorage.getItem("kisan_listings");
    if (savedListings) {
      setListings([...initialListings, ...JSON.parse(savedListings)]);
    }

    // 4. Custom Cattle Listings
    const savedCattle = localStorage.getItem("kisan_cattle");
    if (savedCattle) {
      setCattleListings([...initialCattleListings, ...JSON.parse(savedCattle)]);
    }

    // 5. Bookings
    const savedBookings = localStorage.getItem("kisan_bookings");
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // --- Profile Actions ---
  const handleSaveProfile = (profile: UserProfile) => {
    setCurrentUser(profile);
    localStorage.setItem("kisan_user", JSON.stringify(profile));
    localStorage.setItem("kisan_lang", profile.language);
    setCurrentLanguage(profile.language);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("kisan_user");
    // Show login again
    setShowAuthModal(true);
  };

  const handleDeleteAccount = () => {
    if (!currentUser) return;
    const confirmMsg = t("deleteAccountConfirm");
    if (window.confirm(confirmMsg)) {
      const accountsRaw = localStorage.getItem("kisan_accounts");
      if (accountsRaw) {
        const accounts: UserProfile[] = JSON.parse(accountsRaw);
        const filtered = accounts.filter(acc => acc.phone !== currentUser.phone);
        localStorage.setItem("kisan_accounts", JSON.stringify(filtered));
      }
      setCurrentUser(null);
      localStorage.removeItem("kisan_user");
      alert(t("deleteSuccess"));
      setShowAuthModal(true);
    }
  };

  const handleToggleRole = () => {
    if (!currentUser) return;
    const hasService = listings.some((l) => l.providerId === currentUser.id);
    if (!hasService && currentUser.role === "farmer") {
      alert(
        currentLanguage === "hi"
          ? "⚠️ कृपया पहले अपनी सेवा को पंजीकृत करें! आप तब तक स्विच नहीं कर सकते जब तक आपकी कोई पंजीकृत सेवा न हो।"
          : "⚠️ Please register your service first! You cannot switch dashboards unless you have a registered service."
      );
      return;
    }
    const updated: UserProfile = {
      ...currentUser,
      role: currentUser.role === "farmer" ? "provider" : "farmer",
    };
    setCurrentUser(updated);
    localStorage.setItem("kisan_user", JSON.stringify(updated));
  };

  const handleRegisterServiceClick = () => {
    if (!currentUser) return;
    const updated: UserProfile = {
      ...currentUser,
      role: "provider",
    };
    setCurrentUser(updated);
    localStorage.setItem("kisan_user", JSON.stringify(updated));
    setProviderDashboardInitialTab("add");
  };

  const handleChangeAccountType = (newType: AccountType) => {
    if (!currentUser) return;

    const hasService = listings.some((l) => l.providerId === currentUser.id);

    const updated: UserProfile = {
      ...currentUser,
      accountType: newType,
    };

    if (newType === "seeker") {
      updated.role = "farmer";
    } else if (newType === "provider") {
      updated.role = "provider";
    } else if (newType === "both") {
      // Keep their current role if valid, else default to farmer
      if (currentUser.role !== "farmer" && currentUser.role !== "provider") {
        updated.role = "farmer";
      }
    }

    // Adjust role if they chose "both" but don't have any service registered
    if (newType === "both" && !hasService) {
      updated.role = "farmer";
    }

    setCurrentUser(updated);
    localStorage.setItem("kisan_user", JSON.stringify(updated));

    // Sync in accounts list
    const accountsRaw = localStorage.getItem("kisan_accounts");
    if (accountsRaw) {
      const accounts: UserProfile[] = JSON.parse(accountsRaw);
      const updatedAccounts = accounts.map((acc) =>
        acc.phone === currentUser.phone
          ? { ...acc, accountType: newType, role: updated.role }
          : acc
      );
      localStorage.setItem("kisan_accounts", JSON.stringify(updatedAccounts));
    }

    // Redirection and alert logic
    if (newType === "provider" && !hasService) {
      // Force change their view to provider mode on the registration tab
      updated.role = "provider";
      setCurrentUser({ ...updated });
      localStorage.setItem("kisan_user", JSON.stringify({ ...updated }));
      setProviderDashboardInitialTab("add");

      setTimeout(() => {
        alert(
          currentLanguage === "hi"
            ? "📋 चूँकि आपके पास कोई पंजीकृत सेवा नहीं है, इसलिए कृपया प्रदाता के रूप में सेवा देने के लिए 'नयी सेवा जोड़ें' फॉर्म भरें।"
            : "📋 Since you do not have any registered service, please fill the 'List New Service' form to register your first service as a provider."
        );
      }, 500);
    } else if (newType === "both" && !hasService) {
      // Since they are in "Both Mode", let's keep them in farmer mode, and notify them that they can register using the Navbar button
      setProviderDashboardInitialTab("add");
      setTimeout(() => {
        alert(
          currentLanguage === "hi"
            ? "✨ आपका खाता प्रकार 'दोनों मोड' में अपडेट कर दिया गया है। जब तक आप कोई सेवा पंजीकृत नहीं करते, आप प्रदाता डैशबोर्ड पर स्विच नहीं कर सकते। अपनी सेवा पंजीकृत करने के लिए ऊपर दिए गए 'सेवा पंजीकृत करें' बटन का उपयोग करें।"
            : "✨ Your account type has been updated to 'Both Modes'. You cannot switch to the provider dashboard until you register a service. Please use the 'Register Service' button in the header to register your service."
        );
      }, 500);
    } else {
      // Reset default tab to bookings if they have services
      setProviderDashboardInitialTab("bookings");
    }
  };

  // --- Listing Actions ---
  const handleAddListing = (newListingData: Omit<Listing, "id" | "providerId" | "providerName" | "providerPhone" | "rating" | "reviewsCount" | "available">) => {
    if (!currentUser) return;

    // Default placeholder agricultural and services images depending on category
    const categoryImages: Record<ServiceCategory, string> = {
      labor: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=400",
      tractor: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=400",
      rotavator: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=400",
      thresher: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400",
      trolley: "https://images.unsplash.com/photo-1589923188900-85dae440942c?auto=format&fit=crop&q=80&w=400",
      harvester: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=400",
      seeder: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400",
      doctor: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=400",
      construction_mason: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=400",
      construction_painter: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400",
      construction_plumber: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=400",
      construction_electrician: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400",
      construction_helper: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400"
    };

    const newListing: Listing = {
      ...newListingData,
      id: "lst-" + Math.random().toString(36).substr(2, 9),
      providerId: currentUser.id,
      providerName: currentUser.name,
      providerPhone: currentUser.phone,
      rating: 5.0,
      reviewsCount: 1,
      available: true,
      imageUrl: categoryImages[newListingData.category],
    };

    const updatedListings = [newListing, ...listings];
    setListings(updatedListings);

    // Save custom listings only
    const customListings = updatedListings.filter(l => l.id.startsWith("lst-") && !initialListings.some(il => il.id === l.id));
    localStorage.setItem("kisan_listings", JSON.stringify(customListings));
  };

  const handleDeleteListing = (id: string) => {
    const updatedListings = listings.filter((l) => l.id !== id);
    setListings(updatedListings);
    const customListings = updatedListings.filter(l => l.id.startsWith("lst-") && !initialListings.some(il => il.id === l.id));
    localStorage.setItem("kisan_listings", JSON.stringify(customListings));
  };

  const handleAddCattleListing = (newCattleData: Omit<CattleListing, "id" | "sellerId" | "sellerName" | "sellerPhone" | "available">) => {
    if (!currentUser) return;

    const cattleImages: Record<string, string> = {
      cow: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=400",
      buffalo: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=400",
      goat: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=400",
      sheep: "https://images.unsplash.com/photo-1484557985045-def2150b27fd?auto=format&fit=crop&q=80&w=400",
      bull: "https://images.unsplash.com/photo-1545468800-85bb9c678a3d?auto=format&fit=crop&q=80&w=400",
      other: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=400",
    };

    const newCattle: CattleListing = {
      ...newCattleData,
      id: "catl-" + Math.random().toString(36).substr(2, 9),
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerPhone: currentUser.phone,
      available: true,
      imageUrl: cattleImages[newCattleData.type] || cattleImages.other,
    };

    const updatedCattleListings = [newCattle, ...cattleListings];
    setCattleListings(updatedCattleListings);

    // Save only custom cattle listings
    const customCattle = updatedCattleListings.filter(c => c.id.startsWith("catl-") && !initialCattleListings.some(ic => ic.id === c.id));
    localStorage.setItem("kisan_cattle", JSON.stringify(customCattle));
  };

  const handleDeleteCattleListing = (id: string) => {
    const updatedCattle = cattleListings.filter((c) => c.id !== id);
    setCattleListings(updatedCattle);
    const customCattle = updatedCattle.filter(c => c.id.startsWith("catl-") && !initialCattleListings.some(ic => ic.id === c.id));
    localStorage.setItem("kisan_cattle", JSON.stringify(customCattle));
  };

  // --- Booking Actions ---
  const handleInitiateBooking = (listing: Listing) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    setSelectedListingForBooking(listing);
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem("kisan_bookings", JSON.stringify(updatedBookings));
    setSelectedListingForBooking(null);
    // Switch to bookings tab to see schedule
    setActiveTab("bookings");
  };

  const handleUpdateBookingStatus = (id: string, status: Booking["status"]) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    localStorage.setItem("kisan_bookings", JSON.stringify(updated));
  };

  // --- Filtering Logic ---
  const filteredListings = listings.filter((item) => {
    // EXCLUDE doctors and construction workers from farming services listings
    if (item.category === "doctor" || item.category.startsWith("construction_")) return false;

    // 1. Category check
    if (selectedCategory !== "all" && item.category !== selectedCategory) return false;

    // 2. Text search matching title, description, district, or village
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchVillage = item.village.toLowerCase().includes(q);
      const matchDistrict = item.district.toLowerCase().includes(q);
      const matchState = item.state.toLowerCase().includes(q);
      const matchProvider = item.providerName.toLowerCase().includes(q);
      
      return matchTitle || matchDesc || matchVillage || matchDistrict || matchState || matchProvider;
    }

    return true;
  });

  const filteredCattle = cattleListings.filter((item) => {
    // 1. Type filter
    if (selectedCattleType !== "all" && item.type !== selectedCattleType) return false;

    // 2. Text search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchBreed = item.breed.toLowerCase().includes(q);
      const matchDesc = item.description?.toLowerCase().includes(q) || false;
      const matchVillage = item.village.toLowerCase().includes(q);
      const matchDistrict = item.district.toLowerCase().includes(q);
      const matchState = item.state.toLowerCase().includes(q);
      const matchSeller = item.sellerName.toLowerCase().includes(q);
      
      return matchBreed || matchDesc || matchVillage || matchDistrict || matchState || matchSeller;
    }

    return true;
  });

  // Dynamically map registered listings with category "doctor" to Doctor models
  const registeredDoctors: Doctor[] = listings
    .filter((item) => item.category === "doctor")
    .map((item) => ({
      id: item.id,
      name: item.providerName,
      phone: item.providerPhone,
      specialty: item.title,
      qualification: item.description,
      experience: 5,
      fee: item.rate || 200,
      village: item.village,
      district: item.district,
      state: item.state,
      rating: item.rating || 5.0,
      available: item.available,
    }));

  const allDoctors = [...doctors, ...registeredDoctors];

  const filteredDoctors = allDoctors.filter((doc) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = doc.name.toLowerCase().includes(q);
      const matchSpec = doc.specialty.toLowerCase().includes(q);
      const matchVillage = doc.village.toLowerCase().includes(q);
      const matchDistrict = doc.district.toLowerCase().includes(q);
      const matchState = doc.state.toLowerCase().includes(q);
      
      return matchName || matchSpec || matchVillage || matchDistrict || matchState;
    }
    return true;
  });

  const filteredConstructionWorkers = listings.filter((item) => {
    // Only show construction-related listings
    if (!item.category.startsWith("construction_")) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchVillage = item.village.toLowerCase().includes(q);
      const matchDistrict = item.district.toLowerCase().includes(q);
      const matchState = item.state.toLowerCase().includes(q);
      const matchProvider = item.providerName.toLowerCase().includes(q);
      const matchCat = t(`cat_${item.category}`).toLowerCase().includes(q);
      
      return matchTitle || matchDesc || matchVillage || matchDistrict || matchState || matchProvider || matchCat;
    }

    return true;
  });

  // Get unique states from listings for dropdown filter
  const uniqueStates = Array.from(new Set(listings.map(l => l.state)));

  return (
    <div className="min-h-screen flex flex-col bg-stone-50/40">
      {renderThemeStyles()}
      
      {/* 1. Navbar */}
      <Navbar
        currentLanguage={currentLanguage}
        onLanguageChange={(lang) => {
          setCurrentLanguage(lang);
          localStorage.setItem("kisan_lang", lang);
          if (currentUser) {
            const updated = { ...currentUser, language: lang };
            setCurrentUser(updated);
            localStorage.setItem("kisan_user", JSON.stringify(updated));
          }
        }}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => setShowAuthModal(true)}
        onToggleRole={handleToggleRole}
        onDeleteAccount={handleDeleteAccount}
        theme={theme}
        onThemeChange={handleThemeChange}
        onChangeAccountType={handleChangeAccountType}
        hasServiceListing={currentUser ? listings.some(l => l.providerId === currentUser.id) : false}
        onRegisterService={handleRegisterServiceClick}
      />

      {/* 2. Main Portal Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-4 md:py-6 space-y-6">
        
        {/* If Service Provider Mode is turned on, render specialized dashboard */}
        {currentUser?.role === "provider" ? (
          <ProviderDashboard
            currentLanguage={currentLanguage}
            currentUser={currentUser}
            listings={listings}
            bookings={bookings}
            onAddListing={handleAddListing}
            onDeleteListing={handleDeleteListing}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            initialTab={providerDashboardInitialTab}
          />
        ) : (
          /* Farmer / Equipment Buyer View Mode */
          <div className="space-y-6">
            
            {/* GORGEOUS BENTO SECTOR NAV BAR */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { 
                  id: "services", 
                  titleKey: "bento_services_title", 
                  descKey: "bento_services_desc", 
                  icon: "🌾", 
                  activeBg: "bg-emerald-800 text-white border-emerald-950 shadow-inner ring-2 ring-emerald-500/30", 
                  inactiveBg: "bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300" 
                },
                { 
                  id: "cattle", 
                  titleKey: "bento_cattle_title", 
                  descKey: "bento_cattle_desc", 
                  icon: "🐄", 
                  activeBg: "bg-amber-600 text-white border-amber-800 shadow-inner ring-2 ring-amber-500/30", 
                  inactiveBg: "bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300" 
                },
                { 
                  id: "doctors", 
                  titleKey: "bento_doctors_title", 
                  descKey: "bento_doctors_desc", 
                  icon: "🩺", 
                  activeBg: "bg-sky-700 text-white border-sky-900 shadow-inner ring-2 ring-sky-500/30", 
                  inactiveBg: "bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300" 
                },
                { 
                  id: "construction", 
                  titleKey: "bento_construction_title", 
                  descKey: "bento_construction_desc", 
                  icon: "🔨", 
                  activeBg: "bg-stone-700 text-white border-stone-900 shadow-inner ring-2 ring-stone-500/30", 
                  inactiveBg: "bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300" 
                }
              ].map((tab) => {
                const isActive = portalTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setPortalTab(tab.id as any);
                      // Reset search query and category on tab change
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                    className={`p-4 rounded-3xl border-b-4 border text-left transition duration-300 hover:scale-[1.02] cursor-pointer flex items-center gap-4 shadow-sm ${
                      isActive ? tab.activeBg : tab.inactiveBg
                    }`}
                    id={`portal-tab-${tab.id}`}
                  >
                    <div className={`text-2xl shrink-0 p-2.5 rounded-2xl flex items-center justify-center ${isActive ? 'bg-white/10' : 'bg-stone-100 text-stone-700'}`}>
                      {tab.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-xs md:text-sm tracking-tight leading-snug py-0.5 break-words">
                        {t(tab.titleKey)}
                      </h4>
                      <p className={`text-[10px] font-semibold mt-0.5 leading-snug py-0.5 break-words ${isActive ? "text-white/80" : "text-stone-500"}`}>
                        {t(tab.descKey)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {portalTab === "services" && (
              <>
                {/* 1. LARGE HERO BENTO BLOCK (col-span-8) */}
                <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-stone-200 flex flex-col justify-between overflow-hidden relative" id="hero-bento-block">
                  {/* Background absolute decor */}
                  <div className="absolute -right-20 -bottom-20 text-[200px] opacity-[0.03] select-none text-emerald-800 pointer-events-none">🌾</div>
                  
                  <div className="relative z-10 space-y-4">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-full inline-block mb-1">
                        {t("appName")} • {t("portal_badge")}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-black text-stone-800 tracking-tight mt-3 leading-snug py-1">
                        {t("hero_title")}
                      </h2>
                      <p className="text-stone-500 text-xs md:text-sm font-semibold leading-relaxed py-1">
                        {t("hero_desc")}
                      </p>
                    </div>

                    {/* Bento Category Grid Buttons */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {[
                        { id: "all", labelKey: "cat_all", bg: "bg-stone-50 border-stone-200 hover:bg-stone-100 text-stone-800 hover:border-stone-300" },
                        { id: "tractor", labelKey: "cat_tractor", bg: "bg-emerald-50 border-emerald-100 hover:bg-emerald-100 text-emerald-900 hover:border-emerald-200" },
                        { id: "labor", labelKey: "cat_labor", bg: "bg-amber-50 border-amber-100 hover:bg-amber-100 text-amber-900 hover:border-amber-200" },
                        { id: "rotavator", labelKey: "cat_rotavator", bg: "bg-sky-50 border-sky-100 hover:bg-sky-100 text-sky-900 hover:border-sky-200" },
                        { id: "thresher", labelKey: "cat_thresher", bg: "bg-lime-50 border-lime-100 hover:bg-lime-100 text-lime-900 hover:border-lime-200" },
                        { id: "trolley", labelKey: "cat_trolley", bg: "bg-purple-50 border-purple-100 hover:bg-purple-100 text-purple-900 hover:border-purple-200" },
                        { id: "harvester", labelKey: "cat_harvester", bg: "bg-red-50 border-red-100 hover:bg-red-100 text-red-900 hover:border-red-200" },
                        { id: "seeder", labelKey: "cat_seeder", bg: "bg-teal-50 border-teal-100 hover:bg-teal-100 text-teal-900 hover:border-teal-200" }
                      ].map((cat) => {
                        const isActive = selectedCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id as any)}
                            className={`p-3 rounded-2xl flex flex-col items-center justify-center border-2 text-center transition duration-200 hover:scale-[1.03] cursor-pointer ${cat.bg} ${
                              isActive 
                                ? "ring-2 ring-emerald-600 border-emerald-500 scale-[1.03] shadow-md font-bold" 
                                : "opacity-95"
                            }`}
                            id={`bento-cat-${cat.id}`}
                          >
                            <div className="mb-2 h-10 w-10 flex items-center justify-center">
                              <EquipmentIcon category={cat.id as any} className="w-10 h-10" />
                            </div>
                            <span className="font-black text-[11px] leading-snug py-0.5 block">
                              {t(cat.labelKey)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Search input in bento with Voice Search Button */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-2.5 relative z-10 pt-4 border-t border-stone-100">
                    <div className="flex-1 relative flex items-center">
                      <Search className="absolute inset-y-0 left-0 pl-3.5 h-full w-5 text-stone-400 flex items-center pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t("searchPlaceholder")}
                        className="w-full bg-stone-50 border border-stone-200 text-stone-800 pl-10 pr-24 py-3 rounded-2xl text-xs md:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                        id="search-input"
                      />
                      <div className="absolute inset-y-0 right-2 flex items-center gap-1.5">
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery("")}
                            className="text-stone-400 hover:text-stone-700 font-bold text-xs p-1"
                            title="Clear search"
                          >
                            ✕
                          </button>
                        )}
                        <VoiceSearchButton
                          currentLanguage={currentLanguage}
                          onTranscript={(transcriptText) => setSearchQuery(transcriptText)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. SIDEBAR MULTI-BENTO STACK: WEATHER & MANDI (col-span-4) */}
                <div className="col-span-12 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  
                  {/* Weather Widget Bento */}
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 flex items-center gap-5 relative overflow-hidden" id="weather-bento-card">
                    <div className="text-5xl animate-pulse shrink-0">☀️</div>
                    <div>
                      <h4 className="text-2xl font-black text-stone-800 tracking-tight">32°C</h4>
                      <p className="text-stone-500 text-[10px] font-bold uppercase tracking-wider leading-snug py-0.5">
                        {t("weather_clear")} • {currentUser?.village || "Meerut"}
                      </p>
                      <p className="text-xs text-emerald-700 font-extrabold mt-1 flex items-center leading-snug py-0.5">
                        <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full mr-1.5 animate-ping"></span>
                        {t("weather_harvest_ideal")}
                      </p>
                    </div>
                  </div>

                  {/* Mandi Rates Bento */}
                  <div className="bg-emerald-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden border-b-4 border-emerald-950 flex flex-col justify-between" id="mandi-bento-card">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-emerald-200 leading-snug">
                          {t("mandi_rates_title")}
                        </h3>
                        <span className="text-[9px] bg-emerald-800/80 px-2 py-0.5 rounded-full text-emerald-300 font-bold">
                          {t("mandi_live")}
                        </span>
                      </div>
                      <div className="space-y-2 text-[11px]">
                        <div className="flex justify-between border-b border-emerald-800/40 pb-1">
                          <span className="text-emerald-100 font-semibold">{t("crop_wheat")}</span>
                          <span className="font-extrabold font-mono text-emerald-200">₹2,125</span>
                        </div>
                        <div className="flex justify-between border-b border-emerald-800/40 pb-1">
                          <span className="text-emerald-100 font-semibold">{t("crop_paddy")}</span>
                          <span className="font-extrabold font-mono text-emerald-200">₹3,450</span>
                        </div>
                        <div className="flex justify-between border-b border-emerald-800/40 pb-1">
                          <span className="text-emerald-100 font-semibold">{t("crop_mustard")}</span>
                          <span className="font-extrabold font-mono text-emerald-200">₹5,410</span>
                        </div>
                        <div className="flex justify-between pb-0.5">
                          <span className="text-emerald-100 font-semibold">{t("crop_potato")}</span>
                          <span className="font-extrabold font-mono text-emerald-200">₹1,250</span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-700 rounded-full blur-2xl opacity-40 pointer-events-none"></div>
                  </div>
                </div>
              </>
            )}


            {/* Mobile Tab Selectors */}
            <div className="col-span-12 flex space-x-2 md:hidden border-b border-stone-200">
              <button
                onClick={() => setActiveTab("services")}
                className={`flex-1 py-2.5 text-center text-xs font-bold border-b-2 transition ${
                  activeTab === "services"
                    ? "border-emerald-600 text-emerald-800"
                    : "border-transparent text-stone-500"
                }`}
                id="tab-mobile-services"
              >
                🌾 {t("browse")}
              </button>
              <button
                onClick={() => setActiveTab("bookings")}
                className={`flex-1 py-2.5 text-center text-xs font-bold border-b-2 transition ${
                  activeTab === "bookings"
                    ? "border-emerald-600 text-emerald-800"
                    : "border-transparent text-stone-500"
                }`}
                id="tab-mobile-bookings"
              >
                📅 {t("myBookings")} ({bookings.length})
              </button>
              <button
                onClick={() => setActiveTab("ai")}
                className={`flex-1 py-2.5 text-center text-xs font-bold border-b-2 transition ${
                  activeTab === "ai"
                    ? "border-emerald-600 text-emerald-800"
                    : "border-transparent text-stone-500"
                }`}
                id="tab-mobile-ai"
              >
                💬 {t("ai_assistant_tab")}
              </button>
            </div>

            {/* 3. BROWSE SERVICES LISTINGS BLOCK (col-span-8) */}
            <div className={`col-span-12 lg:col-span-8 space-y-6 ${activeTab === "services" || window.innerWidth >= 768 ? "block" : "hidden"}`} id="browse-listings-section">
              
              {/* --- STANDARD FARMING EQUIPMENT & LABOR SERVICES --- */}
              {portalTab === "services" && (
                <>
                  <div className="flex justify-between items-center px-1">
                    <h3 className="text-xl font-black text-stone-900 flex items-center space-x-2 tracking-tight">
                      <Tractor className="h-5 w-5 text-emerald-600" />
                      <span>{t("allListings")}</span>
                      <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full font-mono">
                        {filteredListings.length} {t("available_count")}
                      </span>
                    </h3>
                  </div>

                  {filteredListings.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center text-stone-500 shadow-sm">
                      <Tractor className="h-14 w-14 text-stone-300 mx-auto mb-4" />
                      <p className="font-extrabold text-stone-700 text-base">
                        {t("no_matching_services")}
                      </p>
                      <p className="text-xs text-stone-400 mt-1.5 font-semibold">
                        {t("try_changing_filters")}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {filteredListings.map((item) => (
                        <div key={item.id} className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-300 transition flex flex-col justify-between" id={`listing-card-${item.id}`}>
                          <div className="h-44 w-full overflow-hidden relative">
                            <EquipmentIllustration category={item.category} className="w-full h-full" />
                            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md border border-stone-100 px-2.5 py-1 rounded-xl flex items-center space-x-1 shadow-sm text-stone-900 z-10">
                              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                              <span className="text-xs font-black">{item.rating}</span>
                              <span className="text-[9px] text-stone-400 font-bold">({item.reviewsCount})</span>
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <span className="inline-block bg-emerald-50 text-emerald-800 text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-emerald-100">
                                {t(`cat_${item.category}`)}
                              </span>
                              <h4 className="text-base font-black text-stone-900 leading-snug">
                                <TranslatedText text={item.title} targetLanguage={currentLanguage} />
                              </h4>
                              <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed font-medium font-sans">
                                <TranslatedText text={item.description} targetLanguage={currentLanguage} />
                              </p>
                            </div>

                            {/* Location & Provider details */}
                            <div className="pt-3 border-t border-stone-100 text-xs text-stone-600 space-y-1.5">
                              <div className="flex items-center space-x-1.5">
                                <MapPin className="h-4 w-4 text-stone-400 shrink-0" />
                                <span className="truncate font-bold text-stone-700">{item.village}, {item.state}</span>
                              </div>
                              <div className="flex items-center space-x-1.5 text-stone-500 font-medium">
                                <User className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                                <span>
                                  {t("provider")}: <span className="font-bold text-stone-700">{item.providerName}</span>
                                </span>
                              </div>
                            </div>

                            {/* Quick CTA Actions */}
                            <div className="flex items-center space-x-2 pt-1">
                              <a
                                href={`tel:${item.providerPhone}`}
                                className="flex-1 bg-stone-50 hover:bg-stone-100 text-stone-850 text-xs font-bold py-2.5 rounded-xl border border-stone-200 transition flex items-center justify-center space-x-1.5"
                                id={`call-provider-${item.id}`}
                              >
                                <Phone className="h-3.5 w-3.5" />
                                <span>{t("callNow")}</span>
                              </a>
                              <button
                                onClick={() => handleInitiateBooking(item)}
                                className="flex-1 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-extrabold py-2.5 rounded-xl shadow-md transition flex items-center justify-center space-x-1 cursor-pointer border-b-2 border-emerald-900"
                                id={`book-now-${item.id}`}
                              >
                                <Calendar className="h-3.5 w-3.5" />
                                <span>{t("bookNow")}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* --- CATTLE MARKETPLACE VIEW --- */}
              {portalTab === "cattle" && (
                <div className="space-y-6">
                  {/* Header & Post CTA */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-150 p-6 rounded-3xl relative overflow-hidden">
                    {/* Decorative Background Icon */}
                    <div className="absolute right-4 bottom-2 text-6xl opacity-10 select-none pointer-events-none">🐄</div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-black uppercase tracking-widest bg-amber-200/50 text-amber-900 border border-amber-300/30 px-2.5 py-0.5 rounded-full">
                          {t("direct_to_farmer")}
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-700 px-2 py-0.5 rounded-full font-bold">
                          ⭐ {t("zero_commission")}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-stone-900 tracking-tight mt-1.5 flex items-center space-x-2">
                        <span>{t("cattleMarket")}</span>
                        <span className="text-xs bg-amber-600/10 text-amber-800 font-bold px-2.5 py-0.5 rounded-full font-mono">
                          {filteredCattle.length} {t("available_count")}
                        </span>
                      </h3>
                      <p className="text-stone-500 text-xs mt-1 font-semibold leading-normal">
                        {t("cattleMarketDesc")}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        if (!currentUser) {
                          setShowAuthModal(true);
                        } else {
                          setShowAddCattleModal(true);
                        }
                      }}
                      className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-md border-b-2 border-amber-800 transition flex items-center space-x-1.5 shrink-0 z-10 cursor-pointer self-stretch sm:self-auto justify-center"
                      id="post-cattle-cta-btn"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{t("postCattle")}</span>
                    </button>
                  </div>

                  {/* Cattle Category Tabs (Horizontal bento pill-bar) */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {[
                      { id: "all", key: "cattle_filter_all", icon: "🐾" },
                      { id: "cow", key: "cattle_filter_cows", icon: "🐄" },
                      { id: "buffalo", key: "cattle_filter_buffaloes", icon: "🐃" },
                      { id: "goat", key: "cattle_filter_goats", icon: "🐐" },
                      { id: "sheep", key: "cattle_filter_sheep", icon: "🐏" },
                      { id: "bull", key: "cattle_filter_bulls", icon: "🐂" },
                      { id: "other", key: "cattle_filter_others", icon: "🧬" }
                    ].map((pill) => {
                      const isSelected = selectedCattleType === pill.id;
                      return (
                        <button
                          key={pill.id}
                          onClick={() => setSelectedCattleType(pill.id as any)}
                          className={`px-4 py-2 rounded-2xl text-xs font-black shrink-0 border border-b-2 transition flex items-center space-x-1.5 cursor-pointer ${
                            isSelected 
                              ? "bg-amber-600 border-amber-800 text-white shadow-md scale-[1.03]" 
                              : "bg-white border-stone-200 text-stone-700 hover:bg-stone-50"
                          }`}
                          id={`cattle-filter-pill-${pill.id}`}
                        >
                          <span>{pill.icon}</span>
                          <span>{t(pill.key)}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Cattle Listings Loop */}
                  {filteredCattle.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center text-stone-500 shadow-sm">
                      <div className="text-4xl mb-3">🐄</div>
                      <p className="font-extrabold text-stone-700 text-base">
                        {t("noCattleFound")}
                      </p>
                      <p className="text-xs text-stone-400 mt-1.5 font-semibold">
                        {t("try_changing_filters")}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {filteredCattle.map((cattle) => (
                        <div key={cattle.id} className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md hover:border-amber-300 transition flex flex-col justify-between" id={`cattle-card-${cattle.id}`}>
                          {/* Image banner */}
                          <div className="h-44 w-full overflow-hidden relative">
                            <img src={cattle.imageUrl} alt={cattle.breed} className="w-full h-full object-cover hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
                            <div className="absolute top-3 right-3 bg-amber-600 text-white font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-xl shadow-sm border border-amber-700">
                              {t(cattle.type)}
                            </div>
                            {cattle.age && (
                              <div className="absolute bottom-3 left-3 bg-stone-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg flex items-center space-x-1">
                                <span>{cattle.age} {t("years")} {t("age")}</span>
                              </div>
                            )}
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <div className="flex justify-between items-start gap-1">
                                <h4 className="text-base font-black text-stone-900 leading-snug truncate">
                                  <TranslatedText text={cattle.breed} targetLanguage={currentLanguage} />
                                </h4>
                                <span className="font-black font-mono text-amber-700 text-base">
                                  ₹{cattle.price.toLocaleString("en-IN")}
                                </span>
                              </div>

                              {cattle.milkYield !== undefined && (
                                <div className="bg-amber-50/50 border border-amber-100 p-2.5 rounded-xl flex justify-between items-center text-xs font-semibold text-amber-900">
                                  <span>🥛 {t("milkYieldLabel")}:</span>
                                  <span className="font-extrabold">{cattle.milkYield} {t("litersPerDay")}</span>
                                </div>
                              )}

                              {cattle.description && (
                                <p className="text-xs text-stone-500 line-clamp-3 leading-relaxed font-medium font-sans pt-1">
                                  <TranslatedText text={cattle.description} targetLanguage={currentLanguage} />
                                </p>
                              )}
                            </div>

                            {/* Location & Seller Info */}
                            <div className="space-y-3 pt-3 border-t border-stone-100">
                              <div className="flex items-center justify-between text-xs text-stone-600 font-bold">
                                <div className="flex items-center space-x-1.5 truncate">
                                  <MapPin className="h-4 w-4 text-stone-400 shrink-0" />
                                  <span className="truncate text-stone-700">{cattle.village}, {cattle.district}, {cattle.state}</span>
                                </div>
                                <div className="text-[10px] text-stone-400 font-bold shrink-0">
                                  👤 {cattle.sellerName}
                                </div>
                              </div>

                              {/* Action Button */}
                              <div className="flex items-center gap-2 pt-1">
                                <a
                                  href={`tel:${cattle.sellerPhone}`}
                                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold py-2.5 rounded-xl transition flex items-center justify-center space-x-1.5 border-b-2 border-amber-800 shadow-md"
                                  id={`call-cattle-seller-${cattle.id}`}
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                  <span>{t("callSeller")}</span>
                                </a>

                                {currentUser && currentUser.id === cattle.sellerId && (
                                  <button
                                    onClick={() => handleDeleteCattleListing(cattle.id)}
                                    className="p-2.5 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 transition cursor-pointer"
                                    title="Delete Listing"
                                    id={`delete-cattle-listing-${cattle.id}`}
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* --- VETERINARY SPECIALISTS VIEW --- */}
              {portalTab === "doctors" && (
                <div className="space-y-6">
                  {/* Header Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-150 p-6 rounded-3xl relative overflow-hidden">
                    <div className="absolute right-4 bottom-2 text-6xl opacity-10 select-none pointer-events-none">🩺</div>
                    
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest bg-sky-200/50 text-sky-900 border border-sky-300/30 px-2.5 py-0.5 rounded-full">
                        {t("vet_services")}
                      </span>
                      <h3 className="text-xl font-black text-stone-900 tracking-tight mt-1.5 flex items-center space-x-2">
                        <span>{t("animalDoctors")}</span>
                        <span className="text-xs bg-sky-700/10 text-sky-800 font-bold px-2.5 py-0.5 rounded-full font-mono">
                          {filteredDoctors.length} {t("experts_nearby")}
                        </span>
                      </h3>
                      <p className="text-stone-500 text-xs mt-1 font-semibold leading-normal">
                        {t("animalDoctorsDesc")}
                      </p>
                    </div>
                  </div>

                  {/* Consultation alert state feedback */}
                  {doctorConsultSuccessMsg && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center justify-between text-xs font-semibold animate-slide-down">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                        <span>{doctorConsultSuccessMsg}</span>
                      </div>
                      <button 
                        onClick={() => setDoctorConsultSuccessMsg(null)}
                        className="text-emerald-700 hover:text-emerald-950 font-bold pl-2 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Doctors listings */}
                  {filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center text-stone-500 shadow-sm">
                      <Stethoscope className="h-14 w-14 text-stone-300 mx-auto mb-4" />
                      <p className="font-extrabold text-stone-700 text-base">
                        {t("noDoctorsFound")}
                      </p>
                      <p className="text-xs text-stone-400 mt-1.5 font-semibold">
                        {t("try_changing_filters")}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {filteredDoctors.map((doc) => (
                        <div key={doc.id} className="bg-white rounded-3xl border border-stone-200 p-5 shadow-sm hover:shadow-md hover:border-sky-300 transition flex flex-col justify-between space-y-4" id={`doctor-card-${doc.id}`}>
                          
                          <div className="flex items-start space-x-3.5">
                            {/* Medical Doctor Avatar placeholder with beautiful bento color */}
                            <div className="h-14 w-14 rounded-2xl bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-2xl shrink-0 border border-sky-200 shadow-inner">
                              {doc.name.toLowerCase().includes("kaur") || doc.name.toLowerCase().includes("devi") ? "👩‍⚕️" : "👨‍⚕️"}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h4 className="text-base font-black text-stone-900 leading-snug truncate">
                                  {doc.name}
                                </h4>
                                <div className="flex items-center space-x-1 text-xs font-black text-stone-850 shrink-0">
                                  <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                                  <span>{doc.rating}</span>
                                </div>
                              </div>
                              <p className="text-[11px] font-bold text-sky-700 uppercase tracking-wide mt-0.5">
                                <TranslatedText text={doc.specialty} targetLanguage={currentLanguage} />
                              </p>
                              <p className="text-stone-400 text-[10px] font-bold mt-0.5">
                                🎓 <TranslatedText text={doc.qualification} targetLanguage={currentLanguage} />
                              </p>
                            </div>
                          </div>

                          <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-150 space-y-1.5 text-xs">
                            <div className="flex justify-between font-semibold text-stone-500">
                              <span>📅 {t("experience")}:</span>
                              <span className="text-stone-800 font-extrabold">{doc.experience} {t("years")}</span>
                            </div>
                            <div className="flex justify-between font-semibold text-stone-500">
                              <span>📍 {t("location")}:</span>
                              <span className="text-stone-800 font-extrabold truncate max-w-[200px]">{doc.village}, {doc.district}</span>
                            </div>
                            <div className="flex justify-between font-semibold text-stone-500 pt-1.5 border-t border-stone-200/50">
                              <span>💰 {t("consultationFee")}:</span>
                              <span className="text-sky-800 font-extrabold font-mono">₹{doc.fee}</span>
                            </div>
                          </div>

                          {/* Quick Actions */}
                          <div className="flex items-center gap-2 pt-1">
                            <a
                              href={`tel:${doc.phone}`}
                              className="flex-1 bg-sky-700 hover:bg-sky-800 text-white text-xs font-extrabold py-2.5 rounded-xl shadow-md transition flex items-center justify-center space-x-1.5 border-b-2 border-sky-900"
                              id={`call-doctor-${doc.id}`}
                            >
                              <Phone className="h-3.5 w-3.5" />
                              <span>{t("callDoctor")}</span>
                            </a>
                            <button
                              onClick={() => {
                                if (!currentUser) {
                                  setShowAuthModal(true);
                                  return;
                                }
                                setDoctorConsultSuccessMsg(
                                  `Consultation requested! Dr. ${doc.name} will call you back shortly.`
                                );
                                // Auto-clear after 10 seconds
                                setTimeout(() => setDoctorConsultSuccessMsg(null), 10000);
                              }}
                              className="flex-1 bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold py-2.5 rounded-xl border border-stone-200 transition flex items-center justify-center space-x-1.5 cursor-pointer"
                              id={`request-consult-doctor-${doc.id}`}
                            >
                              <Activity className="h-3.5 w-3.5 text-sky-600" />
                              <span>{t("request_consult")}</span>
                            </button>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* --- CONSTRUCTION WORKERS VIEW --- */}
              {portalTab === "construction" && (
                <div className="space-y-6">
                  {/* Header Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-br from-stone-100 to-orange-50 border border-stone-200 p-6 rounded-3xl relative overflow-hidden">
                    <div className="absolute right-4 bottom-2 text-6xl opacity-10 select-none pointer-events-none">🧱</div>
                    
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest bg-stone-200 text-stone-850 border border-stone-300 px-2.5 py-0.5 rounded-full">
                        {t("house_making")}
                      </span>
                      <h3 className="text-xl font-black text-stone-900 tracking-tight mt-1.5 flex items-center space-x-2">
                        <span>{t("builders_workers")}</span>
                        <span className="text-xs bg-stone-700/10 text-stone-800 font-bold px-2.5 py-0.5 rounded-full font-mono">
                          {filteredConstructionWorkers.length} {t("available_count")}
                        </span>
                      </h3>
                      <p className="text-stone-500 text-xs mt-1 font-semibold leading-normal">
                        <TranslatedText text="Find skilled masons, painters, electricians, plumbers, and support labor directly." targetLanguage={currentLanguage} />
                      </p>
                    </div>
                  </div>

                  {/* Construction Category Selector Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {[
                      { id: "all", key: "all_workers", icon: "🛠️" },
                      { id: "construction_mason", key: "masons", icon: "🧱" },
                      { id: "construction_painter", key: "painters", icon: "🎨" },
                      { id: "construction_plumber", key: "plumbers", icon: "🔧" },
                      { id: "construction_electrician", key: "electricians", icon: "⚡" },
                      { id: "construction_helper", key: "helpers", icon: "👷" }
                    ].map((pill) => {
                      const isSelected = selectedCategory === pill.id;
                      return (
                        <button
                          key={pill.id}
                          onClick={() => setSelectedCategory(pill.id as any)}
                          className={`px-4 py-2 rounded-2xl text-xs font-black shrink-0 border border-b-2 transition flex items-center space-x-1.5 cursor-pointer ${
                            isSelected 
                              ? "bg-stone-800 border-stone-950 text-white shadow-md scale-[1.03]" 
                              : "bg-white border-stone-200 text-stone-700 hover:bg-stone-50"
                          }`}
                          id={`construction-filter-pill-${pill.id}`}
                        >
                          <span>{pill.icon}</span>
                          <span>{t(pill.key)}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Search bar inside Construction view */}
                  <div className="relative">
                    <Search className="absolute inset-y-0 left-0 pl-3.5 h-full w-5 text-stone-400 flex items-center" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t("search_construction_placeholder")}
                      className="w-full bg-white border border-stone-200 text-stone-800 pl-10 pr-4 py-3 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-stone-500/20 focus:border-stone-500 transition"
                      id="construction-search-input"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute inset-y-0 right-0 pr-3 text-stone-400 hover:text-stone-700 font-bold text-xs"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Listings Grid */}
                  {filteredConstructionWorkers.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center text-stone-500 shadow-sm">
                      <div className="text-4xl mb-3">🔨</div>
                      <p className="font-extrabold text-stone-700 text-base">
                        {t("no_workers_found")}
                      </p>
                      <p className="text-xs text-stone-400 mt-1.5 font-semibold">
                        {t("no_workers_desc")}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {filteredConstructionWorkers.map((item) => (
                        <div key={item.id} className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md hover:border-stone-400 transition flex flex-col justify-between" id={`construction-card-${item.id}`}>
                          <div className="h-44 w-full overflow-hidden relative">
                            <EquipmentIllustration category={item.category} className="w-full h-full" />
                            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md border border-stone-100 px-2.5 py-1 rounded-xl flex items-center space-x-1 shadow-sm text-stone-900 z-10">
                              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                              <span className="text-xs font-black">{item.rating}</span>
                              <span className="text-[9px] text-stone-400 font-bold">({item.reviewsCount})</span>
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <span className="inline-block bg-stone-100 text-stone-800 text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-stone-200">
                                {t(`cat_${item.category}`)}
                              </span>
                              <h4 className="text-base font-black text-stone-900 leading-snug">
                                <TranslatedText text={item.title} targetLanguage={currentLanguage} />
                              </h4>
                              <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed font-medium font-sans">
                                <TranslatedText text={item.description} targetLanguage={currentLanguage} />
                              </p>

                              {item.rate && (
                                <div className="bg-stone-50 border border-stone-100 p-2 rounded-xl flex justify-between items-center text-xs font-semibold text-stone-800 mt-1">
                                  <span>💰 {t("wage_rate")}:</span>
                                  <span className="font-extrabold text-stone-900 font-mono">₹{item.rate} / {item.rateUnit === "day" ? "day" : "hr"}</span>
                                </div>
                              )}
                            </div>

                            {/* Location & Provider details */}
                            <div className="pt-3 border-t border-stone-100 text-xs text-stone-600 space-y-1.5">
                              <div className="flex items-center space-x-1.5">
                                <MapPin className="h-4 w-4 text-stone-400 shrink-0" />
                                <span className="truncate font-bold text-stone-700">{item.village}, {item.state}</span>
                              </div>
                              <div className="flex items-center space-x-1.5 text-stone-500 font-medium">
                                <User className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                                <span>
                                  {t("provider")}: <span className="font-bold text-stone-700">{item.providerName}</span>
                                </span>
                              </div>
                            </div>

                            {/* Quick CTA Actions */}
                            <div className="flex items-center space-x-2 pt-1">
                              <a
                                href={`tel:${item.providerPhone}`}
                                className="flex-1 bg-stone-50 hover:bg-stone-100 text-stone-850 text-xs font-bold py-2.5 rounded-xl border border-stone-200 transition flex items-center justify-center space-x-1.5"
                                id={`call-construction-${item.id}`}
                              >
                                <Phone className="h-3.5 w-3.5" />
                                <span>{t("callNow")}</span>
                              </a>
                              <button
                                onClick={() => handleInitiateBooking(item)}
                                className="flex-1 bg-stone-800 hover:bg-stone-700 text-white text-xs font-extrabold py-2.5 rounded-xl shadow-md transition flex items-center justify-center space-x-1 cursor-pointer border-b-2 border-stone-950"
                                id={`book-construction-${item.id}`}
                              >
                                <Calendar className="h-3.5 w-3.5" />
                                <span>{t("bookNow")}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 4. BOOKINGS & AI CHAT SIDEBAR (col-span-4) */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              
              {/* Upcoming Bookings Bento Card */}
              <div className={`bg-white rounded-3xl p-6 shadow-sm border border-stone-200 overflow-hidden ${activeTab === "bookings" || window.innerWidth >= 1024 ? "block" : "hidden lg:block"}`} id="bookings-bento-card">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-black text-stone-800 text-base tracking-tight flex items-center space-x-1.5">
                    <Calendar className="h-4.5 w-4.5 text-emerald-600" />
                    <span>{t("myBookings")}</span>
                    <span className="text-xs bg-stone-100 font-bold px-2 py-0.5 rounded-full text-stone-500 font-mono">
                      {bookings.length}
                    </span>
                  </h3>
                </div>

                {bookings.length === 0 ? (
                  <div className="bg-stone-50/50 rounded-2xl border-2 border-dashed border-stone-150 p-6 text-center text-stone-400 text-xs font-semibold">
                    {t("no_bookings_yet")}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((b, idx) => (
                      <div key={b.id} className={`p-4 rounded-2xl border-l-4 ${
                        idx % 3 === 0 ? "border-amber-400 bg-amber-50/20" :
                        idx % 3 === 1 ? "border-emerald-500 bg-emerald-50/20" :
                        "border-blue-400 bg-blue-50/20"
                      } border border-stone-150 relative`}>
                        <div className="flex justify-between items-start gap-1">
                          <p className="font-extrabold text-stone-850 text-xs line-clamp-1">{b.listingTitle}</p>
                          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md shrink-0 ${
                            b.status === "pending" ? "bg-amber-100 text-amber-800" :
                            b.status === "confirmed" ? "bg-emerald-100 text-emerald-800" :
                            b.status === "completed" ? "bg-sky-100 text-sky-850" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {t(`status_${b.status}`)}
                          </span>
                        </div>
                        <p className="text-[10px] text-stone-500 font-semibold mt-0.5">
                          {b.providerName} • {b.providerPhone}
                        </p>
                        
                        <div className="flex justify-between items-center text-[10px] font-bold text-stone-600 mt-3 pt-2 border-t border-stone-200/50">
                          <span>📍 {b.date}</span>
                          <span className="font-extrabold text-stone-900 font-mono">₹{b.totalCost}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* AI Kisan Advisory Tips Card */}
              <div className={`bg-white rounded-3xl p-6 shadow-sm border border-stone-200 overflow-hidden ${activeTab === "ai" || window.innerWidth >= 1024 ? "block" : "hidden lg:block"} lg:sticky lg:top-24`}>
                <div className="flex items-center space-x-2.5 mb-4">
                  <div className="bg-amber-100 text-amber-850 p-2 rounded-xl">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-black text-stone-800 text-base tracking-tight">
                    {t("agri_guidelines")}
                  </h3>
                </div>
                <ul className="space-y-3.5 text-xs text-stone-600 font-semibold">
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-500">🌱</span>
                    <span><TranslatedText text="Use balanced Nitrogen and Potash during final tilling of paddy fields." targetLanguage={currentLanguage} /></span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-500">💧</span>
                    <span><TranslatedText text="Sow low-water crops like Moong or Millets to help save underground water." targetLanguage={currentLanguage} /></span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-500">🐛</span>
                    <span><TranslatedText text="Prefer neem-based organic repellents to secure crop defense sustainably." targetLanguage={currentLanguage} /></span>
                  </li>
                </ul>
                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400 font-bold">KisanMitra AI</span>
                  <button 
                    onClick={() => {
                      const el = document.getElementById("ask-ai-floating-trigger");
                      el?.click();
                    }}
                    className="text-xs text-emerald-700 hover:text-emerald-950 font-black cursor-pointer hover:underline"
                  >
                    {t("consult_expert")} →
                  </button>
                </div>
              </div>

              {/* Quick Connect Bento block */}
              <div className="hidden lg:block">
                {/* Quick Connect Bento */}
                <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl flex items-center justify-between border-b-4 border-stone-950 relative overflow-hidden" id="quick-connect-bento">
                  <div className="flex flex-col relative z-10">
                    <span className="text-amber-400 text-[10px] font-black uppercase tracking-wider mb-1">
                      {t("available_nearby")}
                    </span>
                    <h4 className="font-black text-lg text-white">
                      {listings.filter(l => l.rating >= 4.5).length} {t("trusted_owners")}
                    </h4>
                    <p className="text-stone-400 text-xs font-semibold">
                      {t("verified_rated")}
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      const el = document.getElementById("browse-listings-section");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-white hover:bg-stone-100 text-stone-900 h-11 w-11 rounded-full flex items-center justify-center text-lg font-black hover:scale-110 transition shadow-lg cursor-pointer shrink-0 z-10 font-mono"
                    title="Browse Listings"
                  >
                    →
                  </button>
                  <div className="absolute -right-4 -bottom-4 text-7xl text-stone-800 opacity-20 select-none pointer-events-none">🚜</div>
                </div>
              </div>

            </div>

          </div>
        </div>
        )}
      </main>

      {/* 3. Modals */}
      {showAuthModal && (
        <AuthModal
          currentLanguage={currentLanguage}
          onLanguageChange={(lang) => {
            setCurrentLanguage(lang);
            localStorage.setItem("kisan_lang", lang);
            if (currentUser) {
              const updated = { ...currentUser, language: lang };
              setCurrentUser(updated);
              localStorage.setItem("kisan_user", JSON.stringify(updated));
            }
          }}
          theme={theme}
          onThemeChange={handleThemeChange}
          onSaveProfile={handleSaveProfile}
          onClose={currentUser ? () => setShowAuthModal(false) : undefined}
          initialProfile={currentUser}
        />
      )}

      {selectedListingForBooking && currentUser && (
        <BookingModal
          currentLanguage={currentLanguage}
          listing={selectedListingForBooking}
          currentUser={currentUser}
          onConfirmBooking={handleConfirmBooking}
          onClose={() => setSelectedListingForBooking(null)}
        />
      )}

      {showAddCattleModal && currentUser && (
        <CattleModal
          currentLanguage={currentLanguage}
          currentUser={currentUser}
          onAddCattle={handleAddCattleListing}
          onClose={() => setShowAddCattleModal(false)}
        />
      )}

      {/* Global Floating AI Expert Assistant */}
      {currentUser && (
        <AiAssistant
          currentLanguage={currentLanguage}
          listings={listings}
          theme={theme}
        />
      )}

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-8 px-4 mt-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="text-white font-extrabold text-lg flex items-center justify-center sm:justify-start">
              <Tractor className="h-5 w-5 mr-2 text-emerald-500" />
              {t("appName")}
            </span>
            <p className="text-xs text-stone-500 mt-1">
              © 2026 KisanMitra App. Empowering Indian Farmers with transparent labor & machinery booking.
            </p>
          </div>
          <div className="text-xs text-stone-500">
            {currentLanguage === "hi" 
              ? "सभी १० भारतीय भाषाओं में सुरक्षित एवं भरोसेमंद सेवा।" 
              : "Bridging the regional language barrier for sustainable agriculture."}
          </div>
        </div>
      </footer>

      {/* Elegant Centered Logo Splash Screen Overlay */}
      {showSplash && (
        <SplashScreen
          currentLanguage={currentLanguage}
          onComplete={() => {
            setShowSplash(false);
            const savedUser = localStorage.getItem("kisan_user");
            if (!savedUser) {
              setShowAuthModal(true);
            }
          }}
        />
      )}

    </div>
  );
}
