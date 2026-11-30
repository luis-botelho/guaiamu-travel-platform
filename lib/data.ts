import type {
  Achievement,
  Category,
  CommunityPost,
  Creator,
  Experience,
  Guide,
  ItineraryEntry,
  MapSticker,
  MapStickerId,
  NauticalFilters,
  Place,
  Review,
  ServicePackage,
  SocialPost,
  TransportRoute,
} from "@/lib/types";

import { assetPath } from "@/lib/routeParams";

const RAW_IMG = {
  logo: "/images/01-guaiamu-crab-logo.jpg",
  avatar: "/images/02-profile.jpg",
  mascot: "/images/13-guaiamu-companheiro-de-viagem.jpg",
  mascotCaptain: "/images/11-mascote-guaiamu-navegador-com-quepe-de-capitao.jpg",
  mascotExplorer: "/images/52-mascote-guaiamu-explorador-de-ilhas.jpg",
  mascotCelebrating: "/images/64-playful-vibrant-royal-blue-guaiamum-land-crab.jpg",
  mascotRelaxing: "/images/51-guaiamu-mascot-crab-resting-relaxed-on-a.jpg",
  hero: "/images/24-image.jpg",
  speedboat: "/images/14-a-luxury-speedboat-cruising-through-the-crystalline.jpg",
  speedboatPremium: "/images/45-modern-high-end-speed-boat-gliding-through.jpg",
  snorkel: "/images/46-under-water-and-above-water-split-perspective.jpg",
  botinasDrone: "/images/47-drone-panoramic-view-of-ilhas-botinas-twin.jpg",
  floatingRestaurant: "/images/48-rustic-beachfront-floating-wooden-caicara-seafood-restaurant.jpg",
  captainMarcelo: "/images/49-close-up-portrait-of-a-brazilian-local.jpg",
  captainRenan: "/images/71-image.jpg",
  lagoaAzul: "/images/26-natural-pool-of-calm-crystalline-aquamarine-waters.jpg",
  lagoaAzulFish: "/images/39-crystal-clear-turquoise-waters-of-lagoa-azul.jpg",
  dentista: "/images/16-praia-do-dentista-in-ilha-da-gipoia.jpg",
  dentistaSunset: "/images/55-golden-sunset-over-praia-do-dentista-on.jpg",
  botinas: "/images/17-twin-rock-formations-of-ilhas-botinas-in.jpg",
  botinasFeed: "/images/25-two-iconic-twin-rocky-islets-in-angra.jpg",
  praiaGrande: "/images/18-praia-grande-beach-in-angra-dos-reis.jpg",
  lopesMendes: "/images/21-untouched-paradise-lopes-mendes-beach-in-ilha.jpg",
  lopesMendesAerial: "/images/31-expansive-panoramic-vista-of-lopes-mendes-beach.jpg",
  aventureiro: "/images/22-praia-do-aventureiro-in-ilha-grande-with.jpg",
  turtle: "/images/23-close-up-of-a-green-sea-turtle.jpg",
  guaiamuBlue: "/images/72-modern-speedboat-anchored-in-crystal-clear-emerald.jpg",
  guideThiago: "/images/19-portrait-of-a-friendly-brazilian-boat-captain.jpg",
  guideMariana: "/images/20-portrait-of-a-brazilian-female-marine-biologist.jpg",
  travelerMarina: "/images/30-sun-kissed-traveler-woman-with-wavy-brown.jpg",
  travelerAvatar: "/images/63-image.jpg",
  enseadaPalmas: "/images/33-crystal-calm-turquoise-seawater-of-enseada-de.jpg",
  foodCaiçara: "/images/28-traditional-brazilian-seafood-meal-served-on-rustic.jpg",
  fishTelha: "/images/35-mouth-watering-fresh-whole-crispy-fried-fish.jpg",
  sacoDoCeu: "/images/56-floating-rustic-wooden-seafood-restaurant-deck-at.jpg",
  routeMap: "/images/44-image.jpg",
  transportMap: "/images/12-image.jpg",
  gipoia: "/images/65-emerald-tropical-waters-at-ilha-da-gipoia.jpg",
  aventureiroDrone: "/images/66-sweeping-aerial-drone-vista-of-praia-do.jpg",
  turtleGuide: "/images/67-underwater-view-of-a-green-sea-turtle.jpg",
  caiçaraBoat: "/images/68-traditional-caicara-wooden-fishing-vessel-anchored-in.jpg",
  boatBow: "/images/57-bow-of-a-modern-wooden-boat-cutting.jpg",
  hiker: "/images/60-hiker-standing-on-the-granite-summit-of.jpg",
  caipirinha: "/images/61-two-fresh-passionfruit-and-lime-caipirinhas-with.jpg",
  hiddenCove: "/images/62-secluded-hidden-beach-cove-with-pristine-turquoise.jpg",
} as const;

/** Imagens cruas precisam do subcaminho no build estático (o Next só reescreve <Link>). */
export const IMG: { readonly [K in keyof typeof RAW_IMG]: string } = Object.fromEntries(
  Object.entries(RAW_IMG).map(([key, path]) => [key, assetPath(path)]),
) as { readonly [K in keyof typeof RAW_IMG]: string };

export const CATEGORIES: Array<{ id: Category; label: string; icon: string }> = [
  { id: "lanchas", label: "Lanchas", icon: "sailing" },
  { id: "praias", label: "Praias", icon: "beach_access" },
  { id: "gastronomia", label: "Gastronomia", icon: "restaurant" },
  { id: "pousadas", label: "Pousadas", icon: "hotel" },
  { id: "trilhas", label: "Trilhas", icon: "hiking" },
  { id: "mergulho", label: "Mergulho", icon: "scuba_diving" },
];

export const DEFAULT_FILTERS: NauticalFilters = {
  feetRange: [25, 32],
  engine: "qualquer",
  departure: "qualquer",
  amenities: [],
  maxPrice: 300,
};

export const AMENITIES = ["Cooler com gelo", "Snorkel incluso", "Bluetooth", "Flutuadores", "Água mineral"];

