// ── Core Types ──────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count: number;
  children?: Category[];
}

export interface Provider {
  id: string;
  name: string;
  slug: string;
  entityType: "individual" | "business" | "clinic" | "studio";
  category: string;
  subcategory?: string;
  specialties: string[];
  description: string;
  fullDescription?: string;
  image: string;
  logo?: string;
  rating: number;
  reviewCount: number;
  location: {
    address: string;
    city: string;
    state: string;
    zip: string;
    lat?: number;
    lng?: number;
  };
  contact: {
    phone: string;
    email?: string;
    website?: string;
  };
  verification: {
    identity: boolean;
    license: boolean;
    insurance: boolean;
    background: boolean;
  };
  featured: boolean;
  premium: boolean;
  yearsInBusiness?: number;
  languages?: string[];
  availability?: string;
  priceRange?: "$" | "$$" | "$$$" | "$$$$";
  services?: Service[];
  credentials?: Credential[];
  reviews?: Review[];
  hours?: BusinessHours[];
  socials?: Social[];
}

export interface Service {
  name: string;
  duration?: string;
  price?: string;
}

export interface Credential {
  type: "license" | "certification" | "insurance" | "education";
  name: string;
  issuer?: string;
  verified: boolean;
}

export interface Review {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  content: string;
  verified: boolean;
  helpful?: number;
}

export interface BusinessHours {
  day: string;
  time: string;
}

export interface Social {
  platform: string;
  url: string;
}

export type ViewMode = "card" | "list" | "map";
export type SortOption = "relevance" | "rating" | "reviews" | "distance" | "recent" | "featured";

export interface SearchFilters {
  query: string;
  location: string;
  category: string;
  tags: string[];
  rating: number;
  priceRange: string[];
  verified: boolean;
  availability: string;
  radius: number;
}
