import React, { useState } from "react";
import { Booking, Language, Listing, ServiceCategory, UserProfile } from "../types";
import { translations } from "../translations";
import { Tractor, PlusCircle, Trash2, Check, X, Calendar, MapPin, Phone, User, Info, CheckCircle2 } from "lucide-react";

interface ProviderDashboardProps {
  currentLanguage: Language;
  currentUser: UserProfile;
  listings: Listing[];
  bookings: Booking[];
  onAddListing: (listing: Omit<Listing, "id" | "providerId" | "providerName" | "providerPhone" | "rating" | "reviewsCount" | "available">) => void;
  onDeleteListing: (id: string) => void;
  onUpdateBookingStatus: (id: string, status: Booking["status"]) => void;
  initialTab?: "bookings" | "listings" | "add";
}

export const ProviderDashboard: React.FC<ProviderDashboardProps> = ({
  currentLanguage,
  currentUser,
  listings,
  bookings,
  onAddListing,
  onDeleteListing,
  onUpdateBookingStatus,
  initialTab = "bookings",
}) => {
  const [activeTab, setActiveTab] = useState<"bookings" | "listings" | "add">(initialTab);

  // Form State for new listing
  const [category, setCategory] = useState<ServiceCategory>("tractor");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rate, setRate] = useState<number>(0);
  const [rateUnit, setRateUnit] = useState<"hour" | "day" | "acre">("day");
  const [village, setVillage] = useState(currentUser.village);
  const [district, setDistrict] = useState(currentUser.district);
  const [state, setState] = useState(currentUser.state);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const t = (key: string) => {
    return translations[key]?.[currentLanguage] || translations[key]?.['en'] || key;
  };

  // Filter listings and bookings created/received by this provider
  const myListings = listings.filter((l) => l.providerId === currentUser.id);
  const myBookings = bookings.filter((b) => b.providerId === currentUser.id);

  React.useEffect(() => {
    if (myListings.length === 0) {
      setActiveTab("add");
    } else if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, myListings.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(currentLanguage === "hi" ? "कृपया सेवा का शीर्षक दर्ज करें" : "Please enter a service title");
      return;
    }
    if (!description.trim()) {
      setError(currentLanguage === "hi" ? "कृपया संक्षिप्त विवरण दर्ज करें" : "Please describe your service");
      return;
    }

    onAddListing({
      category,
      title: title.trim(),
      description: description.trim(),
      rate,
      rateUnit,
      village: village.trim(),
      district: district.trim(),
      state,
    });

    setTitle("");
    setDescription("");
    setRate(0);
    setError("");
    setSuccess(currentLanguage === "hi" ? "सेवा सफलतापूर्वक प्रकाशित की गई!" : "Service published successfully!");
    setTimeout(() => {
      setSuccess("");
      setActiveTab("listings");
    }, 1500);
  };

  const getCategoryLabel = (cat: ServiceCategory) => {
    return t(`cat_${cat}`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Provider Hero Board */}
      <div className="bg-gradient-to-r from-stone-900 to-stone-800 rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl border border-stone-800">
        <div className="space-y-2">
          <div className="inline-flex bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full text-amber-400 text-xs font-bold uppercase tracking-wider">
            {t("provider")}
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            {currentLanguage === "hi" ? `राम राम, ${currentUser.name} जी` : `Ram Ram, ${currentUser.name}`}
          </h2>
          <p className="text-stone-300 text-sm max-w-xl">
            {currentLanguage === "hi" 
              ? "यहाँ से आप अपनी गाड़ियों, थ्रेशरों और मज़दूरों की बुकिंग का प्रबंधन कर सकते हैं और नया काम ढूँढ सकते हैं।" 
              : "Manage your equipment listings, track incoming farmer bookings, and update availability status from one simple dashboard."}
          </p>
        </div>
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-6 bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="text-center px-1">
            <span className="block text-2xl font-extrabold text-amber-400 leading-none">{myBookings.length}</span>
            <span className="text-[10px] text-stone-400 font-bold uppercase mt-1 block">
              {currentLanguage === "hi" ? "कुल काम" : "Bookings"}
            </span>
          </div>
          <div className="text-center px-1 border-x border-white/10">
            <span className="block text-2xl font-extrabold text-emerald-400 leading-none">
              {myBookings.filter(b => b.status === "confirmed").length}
            </span>
            <span className="text-[10px] text-stone-400 font-bold uppercase mt-1 block">
              {currentLanguage === "hi" ? "सक्रिय" : "Active"}
            </span>
          </div>
          <div className="text-center px-1">
            <span className="block text-2xl font-extrabold text-sky-400 leading-none">{myListings.length}</span>
            <span className="text-[10px] text-stone-400 font-bold uppercase mt-1 block">
              {currentLanguage === "hi" ? "सेवाएँ" : "Services"}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      {myListings.length > 0 && (
        <div className="flex border-b border-stone-200">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-5 py-3 text-sm font-extrabold border-b-2 transition ${
              activeTab === "bookings"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-stone-500 hover:text-stone-800"
            }`}
            id="tab-provider-bookings"
          >
            {currentLanguage === "hi" ? "आने वाली बुकिंग्स" : "Farmer Bookings"} ({myBookings.length})
          </button>
          <button
            onClick={() => setActiveTab("listings")}
            className={`px-5 py-3 text-sm font-extrabold border-b-2 transition ${
              activeTab === "listings"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-stone-500 hover:text-stone-800"
            }`}
            id="tab-provider-services"
          >
            {currentLanguage === "hi" ? "मेरी सेवाएँ" : "My Listed Services"} ({myListings.length})
          </button>
          <button
            onClick={() => setActiveTab("add")}
            className={`px-5 py-3 text-sm font-extrabold border-b-2 transition flex items-center space-x-1.5 ${
              activeTab === "add"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-stone-500 hover:text-stone-800"
            }`}
            id="tab-provider-add"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{currentLanguage === "hi" ? "नयी सेवा जोड़ें" : "List New Service"}</span>
          </button>
        </div>
      )}

      {/* Tab Content Panels */}
      <div className="space-y-4">
        
        {/* Bookings tab */}
        {activeTab === "bookings" && (
          <div className="space-y-4">
            {myBookings.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-stone-200 text-stone-500">
                <Calendar className="h-12 w-12 mx-auto text-stone-300 mb-3" />
                <h3 className="text-lg font-bold text-stone-700">
                  {currentLanguage === "hi" ? "कोई बुकिंग अनुरोध नहीं मिला" : "No booking requests yet"}
                </h3>
                <p className="text-sm text-stone-400 mt-1">
                  {currentLanguage === "hi" 
                    ? "जब कोई किसान आपकी सेवा बुक करेगा, तो वह यहाँ दिखाई देगी।" 
                    : "When farmers schedule your machinery or laborers, requests will populate here."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myBookings.map((b) => (
                  <div key={b.id} className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4 shadow-sm hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="inline-block bg-stone-100 text-stone-700 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full mb-1">
                          {getCategoryLabel(b.category)}
                        </span>
                        <h4 className="text-base font-extrabold text-stone-900 leading-tight">
                          {b.listingTitle}
                        </h4>
                      </div>
                      
                      {/* Status pill */}
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                        b.status === "pending" ? "bg-amber-100 text-amber-800 border border-amber-200" :
                        b.status === "confirmed" ? "bg-emerald-100 text-emerald-800 border border-emerald-200" :
                        b.status === "completed" ? "bg-sky-100 text-sky-800 border border-sky-200" :
                        "bg-red-100 text-red-800 border border-red-200"
                      }`}>
                        {t(`status_${b.status}`)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">
                      <div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase">{currentLanguage === "hi" ? "किसान का नाम" : "Farmer"}</p>
                        <p className="font-bold text-stone-800 mt-0.5">{b.farmerName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase">{currentLanguage === "hi" ? "फ़ोन नंबर" : "Phone"}</p>
                        <p className="font-mono text-stone-800 font-semibold mt-0.5">{b.farmerPhone}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase">{currentLanguage === "hi" ? "काम की तारीख" : "Work Date"}</p>
                        <p className="font-bold text-stone-800 mt-0.5">{b.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase">{currentLanguage === "hi" ? "कार्य अवधि" : "Duration"}</p>
                        <p className="font-bold text-stone-800 mt-0.5">{b.duration} {b.category === "labor" ? (currentLanguage === "hi" ? "दिन" : "Days") : (currentLanguage === "hi" ? "घंटे" : "Hours")}</p>
                      </div>
                    </div>

                    <div className="text-xs text-stone-600 flex items-start space-x-1.5">
                      <MapPin className="h-4 w-4 text-stone-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block text-stone-700">{currentLanguage === "hi" ? "कार्य स्थल पता" : "Field Location"}</span>
                        <span>{b.location}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                      <p className="text-sm font-extrabold text-stone-800">
                        {currentLanguage === "hi" ? "कुल कमाई" : "Total Earnings"}: <span className="text-emerald-700 text-base">₹{b.totalCost}</span>
                      </p>

                      {/* Action buttons */}
                      <div className="flex items-center space-x-2">
                        {b.status === "pending" && (
                          <>
                            <button
                              onClick={() => onUpdateBookingStatus(b.id, "cancelled")}
                              className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition"
                              title="Reject Booking"
                              id={`reject-booking-${b.id}`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => onUpdateBookingStatus(b.id, "confirmed")}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1"
                              id={`accept-booking-${b.id}`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{currentLanguage === "hi" ? "मंजूर करें" : "Accept"}</span>
                            </button>
                          </>
                        )}
                        {b.status === "confirmed" && (
                          <button
                            onClick={() => onUpdateBookingStatus(b.id, "completed")}
                            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1"
                            id={`complete-booking-${b.id}`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{currentLanguage === "hi" ? "काम पूरा हुआ" : "Complete Work"}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Listings tab */}
        {activeTab === "listings" && (
          <div className="space-y-4">
            {myListings.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-stone-200 text-stone-500">
                <Tractor className="h-12 w-12 mx-auto text-stone-300 mb-3" />
                <h3 className="text-lg font-bold text-stone-700">
                  {currentLanguage === "hi" ? "कोई सूचीबद्ध सेवा नहीं है" : "You have no active services"}
                </h3>
                <p className="text-sm text-stone-400 mt-1">
                  {currentLanguage === "hi" 
                    ? "किसानों को काम पर बुलाने के लिए अपनी मशीनरी या मज़दूर सेवा जोड़ें।" 
                    : "Publish your machinery or laborers so farmers can browse and schedule bookings."}
                </p>
                <button
                  onClick={() => setActiveTab("add")}
                  className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition"
                  id="dashboard-add-first-service"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>{currentLanguage === "hi" ? "नयी सेवा जोड़ें" : "Add Service"}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myListings.map((l) => (
                  <div key={l.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
                    {l.imageUrl && (
                      <img src={l.imageUrl} alt={l.title} className="h-40 w-full object-cover" />
                    )}
                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="inline-block bg-emerald-50 text-emerald-800 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                          {getCategoryLabel(l.category)}
                        </span>
                        <h4 className="text-base font-extrabold text-stone-900 leading-tight">
                          {l.title}
                        </h4>
                        <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                          {l.description}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-stone-100">
                        <div className="flex justify-between items-center text-xs text-stone-600">
                          <span>{currentLanguage === "hi" ? "सेवा क्षेत्र" : "Service Region"}:</span>
                          <span className="font-semibold text-stone-800 flex items-center">
                            <MapPin className="h-3 w-3 mr-0.5 text-stone-400" />
                            {l.village}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-stone-50 px-4 py-3 border-t border-stone-100 flex justify-between items-center">
                      <span className="text-[10px] text-stone-400 font-mono">ID: {l.id}</span>
                      <button
                        onClick={() => onDeleteListing(l.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition"
                        title="Delete Service"
                        id={`delete-service-${l.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Add Listing tab */}
        {activeTab === "add" && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 max-w-2xl mx-auto shadow-sm">
            <h3 className="text-lg font-extrabold text-stone-900 border-b border-stone-100 pb-3 mb-4 flex items-center space-x-2">
              <PlusCircle className="h-5 w-5 text-emerald-600" />
              <span>{t("createListing")}</span>
            </h3>

            {myListings.length === 0 && (
              <div className="bg-amber-50 border border-amber-200/60 text-amber-950 rounded-2xl p-4 mb-5 text-xs font-semibold leading-relaxed flex items-start space-x-2.5">
                <span className="text-base shrink-0">📋</span>
                <div>
                  <p className="font-extrabold text-stone-800 mb-0.5">
                    {currentLanguage === "hi" ? "सेवा पंजीकरण आवश्यक है" : "Service Registration Required"}
                  </p>
                  <p className="text-stone-600">
                    {currentLanguage === "hi"
                      ? "प्रदाता सुविधाओं (बुकिंग और डैशबोर्ड) का उपयोग करने के लिए आपको कम से कम एक ट्रैक्टर, कृषि मशीनरी या कृषि मज़दूर सेवा पंजीकृत करनी होगी।"
                      : "To access the service provider dashboard and start receiving bookings, please list your first machinery or agricultural labor service."}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-700 text-xs font-semibold p-3 rounded-xl border border-red-100">
                  ⚠️ {error}
                </div>
              )}
              {success && (
                <div className="bg-emerald-50 text-emerald-800 text-xs font-semibold p-3 rounded-xl border border-emerald-100">
                  ✓ {success}
                </div>
              )}

              {/* Service Category */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-stone-600 block">
                  {currentLanguage === "hi" ? "सेवा की श्रेणी चुनें" : "Select Service Category"}
                </label>
                
                {/* Farming Equipment & Services */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-stone-400 tracking-wider">
                    {currentLanguage === "hi" ? "कृषि सेवाएँ (Farming Services)" : "Farming Services"}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(["labor", "tractor", "rotavator", "thresher", "trolley", "harvester", "seeder"] as ServiceCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`p-2 rounded-xl border text-xs font-bold transition text-center ${
                          category === cat
                            ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/10"
                            : "border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50"
                        }`}
                        id={`category-choice-${cat}`}
                      >
                        {getCategoryLabel(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animal Doctor */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-stone-400 tracking-wider">
                    {currentLanguage === "hi" ? "पशु स्वास्थ्य (Animal Health)" : "Animal Health"}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(["doctor"] as ServiceCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`p-2 rounded-xl border text-xs font-bold transition text-center ${
                          category === cat
                            ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/10"
                            : "border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50"
                        }`}
                        id={`category-choice-${cat}`}
                      >
                        🩺 {getCategoryLabel(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Construction Workers */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-stone-400 tracking-wider">
                    {currentLanguage === "hi" ? "घर बनाने के मिस्त्री व कारीगर (Construction & Building)" : "Construction & Building"}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(["construction_mason", "construction_painter", "construction_plumber", "construction_electrician", "construction_helper"] as ServiceCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`p-2 rounded-xl border text-xs font-bold transition text-center ${
                          category === cat
                            ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/10"
                            : "border-stone-200 hover:border-stone-300 text-stone-700 bg-stone-50/50"
                        }`}
                        id={`category-choice-${cat}`}
                      >
                        🔨 {getCategoryLabel(cat)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-600 block">{currentLanguage === "hi" ? "सेवा का शीर्षक" : "Service Title"}</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t("titleLabel")}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                  id="add-service-title"
                />
              </div>

              {/* Rate & Unit */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 block">
                    {currentLanguage === "hi" ? "सेवा दर (रुपये में)" : "Service Rate (In Rupees)"}
                  </label>
                  <input
                    type="number"
                    value={rate || ""}
                    onChange={(e) => setRate(Math.max(0, parseInt(e.target.value) || 0))}
                    placeholder="e.g. 500"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition font-mono"
                    id="add-service-rate"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 block">
                    {currentLanguage === "hi" ? "दर इकाई" : "Rate Unit"}
                  </label>
                  <select
                    value={rateUnit}
                    onChange={(e) => setRateUnit(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                    id="add-service-rate-unit"
                  >
                    <option value="day">{currentLanguage === "hi" ? "प्रति दिन (Per Day)" : "Per Day"}</option>
                    <option value="hour">{currentLanguage === "hi" ? "प्रति घंटा (Per Hour)" : "Per Hour"}</option>
                    <option value="acre">{currentLanguage === "hi" ? "प्रति एकड़ (Per Acre)" : "Per Acre"}</option>
                  </select>
                </div>
              </div>


              {/* Location Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 block">{t("village")}</label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                    id="add-service-village"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 block">{t("district")}</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                    id="add-service-district"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-600 block">{currentLanguage === "hi" ? "सेवा विवरण" : "Service Description"}</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder={t("descLabel")}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                  id="add-service-description"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3 rounded-xl shadow-md transition flex items-center justify-center space-x-1.5"
                id="add-service-submit-btn"
              >
                <Check className="h-4 w-4" />
                <span>{t("submitListing")}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