export const EXPERIENCES: Experience[] = [
  {
    id: "ilhas-paradisiacas",
    title: "Passeio de Lancha pelas Ilhas Paradisíacas & Lagoa Azul",
    kicker: "Costa Secreta · Baía da Ilha Grande",
    location: "Angra dos Reis & Ilha Grande",
    image: IMG.speedboat,
    gallery: [IMG.speedboatPremium, IMG.snorkel, IMG.botinasDrone, IMG.floatingRestaurant],
    price: 180,
    duration: "5 Horas",
    durationHours: 5,
    rating: 4.98,
    reviews: 210,
    guideId: "capitao-marcelo",
    vessel: {
      name: "Lancha Guaiamu Blue",
      feet: 28,
      engine: "Bi-motor Suzuki 250HP",
      capacity: 12,
      amenities: ["Cooler com gelo", "Snorkel incluso", "Bluetooth", "Flutuadores", "Água mineral"],
      image: IMG.guaiamuBlue,
    },
    badge: "Cadastur: exemplo não validado",
    badgeTone: "blue",
    coordinates: [-44.716, -22.995],
    departure: "Cais de Santa Luzia",
    category: "lanchas",
    includes: [
      "Máscara e snorkel higienizados",
      "Cooler térmico grande com gelo filtrado",
      "Colete salva-vidas ilustrativo",
      "Água mineral gelada à vontade",
      "Flutuadores anatômicos tipo 'espaguete'",
    ],
    excludes: ["Almoço no restaurante flutuante", "Taxa de turismo (quando vigente)"],
    itinerary: [
      { time: "09:30", title: "Embarque no Cais Santa Luzia", description: "Check-in rápido, acomodação na lancha e orientações de segurança com o Capitão." },
      { time: "10:15", title: "Ilhas Botinas", description: "Cartão-postal de Angra, parada de 45 min para snorkel nas águas mais límpidas e profundas." },
      { time: "11:30", title: "Lagoa Azul", description: "Piscina natural rasa com centenas de peixinhos tropicais, máscaras e flutuadores inclusos." },
      { time: "13:00", title: "Praia de Araçatiba & Almoço", description: "Parada para almoço caiçara à beira d'água (refeição opcional e paga à parte)." },
      { time: "14:30", title: "Praia do Dentista", description: "Areia finíssima e mar tranquilo estilo caribenho para relaxar antes do retorno." },
      { time: "15:30", title: "Retorno ao Cais Santa Luzia", description: "Desembarque com tempo para o cheirinho de terra e o pôr do sol na marina." },
    ],
    safety: ["Cadastur: exemplo não validado", "Certificação ilustrativa", "Guia ilustrativo"],
  },
  {
    id: "botinas-snorkel",
    title: "Mergulho & Snorkel Guiado nas Ilhas Botinas",
    kicker: "Ilhas Botinas · Angra dos Reis",
    location: "Ilhas Botinas • Angra dos Reis",
    image: IMG.snorkel,
    gallery: [IMG.snorkel, IMG.botinasDrone, IMG.turtle, IMG.botinas],
    price: 150,
    duration: "3h30 de duração",
    durationHours: 3.5,
    rating: 4.95,
    reviews: 98,
    guideId: "capitao-renan",
    vessel: {
      name: "Lancha Guaiamu Blue",
      feet: 26,
      engine: "Bi-motor Yamaha 200HP",
      capacity: 10,
      amenities: ["Cooler com gelo", "Snorkel incluso", "Bluetooth"],
      image: IMG.guaiamuBlue,
    },
    badge: "Mais procurado · exemplo",
    badgeTone: "coral",
    coordinates: [-44.724, -23.008],
    departure: "Cais de Santa Luzia",
    category: "mergulho",
    includes: ["Máscara e snorkel", "Coletes ilustrativos", "Guia biólogo marinho"],
    excludes: ["Almoço", "Transporte até o cais"],
    itinerary: [
      { time: "08:30", title: "Embarque", description: "Recebimento no cais e checagem dos equipamentos." },
      { time: "09:15", title: "Ilhas Botinas", description: "Snorkel entre cardumes e formações rochosas." },
      { time: "10:45", title: "Parada para banho", description: "Águas cristalinas e tempo para fotos." },
      { time: "12:00", title: "Retorno", description: "Volta ao cais com lanche leve a bordo." },
    ],
    safety: ["Cadastur: exemplo não validado", "Certificação ilustrativa", "Biólogo marinho (exemplo)"],
  },
  {
    id: "expedicao-ilhas-secretas",
    title: "Expedição Ilhas Secretas & Fenda da Gipóia",
    kicker: "Roteiro exclusivo · Lancha Rápida 28 pés",
    location: "Ilha da Gipóia · Angra dos Reis",
    image: IMG.gipoia,
    gallery: [IMG.gipoia, IMG.hiddenCove, IMG.turtleGuide, IMG.floatingRestaurant],
    price: 190,
    duration: "6h de duração",
    durationHours: 6,
    rating: 4.99,
    reviews: 176,
    guideId: "capitao-renan",
    vessel: {
      name: "Guaiamu Blue II",
      feet: 28,
      engine: "Bi-motor Suzuki 250HP",
      capacity: 10,
      amenities: ["Cooler com gelo", "Snorkel incluso", "Bluetooth", "Água mineral"],
      image: IMG.boatBow,
    },
    badge: "Saída ilustrativa · 09:30",
    badgeTone: "blue",
    coordinates: [-44.678, -23.041],
    departure: "Cais de Santa Luzia",
    category: "lanchas",
    includes: ["Snorkel com tartarugas", "Coletes ilustrativos", "Almoço caiçara de frutos do mar"],
    excludes: ["Bebidas", "Taxa de turismo (quando vigente)"],
    itinerary: [
      { time: "09:30", title: "Embarque", description: "Cais de Santa Luzia com brief de segurança." },
      { time: "10:30", title: "Fenda da Gipóia", description: "Banho na fenda rochosa e fotos da luz neon." },
      { time: "12:00", title: "Ilha Botinas", description: "Snorkel com tartarugas em águas cristalinas." },
      { time: "13:30", title: "Almoço caiçara", description: "Frutos do mar frescos em restaurante flutuante." },
    ],
    safety: ["Cadastur: exemplo não validado", "Embarcação ilustrativa", "Guia ilustrativo"],
  },
  {
    id: "volta-completa-ilha-grande",
    title: "Volta Completa na Ilha Grande em 1 Dia",
    kicker: "Circuito oceânico · 8h de navegação",
    location: "Ilha Grande · Angra dos Reis",
    image: IMG.aventureiroDrone,
    gallery: [IMG.aventureiroDrone, IMG.lopesMendes, IMG.hiddenCove, IMG.boatBow],
    price: 260,
    duration: "8h de navegação",
    durationHours: 8,
    rating: 4.97,
    reviews: 143,
    guideId: "capitao-renan",
    vessel: {
      name: "Guaiamu Blue II",
      feet: 32,
      engine: "Bi-motor Volvo Penta 300HP",
      capacity: 12,
      amenities: ["Cooler com gelo", "Snorkel incluso", "Bluetooth", "Flutuadores"],
      image: IMG.boatBow,
    },
    badge: "Saída ilustrativa · 08:00",
    badgeTone: "blue",
    coordinates: [-44.312, -23.104],
    departure: "Conceição de Jacareí",
    category: "lanchas",
    includes: ["Snorkel incluso", "Tripulação ilustrativa", "Parada em Aventureiro e Parnaioca"],
    excludes: ["Alimentação", "Taxa de turismo (quando vigente)"],
    itinerary: [
      { time: "08:00", title: "Embarque em Conceição de Jacareí", description: "Travessia inicial até a costa oeste da ilha." },
      { time: "10:00", title: "Praia do Aventureiro", description: "Coqueiro deitado e mar oceânico." },
      { time: "12:30", title: "Parnaioca", description: "Banho em águas remotas e almoço livre." },
      { time: "16:00", title: "Retorno", description: "Volta ao continente no fim da tarde." },
    ],
    safety: ["Cadastur: exemplo não validado", "Embarcação ilustrativa", "Tripulação ilustrativa"],
  },
  {
    id: "lagoa-azul-privativa",
    title: "Lagoa Azul em Lancha Exclusiva",
    kicker: "Águas esmeralda · Piscina natural",
    location: "Lagoa Azul · Ilha Grande",
    image: IMG.lagoaAzul,
    gallery: [IMG.lagoaAzul, IMG.lagoaAzulFish, IMG.turtle, IMG.speedboat],
    price: 240,
    duration: "4h de duração",
    durationHours: 4,
    rating: 4.96,
    reviews: 121,
    guideId: "capitao-thiago",
    vessel: {
      name: "Blue Crab 25",
      feet: 25,
      engine: "Mono-motor Suzuki 175HP",
      capacity: 8,
      amenities: ["Cooler com gelo", "Bluetooth"],
      image: IMG.speedboat,
    },
    badge: "Mar calmo 26°C · exemplo",
    badgeTone: "blue",
    coordinates: [-44.697, -23.048],
    departure: "Conceição de Jacareí",
    category: "lanchas",
    includes: ["Flutuadores", "Snorkel", "Água mineral"],
    excludes: ["Almoço"],
    itinerary: [
      { time: "09:00", title: "Embarque", description: "Cais de Conceição de Jacareí." },
      { time: "09:30", title: "Lagoa Azul", description: "Piscina natural com peixes tropicais." },
      { time: "12:00", title: "Retorno", description: "Volta ao cais." },
    ],
    safety: ["Cadastur: exemplo não validado", "Certificação ilustrativa"],
  },
  {
    id: "dentista-sunset",
    title: "Pôr do Sol na Praia do Dentista",
    kicker: "Golden hour · Ilha da Gipóia",
    location: "Praia do Dentista · Ilha da Gipóia",
    image: IMG.dentistaSunset,
    gallery: [IMG.dentistaSunset, IMG.dentista, IMG.speedboatPremium, IMG.caipirinha],
    price: 120,
    duration: "2h30 de duração",
    durationHours: 2.5,
    rating: 4.93,
    reviews: 76,
    guideId: "capitao-thiago",
    vessel: {
      name: "Blue Crab 25",
      feet: 25,
      engine: "Mono-motor Suzuki 175HP",
      capacity: 8,
      amenities: ["Cooler com gelo", "Bluetooth"],
      image: IMG.speedboat,
    },
    coordinates: [-44.651, -23.026],
    departure: "Cais de Santa Luzia",
    category: "lanchas",
    includes: ["Drinks tropicais", "Coletes ilustrativos"],
    excludes: ["Transporte até o cais"],
    itinerary: [
      { time: "16:30", title: "Embarque", description: "Saída do cais no fim da tarde." },
      { time: "17:15", title: "Praia do Dentista", description: "Banho e drinks no pôr do sol." },
      { time: "19:00", title: "Retorno", description: "Volta com a marina iluminada." },
    ],
    safety: ["Cadastur: exemplo não validado", "Certificação ilustrativa"],
  },
];

