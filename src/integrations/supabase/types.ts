export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          fuel_price_per_litre: number | null
          full_name: string | null
          home_county: string | null
          id: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          fuel_price_per_litre?: number | null
          full_name?: string | null
          home_county?: string | null
          id: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          fuel_price_per_litre?: number | null
          full_name?: string | null
          home_county?: string | null
          id?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      route_stops: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          image: string | null
          latitude: number | null
          longitude: number | null
          name: string
          recommended_duration: string | null
          route_id: string
          stop_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image?: string | null
          latitude?: number | null
          longitude?: number | null
          name: string
          recommended_duration?: string | null
          route_id: string
          stop_type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image?: string | null
          latitude?: number | null
          longitude?: number | null
          name?: string
          recommended_duration?: string | null
          route_id?: string
          stop_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "route_stops_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
        ]
      }
      routes: {
        Row: {
          best_time_to_visit: string | null
          category: string[]
          created_at: string
          description: string | null
          destination: string
          difficulty: string | null
          distance_km: number | null
          estimated_drive_minutes: number | null
          hero_image: string | null
          id: string
          is_featured: boolean
          name: string
          recommended_duration: string | null
          region: string | null
          slug: string
          starting_location: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          best_time_to_visit?: string | null
          category?: string[]
          created_at?: string
          description?: string | null
          destination: string
          difficulty?: string | null
          distance_km?: number | null
          estimated_drive_minutes?: number | null
          hero_image?: string | null
          id?: string
          is_featured?: boolean
          name: string
          recommended_duration?: string | null
          region?: string | null
          slug: string
          starting_location: string
          updated_at?: string
        }
        Update: {
          best_time_to_visit?: string | null
          category?: string[]
          created_at?: string
          description?: string | null
          destination?: string
          difficulty?: string | null
          distance_km?: number | null
          estimated_drive_minutes?: number | null
          hero_image?: string | null
          id?: string
          is_featured?: boolean
          name?: string
          recommended_duration?: string | null
          region?: string | null
          slug?: string
          starting_location?: string
          updated_at?: string
        }
        Relationships: []
      }
      saved_routes: {
        Row: {
          created_at: string
          id: string
          route_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          route_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          route_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_routes_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_fuel_records: {
        Row: {
          created_at: string
          id: string
          latitude: number | null
          litres: number
          longitude: number | null
          price_per_litre: number | null
          recorded_at: string
          total_cost: number | null
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          latitude?: number | null
          litres: number
          longitude?: number | null
          price_per_litre?: number | null
          recorded_at?: string
          total_cost?: number | null
          trip_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          latitude?: number | null
          litres?: number
          longitude?: number | null
          price_per_litre?: number | null
          recorded_at?: string
          total_cost?: number | null
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_fuel_records_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_notes: {
        Row: {
          body: string
          created_at: string
          id: string
          latitude: number | null
          longitude: number | null
          recorded_at: string
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          recorded_at?: string
          trip_id: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          recorded_at?: string
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_notes_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_photos: {
        Row: {
          caption: string | null
          captured_at: string | null
          created_at: string
          id: string
          image_url: string
          latitude: number | null
          longitude: number | null
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          captured_at?: string | null
          created_at?: string
          id?: string
          image_url: string
          latitude?: number | null
          longitude?: number | null
          trip_id: string
          user_id: string
        }
        Update: {
          caption?: string | null
          captured_at?: string | null
          created_at?: string
          id?: string
          image_url?: string
          latitude?: number | null
          longitude?: number | null
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_photos_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_stops: {
        Row: {
          created_at: string
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          note: string | null
          recorded_at: string
          stop_type: string | null
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          note?: string | null
          recorded_at?: string
          stop_type?: string | null
          trip_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          note?: string | null
          recorded_at?: string
          stop_type?: string | null
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_stops_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_track_points: {
        Row: {
          accuracy: number | null
          created_at: string
          id: string
          latitude: number
          longitude: number
          recorded_at: string
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          created_at?: string
          id?: string
          latitude: number
          longitude: number
          recorded_at?: string
          trip_id: string
          user_id: string
        }
        Update: {
          accuracy?: number | null
          created_at?: string
          id?: string
          latitude?: number
          longitude?: number
          recorded_at?: string
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_track_points_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          actual_distance_km: number | null
          actual_duration_minutes: number | null
          actual_fuel_cost: number | null
          actual_fuel_litres: number | null
          completed_at: string | null
          created_at: string
          destination_latitude: number | null
          destination_longitude: number | null
          destination_name: string | null
          estimated_accommodation_cost: number | null
          estimated_activity_cost: number | null
          estimated_food_cost: number | null
          estimated_fuel_cost: number | null
          estimated_fuel_litres: number | null
          estimated_other_cost: number | null
          estimated_total_cost: number | null
          id: string
          notes: string | null
          planned_distance_km: number | null
          route_distance_km: number | null
          route_duration_minutes: number | null
          route_id: string | null
          route_index: number | null
          route_provider: string | null
          start_latitude: number | null
          start_location_name: string | null
          start_longitude: number | null
          started_at: string | null
          status: string
          title: string | null
          travellers: number
          trip_type: string
          updated_at: string
          user_id: string
          vehicle_id: string | null
          waypoints: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          actual_distance_km?: number | null
          actual_duration_minutes?: number | null
          actual_fuel_cost?: number | null
          actual_fuel_litres?: number | null
          completed_at?: string | null
          created_at?: string
          destination_latitude?: number | null
          destination_longitude?: number | null
          destination_name?: string | null
          estimated_accommodation_cost?: number | null
          estimated_activity_cost?: number | null
          estimated_food_cost?: number | null
          estimated_fuel_cost?: number | null
          estimated_fuel_litres?: number | null
          estimated_other_cost?: number | null
          estimated_total_cost?: number | null
          id?: string
          notes?: string | null
          planned_distance_km?: number | null
          route_distance_km?: number | null
          route_duration_minutes?: number | null
          route_id?: string | null
          route_index?: number | null
          route_provider?: string | null
          start_latitude?: number | null
          start_location_name?: string | null
          start_longitude?: number | null
          started_at?: string | null
          status?: string
          title?: string | null
          travellers?: number
          trip_type?: string
          updated_at?: string
          user_id: string
          vehicle_id?: string | null
          waypoints?: NonNullable<Json>
        }
        Update: {
          actual_distance_km?: number | null
          actual_duration_minutes?: number | null
          actual_fuel_cost?: number | null
          actual_fuel_litres?: number | null
          completed_at?: string | null
          created_at?: string
          destination_latitude?: number | null
          destination_longitude?: number | null
          destination_name?: string | null
          estimated_accommodation_cost?: number | null
          estimated_activity_cost?: number | null
          estimated_food_cost?: number | null
          estimated_fuel_cost?: number | null
          estimated_fuel_litres?: number | null
          estimated_other_cost?: number | null
          estimated_total_cost?: number | null
          id?: string
          notes?: string | null
          planned_distance_km?: number | null
          route_distance_km?: number | null
          route_duration_minutes?: number | null
          route_id?: string | null
          route_index?: number | null
          route_provider?: string | null
          start_latitude?: number | null
          start_location_name?: string | null
          start_longitude?: number | null
          started_at?: string | null
          status?: string
          title?: string | null
          travellers?: number
          trip_type?: string
          updated_at?: string
          user_id?: string
          vehicle_id?: string | null
          waypoints?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "trips_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "routes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trips_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          created_at: string
          fuel_consumption_km_per_litre: number | null
          fuel_tank_capacity: number | null
          fuel_type: string | null
          id: string
          is_primary: boolean
          make: string | null
          model: string | null
          name: string | null
          updated_at: string
          user_id: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fuel_consumption_km_per_litre?: number | null
          fuel_tank_capacity?: number | null
          fuel_type?: string | null
          id?: string
          is_primary?: boolean
          make?: string | null
          model?: string | null
          name?: string | null
          updated_at?: string
          user_id: string
          year?: number | null
        }
        Update: {
          created_at?: string
          fuel_consumption_km_per_litre?: number | null
          fuel_tank_capacity?: number | null
          fuel_type?: string | null
          id?: string
          is_primary?: boolean
          make?: string | null
          model?: string | null
          name?: string | null
          updated_at?: string
          user_id?: string
          year?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
