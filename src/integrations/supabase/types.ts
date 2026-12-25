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
      dashboard_viewers: {
        Row: {
          created_at: string
          email: string
          invited_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          invited_by: string
        }
        Update: {
          created_at?: string
          email?: string
          invited_by?: string
        }
        Relationships: []
      }
      referral_shares: {
        Row: {
          channel: string
          created_at: string
          id: string
          waitlist_id: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          id?: string
          waitlist_id: string
        }
        Update: {
          channel?: string
          created_at?: string
          id?: string
          waitlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_shares_waitlist_id_fkey"
            columns: ["waitlist_id"]
            isOneToOne: false
            referencedRelation: "waitlist"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      waitlist: {
        Row: {
          biggest_challenge: string | null
          business_type: string | null
          company: string | null
          confirmation_token: string
          country: string | null
          created_at: string
          demo_requested: boolean
          demo_requested_at: string | null
          early_tester: boolean
          email: string
          first_name: string
          id: string
          job_title: string | null
          joined_at: string
          last_name: string
          monthly_ad_budget: string | null
          phone: string | null
          preferred_platform: string | null
          receive_updates: boolean
          referral_channel: string
          referral_code: string
          referred_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          biggest_challenge?: string | null
          business_type?: string | null
          company?: string | null
          confirmation_token?: string
          country?: string | null
          created_at?: string
          demo_requested?: boolean
          demo_requested_at?: string | null
          early_tester?: boolean
          email: string
          first_name: string
          id?: string
          job_title?: string | null
          joined_at?: string
          last_name: string
          monthly_ad_budget?: string | null
          phone?: string | null
          preferred_platform?: string | null
          receive_updates?: boolean
          referral_channel?: string
          referral_code?: string
          referred_by?: string | null
          status?: string
        }
        Update: {
          biggest_challenge?: string | null
          business_type?: string | null
          company?: string | null
          confirmation_token?: string
          country?: string | null
          created_at?: string
          demo_requested?: boolean
          demo_requested_at?: string | null
          early_tester?: boolean
          email?: string
          first_name?: string
          id?: string
          job_title?: string | null
          joined_at?: string
          last_name?: string
          monthly_ad_budget?: string | null
          phone?: string | null
          preferred_platform?: string | null
          receive_updates?: boolean
          referral_channel?: string
          referral_code?: string
          referred_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "waitlist_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "waitlist"
            referencedColumns: ["id"]
          },
        ]
      }
      waitlist_weekly_reports: {
        Row: {
          created_at: string
          generated_at: string | null
          metrics: NonNullable<Json>
          model: string
          status: string
          summary: string | null
          week_end: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          generated_at?: string | null
          metrics: NonNullable<Json>
          model?: string
          status?: string
          summary?: string | null
          week_end: string
          week_start: string
        }
        Update: {
          created_at?: string
          generated_at?: string | null
          metrics?: NonNullable<Json>
          model?: string
          status?: string
          summary?: string | null
          week_end?: string
          week_start?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_dashboard: { Args: Record<PropertyKey, never>; Returns: boolean }
      dashboard_weekly_reports: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_waitlist_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      waitlist_overview: { Args: Record<PropertyKey, never>; Returns: Json }
      waitlist_summary: { Args: Record<PropertyKey, never>; Returns: Json }
      waitlist_weekly_metrics: {
        Args: { _end: string; _start: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin"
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
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