export const GUIDES: Guide[] = [
  {
    id: "capitao-renan",
    name: "Capitão Renan Silva",
    shortName: "Capitão Renan",
    role: "Biólogo Marinho & Mergulhador Profissional",
    specialty: "Ilhas secretas, fendas marinhas e biologia marinha",
    bio: "“Nascido e criado na Vila do Abraão. Meu objetivo de vida é mostrar aos viajantes os recantos que os barcos turísticos tradicionais não alcançam: praias desertas, fendas marinhas cristalinas e o verdadeiro sabor caiçara.”",
    image: IMG.captainRenan,
    rating: 4.98,
    reviews: 312,
    years: 14,
    languages: ["Português (Nativo)", "Inglês (Fluente)", "Espanhol"],
    badges: ["Nativo de Ilha Grande (exemplo)", "Cadastur: exemplo não validado", "Embarcação ilustrativa", "Guia ilustrativo"],
    cadastur: "exemplo não validado",
    location: "Vila do Abraão · Ilha Grande",
  },
  {
    id: "capitao-marcelo",
    name: "Capitão Marcelo",
    shortName: "Capitão Marcelo",
    role: "Comandante nativo da Baía da Ilha Grande",
    specialty: "Enseadas protegidas e navegação de lancha rápida",
    bio: "“Nasci na Ilha Grande e conheço cada enseada e maré por nome. Meu compromisso é te levar aos melhores cantos antes dos grandes passeios chegarem!”",
    image: IMG.captainMarcelo,
    rating: 4.98,
    reviews: 210,
    years: 12,
    languages: ["Português (Nativo)", "Inglês"],
    badges: ["Nativo (exemplo)", "Cadastur: exemplo não validado", "Guia ilustrativo"],
    cadastur: "exemplo não validado",
    location: "Angra dos Reis · Cais Santa Luzia",
  },
  {
    id: "capitao-thiago",
    name: "Capitão Thiago",
    shortName: "Capitão Thiago",
    role: "Especialista em enseadas secretas",
    specialty: "Lagoa Azul, Dentista e travessias rápidas",
    bio: "Navegando na Baía da Ilha Grande há anos, Thiago conhece cada enseada e sabe escolher o melhor horário conforme a maré e o vento.",
    image: IMG.guideThiago,
    rating: 5.0,
    reviews: 88,
    years: 10,
    languages: ["Português (Nativo)", "Inglês"],
    badges: ["Nativo (exemplo)", "Cadastur: exemplo não validado"],
    cadastur: "exemplo não validado",
    location: "Conceição de Jacareí",
  },
  {
    id: "mariana-biologa",
    name: "Mariana Bióloga",
    shortName: "Mariana Bióloga",
    role: "Bióloga marinha & guia de ecoturismo",
    specialty: "Trilhas da Mata Atlântica & vida marinha",
    bio: "Mariana conecta ciência e encantamento em cada saída, com foco em conservação e interpretação ambiental.",
    image: IMG.guideMariana,
    rating: 4.97,
    reviews: 64,
    years: 6,
    languages: ["Português (Nativo)", "Inglês", "Francês"],
    badges: ["Ecoturismo (exemplo)", "Cadastur: exemplo não validado"],
    cadastur: "exemplo não validado",
    location: "Ilha Grande",
  },
];

export const PLACES: Place[] = [
  { id: "praia-do-dentista", name: "Praia do Dentista", subtitle: "Ilha da Gipóia", category: "praias", distance: "3.2 km", image: IMG.dentista, coordinates: [-44.651, -23.026] },
  { id: "ilhas-botinas", name: "Ilhas Botinas", subtitle: "Cartão-postal", category: "praias", distance: "4.1 km", image: IMG.botinas, coordinates: [-44.724, -23.008] },
  { id: "praia-grande", name: "Praia Grande", subtitle: "Fácil acesso", category: "praias", distance: "1.5 km", image: IMG.praiaGrande, coordinates: [-44.731, -22.972] },
  { id: "lopes-mendes", name: "Lopes Mendes", subtitle: "Entre as mais belas do mundo", category: "praias", distance: "12 km", image: IMG.lopesMendes, coordinates: [-44.279, -23.106] },
  { id: "aventureiro", name: "Praia do Aventureiro", subtitle: "O coqueiro deitado icônico", category: "praias", distance: "22 km", image: IMG.aventureiro, coordinates: [-44.318, -23.114] },
  { id: "lagoa-azul", name: "Lagoa Azul", subtitle: "Piscina natural", category: "praias", distance: "8 km", image: IMG.lagoaAzul, coordinates: [-44.697, -23.048] },
  { id: "saco-do-ceu", name: "Saco do Céu", subtitle: "Santuário ecológico", category: "gastronomia", distance: "14 km", image: IMG.sacoDoCeu, coordinates: [-44.665, -23.072] },
];

