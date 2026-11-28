export type MascotPose =
  | "welcome"
  | "explorer"
  | "navigator"
  | "traveler"
  | "celebrating"
  | "searching"
  | "confused"
  | "relaxing"
  | "safety"
  | "local_guide";

export type Category =
  | "lanchas"
  | "praias"
  | "gastronomia"
  | "pousadas"
  | "trilhas"
  | "mergulho";

export type Vessel = {
  name: string;
  feet: number;
  engine: string;
  capacity: number;
  amenities: string[];
  image: string;
};

export type TimelineStop = {
  time: string;
  title: string;
  description: string;
};

export type Experience = {
  id: string;
  title: string;
  kicker: string;
  location: string;
  image: string;
  gallery: string[];
  price: number;
  duration: string;
  durationHours: number;
  rating: number;
  reviews: number;
  guideId: string;
  vessel: Vessel;
  badge?: string;
  badgeTone?: "blue" | "green" | "coral";
  coordinates: [number, number];
  departure: string;
  category: Category;
  includes: string[];
  excludes: string[];
  itinerary: TimelineStop[];
  safety: string[];
};

export type Guide = {
  id: string;
  name: string;
  shortName: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  rating: number;
  reviews: number;
  years: number;
  languages: string[];
  badges: string[];
  cadastur: string;
  location: string;
};

export type Place = {
  id: string;
  name: string;
  subtitle: string;
  category: Category;
  distance: string;
  image: string;
  coordinates: [number, number];
};

export type NauticalFilters = {
  feetRange: [number, number];
  engine: "qualquer" | "bi-motor" | "mono-motor";
  departure: "qualquer" | "Santa Luzia" | "Conceição de Jacareí" | "Mangaratiba";
  amenities: string[];
  maxPrice: number;
};

export type TransportRoute = {
  id: string;
  origin: string;
  destination: string;
  mode: "Flexboat" | "Barca" | "Lancha";
  operator: string;
  duration: string;
  price: number;
  departures: string[];
  pier: string;
  note: string;
  image: string;
  verifiedAt: string;
};

export type SocialPost = {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  place: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  tags: string[];
  guideId?: string;
  experienceId?: string;
};

export type ItineraryEntry = {
  id: string;
  day: number;
  time: string;
  endTime?: string;
  title: string;
  description: string;
  icon: "coffee" | "boat" | "anchor" | "utensils" | "sun" | "moon";
  place?: string;
};
