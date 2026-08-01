export type Language = 
  | 'en' // English
  | 'hi' // Hindi (हिन्दी)
  | 'pa' // Punjabi (ਪੰਜਾਬੀ)
  | 'mr' // Marathi (मराठी)
  | 'te' // Telugu (తెలుగు)
  | 'ta' // Tamil (தமிழ்)
  | 'bn' // Bengali (বাংলা)
  | 'gu' // Gujarati (ગુજરાતી)
  | 'kn' // Kannada (ಕನ್ನಡ)
  | 'ml'; // Malayalam (മലയാളം)

export type UserRole = 'farmer' | 'provider';
export type AccountType = 'seeker' | 'provider' | 'both';

export type ServiceCategory = 
  | 'labor' 
  | 'tractor' 
  | 'rotavator' 
  | 'thresher' 
  | 'trolley' 
  | 'harvester' 
  | 'seeder'
  | 'doctor'
  | 'construction_mason'
  | 'construction_painter'
  | 'construction_plumber'
  | 'construction_electrician'
  | 'construction_helper';

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  accountType?: AccountType;
  village: string;
  district: string;
  state: string;
  language: Language;
}

export interface Listing {
  id: string;
  providerId: string;
  providerName: string;
  providerPhone: string;
  category: ServiceCategory;
  title: string;
  description: string;
  rate: number; // In Rupees
  rateUnit: 'hour' | 'day' | 'acre';
  village: string;
  district: string;
  state: string;
  rating: number;
  available: boolean;
  reviewsCount: number;
  imageUrl?: string;
}

export interface CattleListing {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  type: 'cow' | 'buffalo' | 'goat' | 'sheep' | 'bull' | 'other';
  breed: string;
  age: number; // in years/months
  milkYield?: number; // Liters per day (if applicable)
  price: number; // In Rupees
  description: string;
  village: string;
  district: string;
  state: string;
  imageUrl?: string;
  available: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  phone: string;
  specialty: string;
  experience: number; // years
  fees: number; // In Rupees
  rating: number;
  reviewsCount: number;
  village: string;
  district: string;
  state: string;
  available: boolean;
  imageUrl?: string;
}

export interface Booking {
  id: string;
  listingId: string;
  listingTitle: string;
  category: ServiceCategory;
  providerId: string;
  providerName: string;
  providerPhone: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  date: string; // YYYY-MM-DD
  duration: number; // e.g. 5 hours or 3 days
  totalCost: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  location: string;
  createdAt: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface TranslationDictionary {
  [key: string]: {
    [lang in Language]: string;
  };
}