export const TRANSPORT_ROUTES: TransportRoute[] = [
  {
    id: "jacarei",
    origin: "Conceição de Jacareí",
    destination: "Vila do Abraão",
    mode: "Flexboat",
    operator: "Operador ilustrativo · flexboat",
    duration: "15 a 20 min",
    price: 70,
    departures: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30"],
    pier: "Cais de Conceição",
    note: "Cais de Conceição • Distância náutica mais curta até a ilha",
    image: IMG.speedboat,
    verifiedAt: "exemplo",
  },
  {
    id: "angra",
    origin: "Angra dos Reis",
    destination: "Vila do Abraão",
    mode: "Barca",
    operator: "Operador ilustrativo · barca",
    duration: "25 a 40 min",
    price: 60,
    departures: ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],
    pier: "Cais de Santa Luzia",
    note: "Cais de Santa Luzia • Estacionamento e Rodoviária de Angra",
    image: IMG.guaiamuBlue,
    verifiedAt: "exemplo",
  },
  {
    id: "mangaratiba",
    origin: "Mangaratiba",
    destination: "Vila do Abraão",
    mode: "Barca",
    operator: "Operador ilustrativo · travessia pública",
    duration: "1h40 a 2h00",
    price: 21.5,
    departures: ["08:00", "22:00 (sextas)"],
    pier: "Cais Central de Mangaratiba",
    note: "Cais Central de Mangaratiba • Travessia pública tradicional",
    image: IMG.transportMap,
    verifiedAt: "exemplo",
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: "post-lopes",
    author: "marina.viaja (exemplo)",
    handle: "@marina.viaja · ilustrativo",
    avatar: IMG.travelerMarina,
    place: "Lopes Mendes, Ilha Grande",
    image: IMG.lopesMendesAerial,
    caption: "Lopes Mendes nunca decepciona! Pegamos o taxi-boat até Pouso e fizemos os 20 min da Trilha T10. Água inacreditavelmente transparente e ondas perfeitas. Dica de ouro: traga água e lanche, pois não há quiosques na praia! 🌊🌴",
    likes: 428,
    comments: 34,
    tags: ["Trilha T10", "Maré Baixa"],
  },
  {
    id: "post-renan",
    author: "Capitão Renan Silva (exemplo)",
    handle: "capitao.renan · ilustrativo",
    avatar: IMG.captainRenan,
    place: "Enseada de Palmas",
    image: IMG.enseadaPalmas,
    caption: "Hoje o mar da Baía de Ilha Grande estava um autêntico espelho! Avistamos uma família de golfinhos bem perto da Ilha da Gipóia antes de ancorar na Praia do Dentista. Condições de navegação impecáveis para este fim de semana! 🐬⚓️",
    likes: 612,
    comments: 58,
    tags: ["Mar de Espelho · Vento 4 nós"],
    guideId: "capitao-renan",
    experienceId: "ilhas-paradisiacas",
  },
  {
    id: "post-dica",
    author: "Guaiamu Oficial",
    handle: "Oficial Guaiamu",
    avatar: IMG.mascotCaptain,
    place: "Dica do Mascote",
    image: IMG.mascotCaptain,
    caption: "Leve sempre dinheiro em espécie ou confirme o sinal de maquininha de Pix antes de desembarcar nas praias mais isoladas como Aventureiro, Parnaioca e Saco do Céu. Muitas vilas caiçaras têm sinal de operadora oscilante!",
    likes: 892,
    comments: 0,
    tags: ["Segredo de Navegante"],
  },
  {
    id: "post-sabores",
    author: "sabores.caiçaras (exemplo)",
    handle: "sabores.caiçaras · ilustrativo",
    avatar: IMG.foodCaiçara,
    place: "Flutuante do Céu · Saco do Céu, Ilha Grande",
    image: IMG.fishTelha,
    caption: "Parada obrigatória no Saco do Céu! Peixe fresco do dia assado na telha com pirão autêntico de caldo de garoupa. O restaurante flutuante tem poita para quem chega de lancha e o atendimento é impecável. 🍲🍋",
    likes: 389,
    comments: 41,
    tags: ["Peixe Vermelho na Telha"],
  },
];

export const ITINERARY: ItineraryEntry[] = [
  { id: "it-1", day: 1, time: "08:30", endTime: "09:00", title: "Café da Manhã na Pousada do Canto", description: "Vila do Abraão, Ilha Grande", icon: "coffee", place: "Vila do Abraão" },
  { id: "it-2", day: 2, time: "09:30", endTime: "15:30", title: "Lancha ‘Guaiamu Blue’", description: "Cais de Santa Luzia · Capitão Renan Silva", icon: "boat", place: "Cais de Santa Luzia" },
  { id: "it-3", day: 2, time: "11:00", endTime: "12:30", title: "Snorkel na Lagoa Azul", description: "Aquário natural de águas esmeralda · Duração 1h30", icon: "anchor", place: "Lagoa Azul" },
  { id: "it-4", day: 2, time: "13:30", endTime: "15:00", title: "Almoço no Canto das Canoas", description: "Restaurante flutuante · mesa panorâmica de exemplo", icon: "utensils", place: "Saco do Céu" },
  { id: "it-5", day: 2, time: "15:30", endTime: "17:30", title: "Pôr do Sol na Praia do Dentista", description: "Ilha da Gipóia · Banho de mar e drinks tropicais", icon: "sun", place: "Praia do Dentista" },
  { id: "it-6", day: 2, time: "18:00", title: "Retorno à Marina de Angra", description: "Desembarque e descanso no lounge", icon: "moon" },
];

export const DASHBOARD = {
  metrics: [
    { label: "Visualizações do Perfil", value: "3.420", delta: "+18%", icon: "eye" },
    { label: "Viajantes Interessados", value: "148", delta: "Em alta", icon: "heart" },
    { label: "Experiências Ativas", value: "4", delta: "Exemplo", icon: "compass" },
    { label: "Mensagens no Chat", value: "6 não lidas", delta: "Exemplo", icon: "message" },
  ],
  documents: [
    {
      title: "Documentos ilustrativos — não validados",
      detail: "Identidade, cadastro, embarcação e seguro aparecem apenas como exemplo nesta vitrine local.",
    },
  ],
} as const;

export const SEARCH_SUGGESTIONS = [
  { id: "lagoa-azul", label: "Lagoa Azul", kind: "Praia" },
  { id: "ilhas-botinas", label: "Ilhas Botinas", kind: "Praia" },
  { id: "lopes-mendes", label: "Lopes Mendes", kind: "Praia" },
  { id: "praia-do-dentista", label: "Praia do Dentista", kind: "Praia" },
  { id: "ilhas-paradisiacas", label: "Ilhas Paradisíacas & Lagoa Azul", kind: "Passeio" },
  { id: "capitao-renan", label: "Capitão Renan Silva", kind: "Guia" },
  { id: "como-chegar", label: "Como chegar à Ilha Grande", kind: "Travessia" },
];

/** Comunidade: criadores, artigos, pacotes, avaliações e figurinhas do mapa. */

/** Autor local canônico: identidade deste dispositivo, sem perfil público nem selo de verificação. */
export const LOCAL_AUTHOR = {
  id: "voce",
  name: "Você",
  handle: "@voce",
  avatar: IMG.avatar,
} as const;

