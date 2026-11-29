export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "tourist" | "guide" | "operator";
export type PlaceCategory = "lanchas" | "praias" | "gastronomia" | "pousadas" | "trilhas" | "mergulho";
export type VerificationStatus = "pending" | "verified" | "rejected" | "expired";

// Tipos espelhados do bloco "Camada de comunidade" de lib/types.ts;
// mantidos aqui para o cliente tipado não precisar importar a camada de UI.
export type CreatorKind = "guia" | "restaurante" | "pousada" | "comercio" | "operador";
export type PostCategory = "roteiro" | "dica" | "historia" | "gastronomia" | "nautica" | "curiosidade";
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
export type ReviewTargetType = "guia" | "estabelecimento" | "pacote" | "experiencia";
export type MapStickerTargetType = ReviewTargetType | "post";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          avatar_url: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          avatar_url?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string;
          avatar_url?: string | null;
          role?: UserRole;
          updated_at?: string;
        };
      };
      guides: {
        Row: {
          id: string;
          user_id: string;
          cadastur_number: string | null;
          marinha_tie: string | null;
          bio: string | null;
          rating: number;
          verification: VerificationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          cadastur_number?: string | null;
          marinha_tie?: string | null;
          bio?: string | null;
          rating?: number;
          verification?: VerificationStatus;
        };
        Update: {
          cadastur_number?: string | null;
          marinha_tie?: string | null;
          bio?: string | null;
          rating?: number;
          verification?: VerificationStatus;
        };
      };
      vessels: {
        Row: {
          id: string;
          operator_id: string;
          name: string;
          feet_size: number;
          engine_type: string;
          capacity: number;
          safety_equipment: Json;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          operator_id: string;
          name: string;
          feet_size: number;
          engine_type: string;
          capacity: number;
          safety_equipment?: Json;
          active?: boolean;
        };
        Update: {
          name?: string;
          feet_size?: number;
          engine_type?: string;
          capacity?: number;
          safety_equipment?: Json;
          active?: boolean;
        };
      };
      places: {
        Row: {
          id: string;
          name: string;
          category: PlaceCategory;
          is_claimed: boolean;
          owner_id: string | null;
          geom: unknown;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          category?: PlaceCategory;
          is_claimed?: boolean;
          owner_id?: string | null;
          geom: unknown;
        };
        Update: {
          name?: string;
          category?: PlaceCategory;
          is_claimed?: boolean;
          owner_id?: string | null;
          geom?: unknown;
        };
      };
      experiences: {
        Row: {
          id: string;
          guide_id: string | null;
          vessel_id: string | null;
          title: string;
          description: string | null;
          price_brl: number;
          duration_hours: number;
          departure_location: string | null;
          geom: unknown;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          guide_id?: string | null;
          vessel_id?: string | null;
          title: string;
          description?: string | null;
          price_brl: number;
          duration_hours: number;
          departure_location?: string | null;
          geom?: unknown;
          is_active?: boolean;
        };
        Update: {
          title?: string;
          description?: string | null;
          price_brl?: number;
          duration_hours?: number;
          departure_location?: string | null;
          geom?: unknown;
          is_active?: boolean;
        };
      };
      itineraries: {
        Row: {
          id: string;
          user_id: string;
          trip_date: string;
          timeline_json: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          trip_date?: string;
          timeline_json?: Json;
        };
        Update: {
          trip_date?: string;
          timeline_json?: Json;
        };
      };
      creators: {
        Row: {
          id: string;
          kind: CreatorKind;
          name: string;
          handle: string | null;
          tagline: string | null;
          bio: string | null;
          avatar_url: string | null;
          cover_url: string | null;
          location: string | null;
          lat: number | null;
          lng: number | null;
          rating: number;
          reviews_count: number;
          verified: boolean;
          badges: string[];
          guide_id: string | null;
          place_id: string | null;
          category: PlaceCategory | null;
          whatsapp: string | null;
          owner_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          kind: CreatorKind;
          name: string;
          handle?: string | null;
          tagline?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          cover_url?: string | null;
          location?: string | null;
          lat?: number | null;
          lng?: number | null;
          rating?: number;
          reviews_count?: number;
          verified?: boolean;
          badges?: string[];
          guide_id?: string | null;
          place_id?: string | null;
          category?: PlaceCategory | null;
          whatsapp?: string | null;
          owner_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["creators"]["Row"]>;
      };
      community_posts: {
        Row: {
          id: string;
          title: string;
          subtitle: string | null;
          excerpt: string | null;
          body: string[];
          category: PostCategory;
          author_id: string;
          author_name: string | null;
          author_avatar: string | null;
          author_kind: CreatorKind | null;
          published_at: string;
          read_minutes: number;
          cover: string | null;
          lat: number | null;
          lng: number | null;
          sticker: MapStickerId | null;
          place_name: string | null;
          tags: string[];
          likes: number;
          comments: number;
          linked_guide_id: string | null;
          linked_experience_id: string | null;
          linked_creator_id: string | null;
          linked_package_id: string | null;
          place_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          title: string;
          subtitle?: string | null;
          excerpt?: string | null;
          body?: string[];
          category?: PostCategory;
          author_id: string;
          author_name?: string | null;
          author_avatar?: string | null;
          author_kind?: CreatorKind | null;
          published_at?: string;
          read_minutes?: number;
          cover?: string | null;
          lat?: number | null;
          lng?: number | null;
          sticker?: MapStickerId | null;
          place_name?: string | null;
          tags?: string[];
          likes?: number;
          comments?: number;
          linked_guide_id?: string | null;
          linked_experience_id?: string | null;
          linked_creator_id?: string | null;
          linked_package_id?: string | null;
          place_id?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["community_posts"]["Row"]>;
      };
      service_packages: {
        Row: {
          id: string;
          creator_id: string;
          title: string;
          summary: string | null;
          price: number;
          duration: string | null;
          group_size: string | null;
          includes: string[];
          highlights: string[];
          image: string | null;
          lat: number | null;
          lng: number | null;
          rating: number;
          reviews: number;
          badge: string | null;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          creator_id: string;
          title: string;
          summary?: string | null;
          price: number;
          duration?: string | null;
          group_size?: string | null;
          includes?: string[];
          highlights?: string[];
          image?: string | null;
          lat?: number | null;
          lng?: number | null;
          rating?: number;
          reviews?: number;
          badge?: string | null;
          active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["service_packages"]["Row"]>;
      };
      reviews: {
        Row: {
          id: string;
          target_id: string;
          target_type: ReviewTargetType;
          author_id: string | null;
          author: string;
          avatar: string | null;
          rating: number;
          criteria: Json;
          text: string;
          date: string;
          helpful: number;
          verified_purchase: boolean;
          response: Json | null;
          created_at: string;
        };
        Insert: {
          id: string;
          target_id: string;
          target_type: ReviewTargetType;
          author_id?: string | null;
          author: string;
          avatar?: string | null;
          rating: number;
          criteria?: Json;
          text: string;
          date?: string;
          helpful?: number;
          verified_purchase?: boolean;
          response?: Json | null;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Row"]>;
      };
      map_stickers: {
        Row: {
          id: string;
          sticker: MapStickerId;
          label: string;
          description: string | null;
          lat: number;
          lng: number;
          target_id: string | null;
          target_type: MapStickerTargetType | null;
          place_id: string | null;
          active: boolean;
        };
        Insert: {
          id: string;
          sticker: MapStickerId;
          label: string;
          description?: string | null;
          lat: number;
          lng: number;
          target_id?: string | null;
          target_type?: MapStickerTargetType | null;
          place_id?: string | null;
          active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["map_stickers"]["Row"]>;
      };
      achievements: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          icon: string | null;
          earned_by: string[];
        };
        Insert: {
          id: string;
          title: string;
          description?: string | null;
          icon?: string | null;
          earned_by?: string[];
        };
        Update: Partial<Database["public"]["Tables"]["achievements"]["Row"]>;
      };
      post_likes: {
        Row: { post_id: string; user_id: string; created_at: string };
        Insert: { post_id: string; user_id: string; created_at?: string };
        Update: { created_at?: string };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      place_category: PlaceCategory;
      verification_status: VerificationStatus;
    };
  };
}
