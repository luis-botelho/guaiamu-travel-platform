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