export const LOCAL_AUTHOR_ID = LOCAL_AUTHOR.id;
export const LOCAL_POST_COORDINATES: [number, number] = [-44.697, -23.048];
export const LOCAL_VILLAGE_COORDINATES: [number, number] = [-44.731, -22.972];
/** Ponto amplo da baía para publicações sem coordenada exata — não representa um lugar específico. */
export const LOCAL_GENERAL_COORDINATES: [number, number] = [-44.68, -23.025];

const MAP_STICKER_IDS: MapStickerId[] = [
  "guaiamu",
  "gaivota",
  "tartaruga",
  "barco",
  "restaurante",
  "guia",
  "tesouro",
  "recife",
  "lua",
];

/** ID estável mesmo quando crypto.randomUUID não está disponível. */
export function createLocalId(prefix: string): string {
  const uuid =
    typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : undefined;
  return uuid ? `${prefix}-${uuid}` : `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function validCoordinates(value: unknown, fallback: [number, number]): [number, number] {
  if (
    Array.isArray(value) &&
    value.length === 2 &&
    value.every((entry) => typeof entry === "number" && Number.isFinite(entry))
  ) {
    return [value[0] as number, value[1] as number];
  }
  return fallback;
}

function validSticker(value: unknown): MapStickerId {
  return MAP_STICKER_IDS.includes(value as MapStickerId) ? (value as MapStickerId) : "guaiamu";
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === "string") : [];
}

/** Normaliza posts lidos de `guaiamu.myPosts`: a origem do armazenamento define a autoria local,
 * mesmo quando um registro antigo traz `authorId` emprestado de um guia ou estabelecimento. */
export function normalizeLocalPost(value: unknown): CommunityPost | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<CommunityPost>;
  if (typeof raw.id !== "string" || !raw.id || typeof raw.title !== "string") return null;

  return {
    id: raw.id,
    title: raw.title,
    subtitle: typeof raw.subtitle === "string" ? raw.subtitle : "História salva neste navegador",
    excerpt: typeof raw.excerpt === "string" ? raw.excerpt : "",
    body: stringArray(raw.body),
    category: raw.category ?? "dica",
    // A origem do registro é a prova de autoria: não confiar em campos antigos emprestados.
    authorId: LOCAL_AUTHOR.id,
    authorName: LOCAL_AUTHOR.name,
    authorAvatar: LOCAL_AUTHOR.avatar,
    // Valor legado exigido pelo tipo; não representa perfil de guia neste registro.
    authorKind: "guia",
    publishedAt: typeof raw.publishedAt === "string" ? raw.publishedAt : new Date().toISOString().slice(0, 10),
    readMinutes: typeof raw.readMinutes === "number" ? raw.readMinutes : 2,
    cover: typeof raw.cover === "string" && raw.cover ? raw.cover : IMG.hiddenCove,
    coordinates: validCoordinates(raw.coordinates, LOCAL_POST_COORDINATES),
    sticker: validSticker(raw.sticker),
    placeName: typeof raw.placeName === "string" && raw.placeName ? raw.placeName : "Ilha Grande",
    placeId: typeof raw.placeId === "string" ? raw.placeId : undefined,
    tags: stringArray(raw.tags),
    likes: typeof raw.likes === "number" ? raw.likes : 0,
    comments: typeof raw.comments === "number" ? raw.comments : 0,
    // Autor local nunca herda vínculo com guia/estabelecimento do catálogo.
    linkedGuideId: undefined,
    linkedExperienceId: undefined,
    linkedCreatorId: undefined,
  };
}

/** Normaliza pacotes lidos de `guaiamu.myPackages`: a origem do storage define o autor local. */
export function normalizeLocalPackage(value: unknown): ServicePackage | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<ServicePackage>;
  if (typeof raw.id !== "string" || !raw.id || typeof raw.title !== "string") return null;
  const reviews = typeof raw.reviews === "number" && raw.reviews > 0 ? raw.reviews : 0;

  return {
    id: raw.id,
    creatorId: LOCAL_AUTHOR.id,
    title: raw.title,
    summary: typeof raw.summary === "string" ? raw.summary : "",
    price: typeof raw.price === "number" && raw.price > 0 ? raw.price : 100,
    duration: typeof raw.duration === "string" ? raw.duration : "4h",
    groupSize: typeof raw.groupSize === "string" ? raw.groupSize : "até 6 pessoas",
    includes: stringArray(raw.includes),
    highlights: stringArray(raw.highlights),
    image: typeof raw.image === "string" && raw.image ? raw.image : IMG.hiddenCove,
    coordinates: validCoordinates(raw.coordinates, LOCAL_POST_COORDINATES),
    rating: reviews > 0 && typeof raw.rating === "number" ? raw.rating : 0,
    reviews,
    badge: "Só neste navegador",
  };
}

export const CREATORS: Creator[] = [
  {
    id: "guia-renan",
    kind: "guia",
    name: "Capitão Renan Silva",
    handle: "@renan.ilhagrande",
    tagline: "Biólogo marinho, nativo e contador de histórias do mar.",
    bio: "Nasci na Vila do Abraão e faço da leitura do mar um ofício. Aqui você encontra meus roteiros, fotos e os pacotes que comando com a Guaiamu Blue.",
    avatar: IMG.captainRenan,
    cover: IMG.lagoaAzul,
    location: "Vila do Abraão · Ilha Grande",
    coordinates: [-44.716, -22.995],
    rating: 4.98,
    reviews: 312,
    verified: false,
    badges: ["Cadastur: exemplo não validado", "Biólogo marinho (exemplo)", "Nativo de Ilha Grande (exemplo)"],
    guideId: "capitao-renan",
    whatsapp: "5524999990000",
  },
  {
    id: "guia-mariana",
    kind: "guia",
    name: "Mariana · Bióloga Marinha",
    handle: "@mariana.mar",
    tagline: "Ciência e encantamento para quem quer conhecer de verdade.",
    bio: "Interpreto a vida marinha e a Mata Atlântica em saídas pequenas, com tempo para observar, perguntar e cuidar.",
    avatar: IMG.guideMariana,
    cover: IMG.turtleGuide,
    location: "Ilha Grande",
    coordinates: [-44.697, -23.048],
    rating: 4.97,
    reviews: 64,
    verified: false,
    badges: ["Cadastur: exemplo não validado", "Ecoturismo (exemplo)", "Ciência (exemplo)"],
    guideId: "mariana-biologa",
  },
  {
    id: "guia-marcelo",
    kind: "guia",
    name: "Capitão Marcelo",
    handle: "@capitao.marcelo",
    tagline: "Enseadas antes do sol e lancha com sabor de caiçara.",
    bio: "Conheço cada maré da Baía da Ilha Grande por nome. Levo grupos pequenos para ver o paraíso em silêncio.",
    avatar: IMG.captainMarcelo,
    cover: IMG.speedboat,
    location: "Angra dos Reis · Santa Luzia",
    coordinates: [-44.724, -23.008],
    rating: 4.98,
    reviews: 210,
    verified: false,
    badges: ["Cadastur: exemplo não validado", "Nativo (exemplo)", "Guia ilustrativo"],
    guideId: "capitao-marcelo",
  },
  {
    id: "rest-canto-caiçara",
    kind: "restaurante",
    name: "Canto das Canoas",
    handle: "@cantodascanoas",
    tagline: "Peixe fresco, fogão a lenha e mesa perto da água.",
    bio: "Restaurante de família no Saco do Céu. Cozinhamos o que o mar deu e mantemos a roda de conversa até o pôr do sol.",
    avatar: IMG.foodCaiçara,
    cover: IMG.sacoDoCeu,
    location: "Saco do Céu · Ilha Grande",
    coordinates: [-44.665, -23.072],
    rating: 4.9,
    reviews: 184,
    verified: false,
    badges: ["Comida Caiçara (exemplo)", "Peixe do Dia (exemplo)"],
    category: "gastronomia",
  },
  {
    id: "pousada-vento-bom",
    kind: "pousada",
    name: "Pousada Vento Bom",
    handle: "@ventobom",
    tagline: "Cama limpa, rede na varanda e canto para ouvir o mar.",
    bio: "Pousada familiar a dez minutos da praia, com café da manhã caiçara e dicas de quem vive aqui o ano inteiro.",
    avatar: IMG.hiddenCove,
    cover: IMG.enseadaPalmas,
    location: "Vila do Abraão · Ilha Grande",
    coordinates: [-44.731, -22.972],
    rating: 4.8,
    reviews: 96,
    verified: false,
    badges: ["Pequena e Familiar (exemplo)", "Café da Manhã (exemplo)"],
    category: "pousadas",
  },
  {
    id: "mercado-ilha",
    kind: "comercio",
    name: "Armazém da Ilha",
    handle: "@armazemdailha",
    // Adicione aqui um place_id real do Google Places para habilitar fotos/notas na camada opcional.
    tagline: "De protetor solar a café forte antes do barco.",
    bio: "Mercadinho da vila com itens essenciais, snorkel para alugar e as melhores indicações do dia.",
    avatar: IMG.caipirinha,
    cover: IMG.praiaGrande,
    location: "Vila do Abraão",
    coordinates: [-44.731, -22.972],
    rating: 4.7,
    reviews: 52,
    verified: false,
    badges: ["Comércio Local", "Aluguel de Snorkel"],
  },
];

export const POSTS: CommunityPost[] = [
  {
    id: "lagoa-azul-antes-das-onze",
    title: "Lagoa Azul antes das 11h: o pequeno ritual que muda o passeio",
    subtitle: "Um caderno de bordo sobre maré, luz e paciência.",
    excerpt: "Chegar cedo não é só fugir da multidão: é encontrar a água ainda quieta, os peixes curiosos e a ilha acordando.",
    body: [
      "A Lagoa Azul muda de humor ao longo do dia. De manhã, antes das 11h, a água está mais calma e a luz atravessa a areia clara como vidro. É quando a tartaruga costuma aparecer sem pressa perto da borda da pedra.",
      "O Capitão Renan costuma dizer que a maré é uma conversa: primeiro você escuta, depois você entra. Combine com o guia o horário da saída e leve máscara própria — a sua sempre encaixa melhor.",
      "Depois do mergulho, vale seguir até o Dentista para almoçar. O Canto das Canoas abre cedo e serve o peixe do dia enquanto a lancha balança devagar. È esse tipo de sequência que faz o passeio virar memória.",
      "Se você vem de fora, pergunte ao guia sobre o vento. Ele muda o ponto de ancoragem e decide se a volta será pelo lado de dentro ou de fora da ilha. Aqui, informação local vale mais que qualquer filtro de foto.",
    ],
    category: "roteiro",
    authorId: "guia-renan",
    authorName: "Capitão Renan Silva",
    authorAvatar: IMG.captainRenan,
    authorKind: "guia",
    publishedAt: "2026-11-18",
    readMinutes: 6,
    cover: IMG.lagoaAzul,
    coordinates: [-44.697, -23.048],
    sticker: "tartaruga",
    placeName: "Lagoa Azul",
    tags: ["roteiro", "snorkel", "maré"],
    likes: 218,
    comments: 34,
    linkedGuideId: "capitao-renan",
    linkedExperienceId: "ilhas-paradisiacas",
    linkedCreatorId: "guia-renan",
  },
  {
    id: "mesa-do-canto-das-canoas",
    title: "A mesa do Canto das Canoas e o peixe que chega do barco",
    subtitle: "Como uma cozinha de família virou parada obrigatória no roteiro.",
    excerpt: "Não é restaurante bonito por acaso: é cozinha caiçara com o peixe ainda nadando quando o pedido é feito.",
    body: [
      "No Saco do Céu, o almoço tem hora de maré. O barco do seu vizinho chega, o peixe é limpo na sombra e a panela começa a ferver antes mesmo da areia secar.",
      "A Dona Marlene, que comanda o Canto das Canoas, guarda uma regra simples: se o peixe não veio bom, o cardápio muda. É por isso que o arroz com mariscos aparece em alguns dias e some nos outros.",
      "Peça a caipirinha de maracujá, sente na ponta do deque e olhe para o canal. Dali dá para ver quem está voltando da trilha e quem ainda vai ancorar no Dentista.",
      "Se quiser conhecer o restaurante antes de reservar, o perfil dele no Guaiamu tem fotos, horário e chat direto com a cozinha.",
    ],
    category: "gastronomia",
    authorId: "rest-canto-caiçara",
    authorName: "Canto das Canoas",
    authorAvatar: IMG.foodCaiçara,
    authorKind: "restaurante",
    publishedAt: "2026-11-14",
    readMinutes: 4,
    cover: IMG.sacoDoCeu,
    coordinates: [-44.665, -23.072],
    sticker: "restaurante",
    placeName: "Saco do Céu",
    tags: ["gastronomia", "caiçara", "saco do céu"],
    likes: 164,
    comments: 21,
    linkedCreatorId: "rest-canto-caiçara",
  },
  {
    id: "tartarugas-da-enseada",
    title: "As tartarugas da Enseada das Palmas (e como não atrapalhar)",
    subtitle: "Um encontro que pede silêncio, distância e água limpa.",
    excerpt: "Mariana explica por que o melhor encontro com uma tartaruga é aquele em que ela nem percebe você.",
    body: [
      "Na Enseada das Palmas, a vegetação chega até a areia e a água fica verde-esmeralda. É comum ver tartarugas se alimentando perto da borda, especialmente quando o mar está calmo.",
      "A regra de ouro é simples: não toque, não persiga e não use protetor solar antes de entrar. O ideal é observar de dois ou três metros, com a máscara encostada na superfície.",
      "Mariana costuma levar uma prancheta com ilustrações para explicar às crianças como identificar cada espécie. A conversa termina com todo mundo querendo ser biólogo por um dia.",
      "O passeio dela termina no mapa da comunidade: cada parada tem uma figurinha, uma história e uma avaliação de quem já foi.",
    ],
    category: "nautica",
    authorId: "guia-mariana",
    authorName: "Mariana · Bióloga Marinha",
    authorAvatar: IMG.guideMariana,
    authorKind: "guia",
    publishedAt: "2026-11-10",
    readMinutes: 5,
    cover: IMG.turtleGuide,
    coordinates: [-44.651, -23.026],
    sticker: "recife",
    placeName: "Enseada das Palmas",
    tags: ["tartaruga", "ecoturismo", "crianças"],
    likes: 302,
    comments: 47,
    linkedGuideId: "mariana-biologa",
    linkedCreatorId: "guia-mariana",
  },
  {
    id: "ilha-grande-em-tres-dias",
    title: "Ilha Grande em três dias sem pressa (e sem lista infinita)",
    subtitle: "Um roteiro escrito por quem já perdeu e achou a ilha muitas vezes.",
    excerpt: "Três dias bastam para entender o ritmo da ilha — se você aceitar trocar alguns lugares por mais tempo em cada um.",
    body: [
      "No primeiro dia, caminhe pela Vila, tome o café forte no Armazém da Ilha e guarde a tarde para a praia mais próxima. Não tente conhecer tudo no primeiro dia; a ilha não gosta de pressa.",
      "No segundo, escolha um passeio de barco com guia local. Lagoa Azul, Dentista e Botinas cabem bem num dia inteiro, principalmente se a saída for cedo e o grupo for pequeno.",
      "No terceiro, suba para o Pico do Papagaio com lanterna e água. A recompensa é ver a Baía da Ilha Grande inteira antes do calor chegar.",
      "Ao final, abra o mapa do Guaiamu e salve os pontos que você ainda quer voltar. O mapa é o seu diário de bordo — não apenas um roteiro pronto.",
    ],
    category: "historia",
    authorId: "guia-marcelo",
    authorName: "Capitão Marcelo",
    authorAvatar: IMG.captainMarcelo,
    authorKind: "guia",
    publishedAt: "2026-11-05",
    readMinutes: 7,
    cover: IMG.lopesMendesAerial,
    coordinates: [-44.279, -23.106],
    sticker: "tesouro",
    placeName: "Lopes Mendes",
    tags: ["ilha grande", "3 dias", "roteiro"],
    likes: 511,
    comments: 83,
    linkedGuideId: "capitao-marcelo",
    linkedCreatorId: "guia-marcelo",
  },
  {
    id: "pousada-vento-bom-dica",
    title: "O que quase ninguém conta sobre hospedagem na Vila do Abraão",
    subtitle: "Rede, gelo, caminhada e uma pergunta que vale mais que estrelas.",
    excerpt: "Antes de reservar, pergunte ao anfitrião como é a caminhada da praia até a pousada com a mala na mão.",
    body: [
      "A Vila tem ruas de terra, subidas curtas e muita sombra. Uma pousada a dez minutos andando pode parecer perto no mapa e bem diferente com uma mala de 20 quilos.",
      "O Vento Bom mantém rede na varanda e geladeira compartilhada. Pequenos detalhes que fazem diferença depois de um dia de mar.",
      "A recomendação da casa é chegar com protetor solar e repelente na mochila de mão, não no fundo da mala. O sol do meio da tarde chega antes do check-in.",
      "No perfil da pousada aqui no Guaiamu você conversa direto com o anfitrião e vê avaliações de outros viajantes antes de escolher.",
    ],
    category: "dica",
    authorId: "pousada-vento-bom",
    authorName: "Pousada Vento Bom",
    authorAvatar: IMG.hiddenCove,
    authorKind: "pousada",
    publishedAt: "2026-10-29",
    readMinutes: 3,
    cover: IMG.enseadaPalmas,
    coordinates: [-44.731, -22.972],
    sticker: "gaivota",
    placeName: "Vila do Abraão",
    tags: ["hospedagem", "vila", "dica"],
    likes: 97,
    comments: 12,
    linkedCreatorId: "pousada-vento-bom",
  },
];

export const PACKAGES: ServicePackage[] = [
  {
    id: "pkg-lagoa-azul-sunrise",
    creatorId: "guia-renan",
    title: "Lagoa Azul ao amanhecer",
    summary: "Saída às 08h, grupo de até 6 pessoas, mergulho guiado e almoço no Saco do Céu.",
    price: 260,
    duration: "5h",
    groupSize: "até 6 pessoas",
    includes: ["Snorkel e colete", "Água e frutas", "Parada no Dentista", "Almoço caiçara"],
    highlights: ["Antes das multidões", "Guia biólogo", "Fotos do passeio"],
    image: IMG.lagoaAzulFish,
    coordinates: [-44.697, -23.048],
    rating: 4.98,
    reviews: 128,
    badge: "Mais reservado",
  },
  {
    id: "pkg-enseadas-secretas",
    creatorId: "guia-marcelo",
    title: "Enseadas secretas de lancha",
    summary: "Roteiro fora do circuito com ancoragem em duas enseadas e pôr do sol no canal.",
    price: 340,
    duration: "6h",
    groupSize: "até 8 pessoas",
    includes: ["Lancha com comandante", "Cooler com gelo", "Flutuadores", "Combustível"],
    highlights: ["Pontos sem multidão", "Roteiro conforme a maré", "Fim de tarde no mar"],
    image: IMG.hiddenCove,
    coordinates: [-44.651, -23.026],
    rating: 4.96,
    reviews: 84,
    badge: "Só com guia local",
  },
  {
    id: "pkg-marinha-criancas",
    creatorId: "guia-mariana",
    title: "Marinhos em família",
    summary: "Observação de tartarugas e interpretação ambiental pensada para crianças.",
    price: 190,
    duration: "3h",
    groupSize: "até 5 pessoas",
    includes: ["Bióloga acompanhante", "Máscara infantil", "Prancheta ilustrada", "Certificado da criança"],
    highlights: ["Aprendizado de verdade", "Ritmo leve", "Coleta de lixo junto"],
    image: IMG.turtleGuide,
    coordinates: [-44.651, -23.026],
    rating: 5.0,
    reviews: 46,
  },
  {
    id: "pkg-mesa-caiçara",
    creatorId: "rest-canto-caiçara",
    title: "Almoço caiçara no Saco do Céu",
    summary: "Peixe do dia, arroz com mariscos e caipirinha na mesa do deque.",
    price: 95,
    duration: "1h30",
    groupSize: "por pessoa",
    includes: ["Prato do dia", "Caipirinha", "Sobremesa da casa"],
    highlights: ["Cozinha de família", "Vista para o canal", "Reserva antecipada"],
    image: IMG.foodCaiçara,
    coordinates: [-44.665, -23.072],
    rating: 4.9,
    reviews: 184,
  },
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    targetId: "guia-renan",
    targetType: "guia",
    author: "Camila Fernandes (exemplo)",
    avatar: IMG.travelerAvatar,
    rating: 5,
    criteria: { pontualidade: 5, seguranca: 5, comunicacao: 5, experiencia: 5 },
    text: "Chegou antes da hora combinada e ainda ajustou o roteiro por causa do vento. Vimos tartaruga na Lagoa Azul e o almoço no Canto das Canoas foi o melhor da viagem.",
    date: "2026-11-20",
    helpful: 24,
    verifiedPurchase: false,
    response: {
      text: "Obrigado, Camila! O mar combinou com a gente naquele dia. Volte quando a manga estiver madura!",
      date: "2026-11-21",
    },
  },
  {
    id: "rev-2",
    targetId: "guia-renan",
    targetType: "guia",
    author: "Thomas Weber (exemplo)",
    avatar: IMG.avatar,
    rating: 5,
    criteria: { pontualidade: 5, seguranca: 5, comunicacao: 4, experiencia: 5 },
    text: "Renan explicou tudo em inglês com uma paciência enorme. Small group, no rush, and the water was crystal clear. Highly recommended.",
    date: "2026-11-12",
    helpful: 18,
    verifiedPurchase: false,
  },
  {
    id: "rev-3",
    targetId: "rest-canto-caiçara",
    targetType: "estabelecimento",
    author: "Juliana Prado (exemplo)",
    avatar: IMG.avatar,
    rating: 5,
    criteria: { atendimento: 5, localizacao: 5, experiencia: 5 },
    text: "Peixe fresco, mesa na beira do deque e a Dona Marlene ainda nos contou a história da ilha. Voltaremos com certeza.",
    date: "2026-11-16",
    helpful: 31,
    verifiedPurchase: false,
  },
  {
    id: "rev-4",
    targetId: "guia-mariana",
    targetType: "guia",
    author: "Rafael Costa (exemplo)",
    avatar: IMG.travelerAvatar,
    rating: 5,
    criteria: { seguranca: 5, comunicacao: 5, experiencia: 5 },
    text: "Minha filha de 7 anos não queria mais sair da água. Mariana transformou uma simples observação de tartaruga numa aula que ela ainda conta para a avó.",
    date: "2026-11-09",
    helpful: 27,
    verifiedPurchase: false,
  },
  {
    id: "rev-5",
    targetId: "pousada-vento-bom",
    targetType: "estabelecimento",
    author: "Ana Beatriz (exemplo)",
    avatar: IMG.travelerMarina,
    rating: 4,
    criteria: { atendimento: 5, localizacao: 4, experiencia: 4 },
    text: "Pousada simples e muito limpa. A caminhada com mala é curta, mas existe uma subida — vale perguntar antes. O café da manhã salva o dia.",
    date: "2026-10-30",
    helpful: 12,
    verifiedPurchase: false,
    response: {
      text: "Obrigada pelo aviso, Ana! Passamos a oferecer ajuda com a mala no check-in.",
      date: "2026-11-01",
    },
  },
  {
    id: "rev-6",
    targetId: "pkg-lagoa-azul-sunrise",
    targetType: "pacote",
    author: "Lucas Mineiro (exemplo)",
    avatar: IMG.avatar,
    rating: 5,
    criteria: { pontualidade: 5, seguranca: 5, experiencia: 5 },
    text: "O grupo pequeno faz toda a diferença. Ancoramos antes de todo mundo e a água parecia uma piscina.",
    date: "2026-11-22",
    helpful: 9,
    verifiedPurchase: false,
  },
];

export const MAP_STICKERS: MapSticker[] = [
  { id: "sticker-lagoa", sticker: "tartaruga", label: "Lagoa Azul", description: "Piscina natural e tartarugas curiosas antes das 11h.", coordinates: [-44.697, -23.048], targetId: "lagoa-azul-antes-das-onze", targetType: "post" },
  { id: "sticker-renan", sticker: "guia", label: "Capitão Renan", description: "Guia ilustrativo, biólogo de exemplo e comandante da lancha ilustrativa.", coordinates: [-44.716, -22.995], targetId: "guia-renan", targetType: "guia" },
  { id: "sticker-canoas", sticker: "restaurante", label: "Canto das Canoas", description: "Peixe do dia e almoço caiçara no Saco do Céu.", coordinates: [-44.665, -23.072], targetId: "rest-canto-caiçara", targetType: "estabelecimento" },
  { id: "sticker-dentista", sticker: "recife", label: "Praia do Dentista", description: "Água calma, coral e o melhor pôr do sol da baía.", coordinates: [-44.651, -23.026], targetId: "praia-do-dentista", targetType: "experiencia" },
  { id: "sticker-botinas", sticker: "gaivota", label: "Ilhas Botinas", description: "Dois ilhéus gêmeos que viraram cartão-postal.", coordinates: [-44.724, -23.008], targetId: "ilhas-botinas", targetType: "experiencia" },
  { id: "sticker-lopes", sticker: "tesouro", label: "Lopes Mendes", description: "A praia clássica da Ilha Grande, melhor no começo da manhã.", coordinates: [-44.279, -23.106], targetId: "lopes-mendes", targetType: "experiencia" },
  { id: "sticker-mariana", sticker: "guaiamu", label: "Mariana Bióloga", description: "Saídas de interpretação ambiental com crianças.", coordinates: [-44.697, -23.048], targetId: "guia-mariana", targetType: "guia" },
  { id: "sticker-vento", sticker: "lua", label: "Pousada Vento Bom", description: "Rede na varanda e café caiçara na Vila do Abraão.", coordinates: [-44.731, -22.972], targetId: "pousada-vento-bom", targetType: "estabelecimento" },
  { id: "sticker-armazem", sticker: "barco", label: "Armazém da Ilha", description: "Protetor, snorkel e café antes do barco.", coordinates: [-44.731, -22.972], targetId: "mercado-ilha", targetType: "estabelecimento" },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "ach-lagoa", title: "Guia da Lagoa Azul", description: "Exemplo: comandou 50 saídas com avaliação acima de 4,9.", icon: "turtle", earnedBy: ["guia-renan"] },
  { id: "ach-caiçara", title: "Caiçara do Ano", description: "Exemplo: recebeu 100 elogios da comunidade pela cozinha local.", icon: "utensils", earnedBy: ["rest-canto-caiçara"] },
  { id: "ach-365", title: "Aventureiro 365 Ilhas", description: "Exemplo: completou um ano navegando com a comunidade Guaiamu.", icon: "anchor", earnedBy: ["guia-marcelo"] },
  { id: "ach-ciencia", title: "Ciência com Afeto", description: "Exemplo: levou 500 crianças a conhecer a vida marinha.", icon: "sparkles", earnedBy: ["guia-mariana"] },
];

function normalizeLookupId(value: string): string {
  let decoded = value;
  for (let i = 0; i < 3; i++) {
    try {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    } catch {
      break;
    }
  }
  return decoded.normalize("NFC");
}

function findById<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  const needle = normalizeLookupId(id);
  return items.find((item) => normalizeLookupId(item.id) === needle);
}

export function getExperience(id: string): Experience | undefined {
  return findById(EXPERIENCES, id);
}

export function getGuide(id: string): Guide | undefined {
  return findById(GUIDES, id);
}

export function getCreator(id: string): Creator | undefined {
  return findById(CREATORS, id);
}

export function getPost(id: string): CommunityPost | undefined {
  return findById(POSTS, id);
}

export function getPackage(id: string): ServicePackage | undefined {
  return findById(PACKAGES, id);
}

export function getReviewsFor(targetId: string): Review[] {
  return REVIEWS.filter((item) => item.targetId === targetId);
}

export function getAchievementsFor(creatorId: string): Achievement[] {
  return ACHIEVEMENTS.filter((item) => item.earnedBy.includes(creatorId));
}

export function filterExperiences(filters: NauticalFilters, category?: Category | null): Experience[] {
  return EXPERIENCES.filter((experience) => {
    if (category && experience.category !== category) return false;
    if (experience.price > filters.maxPrice) return false;
    if (experience.vessel.feet < filters.feetRange[0] || experience.vessel.feet > filters.feetRange[1]) return false;
    if (filters.engine !== "qualquer" && !experience.vessel.engine.toLowerCase().includes(filters.engine === "bi-motor" ? "bi-motor" : "mono")) return false;
    if (filters.departure !== "qualquer") {
      const map: Record<string, string> = {
        "Santa Luzia": "Santa Luzia",
        "Conceição de Jacareí": "Conceição de Jacareí",
        Mangaratiba: "Mangaratiba",
      };
      if (!experience.departure.includes(map[filters.departure])) return false;
    }
    if (filters.amenities.length > 0 && !filters.amenities.every((item) => experience.vessel.amenities.includes(item))) return false;
    return true;
  });
}
