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

/** ---- Camada de comunidade, portfólio e mapa vivo ---- */

export type CreatorKind = "guia" | "restaurante" | "pousada" | "comercio" | "operador";

export type Creator = {
  id: string;
  kind: CreatorKind;
  name: string;
  handle: string;
  tagline: string;
  bio: string;
  avatar: string;
  cover: string;
  location: string;
  coordinates: [number, number];
  rating: number;
  reviews: number;
  verified: boolean;
  badges: string[];
  placeId?: string;
  guideId?: string;
  whatsapp?: string;
  category?: Category;
};

export type PostCategory =
  | "roteiro"
  | "dica"
  | "historia"
  | "gastronomia"
  | "nautica"
  | "curiosidade";

export type MapStickerId =
  | "guaiamu"
  | "gaivota"
  | "tartaruga"
  | "barco"
  | "restaurante"
  | "guia"
  | "tesouro"
  | "recife"
  | "lua";

export type CommunityPost = {
  id: string;
  title: string;
  subtitle: string;
  excerpt: string;
  body: string[];
  category: PostCategory;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorKind: CreatorKind;
  publishedAt: string;
  readMinutes: number;
  cover: string;
  coordinates: [number, number];
  sticker: MapStickerId;
  placeName: string;
  placeId?: string;
  tags: string[];
  likes: number;
  comments: number;
  linkedGuideId?: string;
  linkedExperienceId?: string;
  linkedCreatorId?: string;
};

export type ServicePackage = {
  id: string;
  creatorId: string;
  title: string;
  summary: string;
  price: number;
  duration: string;
  groupSize: string;
  includes: string[];
  highlights: string[];
  image: string;
  coordinates: [number, number];
  rating: number;
  reviews: number;
  badge?: string;
};

export type ReviewCriterion =
  | "pontualidade"
  | "seguranca"
  | "comunicacao"
  | "experiencia"
  | "atendimento"
  | "localizacao";

export type Review = {
  id: string;
  targetId: string;
  targetType: "guia" | "pacote" | "estabelecimento" | "experiencia";
  author: string;
  avatar: string;
  rating: number;
  criteria: Partial<Record<ReviewCriterion, number>>;
  text: string;
  date: string;
  helpful: number;
  verifiedPurchase?: boolean;
  response?: { text: string; date: string };
};

export type MapSticker = {
  id: string;
  sticker: MapStickerId;
  label: string;
  description: string;
  coordinates: [number, number];
  targetId: string;
  targetType: "guia" | "estabelecimento" | "experiencia" | "post";
  placeId?: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedBy: string[];
};
