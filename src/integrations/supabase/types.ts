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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      procedimento_versoes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          procedimento_id: string
          responsavel: string | null
          snapshot: NonNullable<Json>
          versao: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          procedimento_id: string
          responsavel?: string | null
          snapshot: NonNullable<Json>
          versao: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          procedimento_id?: string
          responsavel?: string | null
          snapshot?: NonNullable<Json>
          versao?: string
        }
        Relationships: [
          {
            foreignKeyName: "procedimento_versoes_procedimento_id_fkey"
            columns: ["procedimento_id"]
            isOneToOne: false
            referencedRelation: "procedimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      procedimentos: {
        Row: {
          alertas: NonNullable<Json>
          codigo: string
          created_at: string
          created_by: string | null
          google_drive_url: string | null
          id: string
          objetivo: string | null
          passo_a_passo: NonNullable<Json>
          pdf_url: string | null
          problemas_comuns: NonNullable<Json>
          qr_code_url: string | null
          responsavel: string | null
          setor: string
          sistemas: string | null
          subpasta: string | null
          titulo: string
          updated_at: string
          versao: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          alertas?: NonNullable<Json>
          codigo: string
          created_at?: string
          created_by?: string | null
          google_drive_url?: string | null
          id?: string
          objetivo?: string | null
          passo_a_passo?: NonNullable<Json>
          pdf_url?: string | null
          problemas_comuns?: NonNullable<Json>
          qr_code_url?: string | null
          responsavel?: string | null
          setor: string
          sistemas?: string | null
          subpasta?: string | null
          titulo: string
          updated_at?: string
          versao?: string
          video_url?: string | null
        }
        Update: {
          alertas?: NonNullable<Json>
          codigo?: string
          created_at?: string
          created_by?: string | null
          google_drive_url?: string | null
          id?: string
          objetivo?: string | null
          passo_a_passo?: NonNullable<Json>
          pdf_url?: string | null
          problemas_comuns?: NonNullable<Json>
          qr_code_url?: string | null
          responsavel?: string | null
          setor?: string
          sistemas?: string | null
          subpasta?: string | null
          titulo?: string
          updated_at?: string
          versao?: string
          video_url?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          departamento: string | null
          email: string | null
          full_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          departamento?: string | null
          email?: string | null
          full_name?: string | null
          id: string
        }
        Update: {
          created_at?: string
          departamento?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      setores: {
        Row: {
          created_at: string
          departamento: string | null
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          departamento?: string | null
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          departamento?: string | null
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      sistema_setores: {
        Row: {
          created_at: string
          id: string
          label: string | null
          ordem: number
          setor_id: string
          sistema_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          ordem?: number
          setor_id: string
          sistema_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          ordem?: number
          setor_id?: string
          sistema_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sistema_setores_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sistema_setores_sistema_id_fkey"
            columns: ["sistema_id"]
            isOneToOne: false
            referencedRelation: "sistemas"
            referencedColumns: ["id"]
          },
        ]
      }
      sistemas: {
        Row: {
          created_at: string
          descricao: string | null
          finalidade: string | null
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          finalidade?: string | null
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          finalidade?: string | null
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      subpastas: {
        Row: {
          created_at: string
          id: string
          nome: string
          ordem: number
          setor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome: string
          ordem?: number
          setor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
          ordem?: number
          setor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subpastas_setor_id_fkey"
            columns: ["setor_id"]
            isOneToOne: false
            referencedRelation: "setores"
            referencedColumns: ["id"]
          },
        ]
      }
      treinamento_avaliacoes: {
        Row: {
          id: string
          procedimento_id: string
          questoes: NonNullable<Json>
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          procedimento_id: string
          questoes?: NonNullable<Json>
          titulo: string
          updated_at?: string
        }
        Update: {
          id?: string
          procedimento_id?: string
          questoes?: NonNullable<Json>
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "treinamento_avaliacoes_procedimento_id_fkey"
            columns: ["procedimento_id"]
            isOneToOne: true
            referencedRelation: "procedimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      treinamento_gabaritos: {
        Row: {
          avaliacao_id: string
          respostas: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          avaliacao_id: string
          respostas: NonNullable<Json>
        }
        Update: {
          avaliacao_id?: string
          respostas?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "treinamento_gabaritos_avaliacao_id_fkey"
            columns: ["avaliacao_id"]
            isOneToOne: true
            referencedRelation: "treinamento_avaliacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      treinamento_resultado_detalhes: {
        Row: {
          avaliacao: string
          colaborador: string
          gabarito: NonNullable<Json>
          questoes: NonNullable<Json>
          resultado_id: string
          treinamento: string
        }
        ComputedFields: never
        Insert: {
          avaliacao: string
          colaborador: string
          gabarito: NonNullable<Json>
          questoes: NonNullable<Json>
          resultado_id: string
          treinamento: string
        }
        Update: {
          avaliacao?: string
          colaborador?: string
          gabarito?: NonNullable<Json>
          questoes?: NonNullable<Json>
          resultado_id?: string
          treinamento?: string
        }
        Relationships: [
          {
            foreignKeyName: "treinamento_resultado_detalhes_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: true
            referencedRelation: "treinamento_resultados"
            referencedColumns: ["id"]
          },
        ]
      }
      treinamento_resultados: {
        Row: {
          acertos: number
          avaliacao_id: string
          created_at: string
          id: string
          procedimento_id: string
          respostas: NonNullable<Json>
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acertos: number
          avaliacao_id: string
          created_at?: string
          id?: string
          procedimento_id: string
          respostas: NonNullable<Json>
          total: number
          user_id: string
        }
        Update: {
          acertos?: number
          avaliacao_id?: string
          created_at?: string
          id?: string
          procedimento_id?: string
          respostas?: NonNullable<Json>
          total?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "treinamento_resultados_avaliacao_id_fkey"
            columns: ["avaliacao_id"]
            isOneToOne: false
            referencedRelation: "treinamento_avaliacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treinamento_resultados_procedimento_id_fkey"
            columns: ["procedimento_id"]
            isOneToOne: false
            referencedRelation: "procedimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_setores: {
        Row: {
          created_at: string
          id: string
          setor: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          setor: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          setor?: string
          user_id?: string
        }
        Relationships: []
      }
      user_sistemas: {
        Row: {
          created_at: string
          id: string
          sistema: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          sistema: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          sistema?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consultar_resultado_gestor: {
        Args: { _resultado_id: string }
        Returns: Json
      }
      enviar_avaliacao_treinamento: {
        Args: {
          _avaliacao_id: string
          _procedimento_id: string
          _respostas: Json
          _updated_at: string
        }
        Returns: Json
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      listar_resultados_gestor: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      salvar_avaliacao_treinamento: {
        Args: {
          _gabarito: Json
          _procedimento_id: string
          _questoes: Json
          _titulo: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "editor" | "viewer"
      setor_enum:
        | "Operacional"
        | "Expedição"
        | "Faturamento"
        | "Monitoramento"
        | "Frota"
        | "RH"
        | "Financeiro"
        | "Comercial"
        | "Mobile"
        | "TI"
        | "Aferição de Pneus"
        | "Cheklist"
        | "Solides RH"
        | "Bee Vale RH"
        | "Nota Fiscal"
        | "Contrato de Frete"
        | "Movimentação de Pallet"
        | "Ranking Motoristas"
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
      app_role: ["admin", "editor", "viewer"],
      setor_enum: [
        "Operacional",
        "Expedição",
        "Faturamento",
        "Monitoramento",
        "Frota",
        "RH",
        "Financeiro",
        "Comercial",
        "Mobile",
        "TI",
        "Aferição de Pneus",
        "Cheklist",
        "Solides RH",
        "Bee Vale RH",
        "Nota Fiscal",
        "Contrato de Frete",
        "Movimentação de Pallet",
        "Ranking Motoristas",
      ],
    },
  },
} as const
