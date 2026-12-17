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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      aetheria_creatures: {
        Row: {
          agilite: number
          attaque: string | null
          campaign_id: string | null
          capacites: NonNullable<Json>
          conditions_immunites: string[]
          created_at: string
          created_by: string
          def_magique: number
          def_physique: number
          degats: string | null
          description: string
          endurance: number
          esprit: number
          force: number
          id: string
          image_url: string | null
          initiative_bonus: number
          is_public: boolean
          lore: string | null
          name: string
          pe: number
          pe_max: number
          pv: number
          pv_max: number
          reduction_magique: number
          reduction_physique: number
          size: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agilite?: number
          attaque?: string | null
          campaign_id?: string | null
          capacites?: NonNullable<Json>
          conditions_immunites?: string[]
          created_at?: string
          created_by: string
          def_magique?: number
          def_physique?: number
          degats?: string | null
          description?: string
          endurance?: number
          esprit?: number
          force?: number
          id?: string
          image_url?: string | null
          initiative_bonus?: number
          is_public?: boolean
          lore?: string | null
          name: string
          pe?: number
          pe_max?: number
          pv?: number
          pv_max?: number
          reduction_magique?: number
          reduction_physique?: number
          size?: string
          updated_at?: string
        }
        Update: {
          agilite?: number
          attaque?: string | null
          campaign_id?: string | null
          capacites?: NonNullable<Json>
          conditions_immunites?: string[]
          created_at?: string
          created_by?: string
          def_magique?: number
          def_physique?: number
          degats?: string | null
          description?: string
          endurance?: number
          esprit?: number
          force?: number
          id?: string
          image_url?: string | null
          initiative_bonus?: number
          is_public?: boolean
          lore?: string | null
          name?: string
          pe?: number
          pe_max?: number
          pv?: number
          pv_max?: number
          reduction_magique?: number
          reduction_physique?: number
          size?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "aetheria_creatures_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          messages: NonNullable<Json>
          title: string
          transcript: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          title?: string
          transcript?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          title?: string
          transcript?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      bug_reports: {
        Row: {
          created_at: string
          description: string
          email_status: string
          id: string
          language: string | null
          page_url: string | null
          platform: string | null
          problem_type: string
          reporter_email: string | null
          screen_size: string | null
          screenshot_url: string | null
          updated_at: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          email_status?: string
          id?: string
          language?: string | null
          page_url?: string | null
          platform?: string | null
          problem_type: string
          reporter_email?: string | null
          screen_size?: string | null
          screenshot_url?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          email_status?: string
          id?: string
          language?: string | null
          page_url?: string | null
          platform?: string | null
          problem_type?: string
          reporter_email?: string | null
          screen_size?: string | null
          screenshot_url?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      campaign_audio_state: {
        Row: {
          campaign_id: string
          is_playing: boolean
          loop: boolean
          master_volume: number
          sfx_event: Json | null
          started_at: string | null
          track_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          is_playing?: boolean
          loop?: boolean
          master_volume?: number
          sfx_event?: Json | null
          started_at?: string | null
          track_id?: string | null
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          is_playing?: boolean
          loop?: boolean
          master_volume?: number
          sfx_event?: Json | null
          started_at?: string | null
          track_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_audio_state_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_audio_state_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "campaign_audio_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_audio_tracks: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string
          external_url: string | null
          file_path: string | null
          id: string
          kind: string
          loop_default: boolean
          name: string
          size_bytes: number | null
          source: string
          updated_at: string
          volume_default: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by: string
          external_url?: string | null
          file_path?: string | null
          id?: string
          kind?: string
          loop_default?: boolean
          name: string
          size_bytes?: number | null
          source?: string
          updated_at?: string
          volume_default?: number
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string
          external_url?: string | null
          file_path?: string | null
          id?: string
          kind?: string
          loop_default?: boolean
          name?: string
          size_bytes?: number | null
          source?: string
          updated_at?: string
          volume_default?: number
        }
        Relationships: [
          {
            foreignKeyName: "campaign_audio_tracks_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_audit_log: {
        Row: {
          action: string
          campaign_id: string
          created_at: string
          details: NonNullable<Json>
          id: string
          scope: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          campaign_id: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          scope?: string | null
          user_id: string
        }
        Update: {
          action?: string
          campaign_id?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          scope?: string | null
          user_id?: string
        }
        Relationships: []
      }
      campaign_chapters: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string
          id: string
          is_published: boolean
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by: string
          id?: string
          is_published?: boolean
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string
          id?: string
          is_published?: boolean
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_chapters_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_entities: {
        Row: {
          campaign_id: string
          content: NonNullable<Json>
          created_at: string
          created_by: string
          id: string
          image_url: string | null
          kind: string
          name: string
          summary: string | null
          system: string
          tags: string[]
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          content?: NonNullable<Json>
          created_at?: string
          created_by: string
          id?: string
          image_url?: string | null
          kind: string
          name: string
          summary?: string | null
          system?: string
          tags?: string[]
          updated_at?: string
          visibility?: string
        }
        Update: {
          campaign_id?: string
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string
          id?: string
          image_url?: string | null
          kind?: string
          name?: string
          summary?: string | null
          system?: string
          tags?: string[]
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_entities_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_members: {
        Row: {
          campaign_id: string
          character_id: string | null
          id: string
          joined_at: string
          role: Database["public"]["Enums"]["campaign_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          character_id?: string | null
          id?: string
          joined_at?: string
          role?: Database["public"]["Enums"]["campaign_role"]
          user_id: string
        }
        Update: {
          campaign_id?: string
          character_id?: string | null
          id?: string
          joined_at?: string
          role?: Database["public"]["Enums"]["campaign_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_members_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_members_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "characters"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_messages: {
        Row: {
          campaign_id: string
          content: string
          created_at: string
          id: string
          message_type: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          content: string
          created_at?: string
          id?: string
          message_type?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          content?: string
          created_at?: string
          id?: string
          message_type?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_messages_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_notes: {
        Row: {
          campaign_id: string
          content: string | null
          created_at: string
          id: string
          is_gm_only: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          content?: string | null
          created_at?: string
          id?: string
          is_gm_only?: boolean
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          content?: string | null
          created_at?: string
          id?: string
          is_gm_only?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_notes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_pdfs: {
        Row: {
          campaign_id: string
          created_at: string
          file_path: string
          id: string
          name: string
          size_bytes: number | null
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          file_path: string
          id?: string
          name: string
          size_bytes?: number | null
          uploaded_by: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          file_path?: string
          id?: string
          name?: string
          size_bytes?: number | null
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_pdfs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_prep_scenes: {
        Row: {
          agenda_order: number
          campaign_id: string
          chapter_id: string | null
          created_at: string
          created_by: string
          entity_ids: string[]
          gm_notes: string
          id: string
          session_id: string | null
          sort_order: number
          status: string
          summary: string | null
          title: string
          updated_at: string
          vtt_scene_id: string | null
        }
        ComputedFields: never
        Insert: {
          agenda_order?: number
          campaign_id: string
          chapter_id?: string | null
          created_at?: string
          created_by: string
          entity_ids?: string[]
          gm_notes?: string
          id?: string
          session_id?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
          vtt_scene_id?: string | null
        }
        Update: {
          agenda_order?: number
          campaign_id?: string
          chapter_id?: string | null
          created_at?: string
          created_by?: string
          entity_ids?: string[]
          gm_notes?: string
          id?: string
          session_id?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
          vtt_scene_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_prep_scenes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_prep_scenes_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "campaign_chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_prep_scenes_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "campaign_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_sessions: {
        Row: {
          campaign_id: string
          completed_at: string | null
          created_at: string
          description: string | null
          id: string
          is_recap_shared: boolean
          notes: string | null
          recap: string | null
          scheduled_at: string | null
          session_number: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_recap_shared?: boolean
          notes?: string | null
          recap?: string | null
          scheduled_at?: string | null
          session_number?: number
          title: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_recap_shared?: boolean
          notes?: string | null
          recap?: string | null
          scheduled_at?: string | null
          session_number?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_sessions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          allow_homebrew_characters: boolean
          created_at: string
          description: string | null
          discord_link: string | null
          id: string
          image_url: string | null
          invite_code: string | null
          is_active: boolean | null
          level_max: number | null
          level_min: number | null
          max_players: number | null
          planned_sessions: number | null
          schedule: string | null
          summary: string | null
          system: string
          tags: string[]
          theme: NonNullable<Json>
          title: string
          tone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allow_homebrew_characters?: boolean
          created_at?: string
          description?: string | null
          discord_link?: string | null
          id?: string
          image_url?: string | null
          invite_code?: string | null
          is_active?: boolean | null
          level_max?: number | null
          level_min?: number | null
          max_players?: number | null
          planned_sessions?: number | null
          schedule?: string | null
          summary?: string | null
          system?: string
          tags?: string[]
          theme?: NonNullable<Json>
          title: string
          tone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          allow_homebrew_characters?: boolean
          created_at?: string
          description?: string | null
          discord_link?: string | null
          id?: string
          image_url?: string | null
          invite_code?: string | null
          is_active?: boolean | null
          level_max?: number | null
          level_min?: number | null
          max_players?: number | null
          planned_sessions?: number | null
          schedule?: string | null
          summary?: string | null
          system?: string
          tags?: string[]
          theme?: NonNullable<Json>
          title?: string
          tone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      character_change_log: {
        Row: {
          changed_by: string
          changes: NonNullable<Json>
          character_id: string
          created_at: string
          id: string
          owner_id: string | null
        }
        ComputedFields: never
        Insert: {
          changed_by: string
          changes: NonNullable<Json>
          character_id: string
          created_at?: string
          id?: string
          owner_id?: string | null
        }
        Update: {
          changed_by?: string
          changes?: NonNullable<Json>
          character_id?: string
          created_at?: string
          id?: string
          owner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "character_change_log_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "characters"
            referencedColumns: ["id"]
          },
        ]
      }
      character_proposals: {
        Row: {
          campaign_id: string
          character_id: string
          created_at: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          character_id: string
          created_at?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          character_id?: string
          created_at?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "character_proposals_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "character_proposals_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "characters"
            referencedColumns: ["id"]
          },
        ]
      }
      characters: {
        Row: {
          alignment: string | null
          appearance: string | null
          armor_class: number
          avatar_url: string | null
          background: string | null
          backstory: string | null
          bonds: string | null
          campaign: string | null
          charisma: number
          class: string
          constitution: number
          created_at: string
          dexterity: number
          equipped_armor_id: string | null
          equipped_items: string[] | null
          equipped_weapon_id: string | null
          experience_points: number | null
          flaws: string | null
          gold: number | null
          hit_dice: string | null
          hp: number
          id: string
          ideals: string | null
          initiative: number | null
          intelligence: number
          inventory: string | null
          kind: string
          known_spells: string[] | null
          languages: string[] | null
          level: number
          max_hp: number
          name: string
          personality_traits: string | null
          pregen_allow_multiple: boolean
          pregen_available: boolean
          pregen_campaign_id: string | null
          prepared_spells: string[] | null
          proficiency_bonus: number | null
          race: string
          saving_throws: string[] | null
          skills: string[] | null
          source_character_id: string | null
          source_package_id: string | null
          speed: number | null
          spell_attack_bonus: number | null
          spell_save_dc: number | null
          spell_slots: Json | null
          spellcasting_ability: string | null
          strength: number
          subclass: string | null
          system: string
          system_data: NonNullable<Json>
          temp_hp: number | null
          updated_at: string
          user_id: string | null
          wisdom: number
        }
        ComputedFields: never
        Insert: {
          alignment?: string | null
          appearance?: string | null
          armor_class?: number
          avatar_url?: string | null
          background?: string | null
          backstory?: string | null
          bonds?: string | null
          campaign?: string | null
          charisma?: number
          class: string
          constitution?: number
          created_at?: string
          dexterity?: number
          equipped_armor_id?: string | null
          equipped_items?: string[] | null
          equipped_weapon_id?: string | null
          experience_points?: number | null
          flaws?: string | null
          gold?: number | null
          hit_dice?: string | null
          hp?: number
          id?: string
          ideals?: string | null
          initiative?: number | null
          intelligence?: number
          inventory?: string | null
          kind?: string
          known_spells?: string[] | null
          languages?: string[] | null
          level?: number
          max_hp?: number
          name: string
          personality_traits?: string | null
          pregen_allow_multiple?: boolean
          pregen_available?: boolean
          pregen_campaign_id?: string | null
          prepared_spells?: string[] | null
          proficiency_bonus?: number | null
          race: string
          saving_throws?: string[] | null
          skills?: string[] | null
          source_character_id?: string | null
          source_package_id?: string | null
          speed?: number | null
          spell_attack_bonus?: number | null
          spell_save_dc?: number | null
          spell_slots?: Json | null
          spellcasting_ability?: string | null
          strength?: number
          subclass?: string | null
          system?: string
          system_data?: NonNullable<Json>
          temp_hp?: number | null
          updated_at?: string
          user_id?: string | null
          wisdom?: number
        }
        Update: {
          alignment?: string | null
          appearance?: string | null
          armor_class?: number
          avatar_url?: string | null
          background?: string | null
          backstory?: string | null
          bonds?: string | null
          campaign?: string | null
          charisma?: number
          class?: string
          constitution?: number
          created_at?: string
          dexterity?: number
          equipped_armor_id?: string | null
          equipped_items?: string[] | null
          equipped_weapon_id?: string | null
          experience_points?: number | null
          flaws?: string | null
          gold?: number | null
          hit_dice?: string | null
          hp?: number
          id?: string
          ideals?: string | null
          initiative?: number | null
          intelligence?: number
          inventory?: string | null
          kind?: string
          known_spells?: string[] | null
          languages?: string[] | null
          level?: number
          max_hp?: number
          name?: string
          personality_traits?: string | null
          pregen_allow_multiple?: boolean
          pregen_available?: boolean
          pregen_campaign_id?: string | null
          prepared_spells?: string[] | null
          proficiency_bonus?: number | null
          race?: string
          saving_throws?: string[] | null
          skills?: string[] | null
          source_character_id?: string | null
          source_package_id?: string | null
          speed?: number | null
          spell_attack_bonus?: number | null
          spell_save_dc?: number | null
          spell_slots?: Json | null
          spellcasting_ability?: string | null
          strength?: number
          subclass?: string | null
          system?: string
          system_data?: NonNullable<Json>
          temp_hp?: number | null
          updated_at?: string
          user_id?: string | null
          wisdom?: number
        }
        Relationships: [
          {
            foreignKeyName: "characters_equipped_armor_id_fkey"
            columns: ["equipped_armor_id"]
            isOneToOne: false
            referencedRelation: "magic_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "characters_equipped_weapon_id_fkey"
            columns: ["equipped_weapon_id"]
            isOneToOne: false
            referencedRelation: "magic_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "characters_pregen_campaign_id_fkey"
            columns: ["pregen_campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "characters_source_character_id_fkey"
            columns: ["source_character_id"]
            isOneToOne: false
            referencedRelation: "characters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "characters_source_package_id_fkey"
            columns: ["source_package_id"]
            isOneToOne: false
            referencedRelation: "content_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      combat_encounters: {
        Row: {
          campaign_id: string
          created_at: string
          current_turn: number
          id: string
          is_active: boolean
          name: string
          round: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          current_turn?: number
          id?: string
          is_active?: boolean
          name?: string
          round?: number
        }
        Update: {
          campaign_id?: string
          created_at?: string
          current_turn?: number
          id?: string
          is_active?: boolean
          name?: string
          round?: number
        }
        Relationships: [
          {
            foreignKeyName: "combat_encounters_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      combat_participants: {
        Row: {
          armor_class: number
          character_id: string | null
          conditions: string[] | null
          current_hp: number
          encounter_id: string
          id: string
          initiative: number
          is_player: boolean
          max_hp: number
          monster_id: string | null
          name: string
          notes: string | null
          turn_order: number
        }
        ComputedFields: never
        Insert: {
          armor_class?: number
          character_id?: string | null
          conditions?: string[] | null
          current_hp?: number
          encounter_id: string
          id?: string
          initiative?: number
          is_player?: boolean
          max_hp?: number
          monster_id?: string | null
          name: string
          notes?: string | null
          turn_order?: number
        }
        Update: {
          armor_class?: number
          character_id?: string | null
          conditions?: string[] | null
          current_hp?: number
          encounter_id?: string
          id?: string
          initiative?: number
          is_player?: boolean
          max_hp?: number
          monster_id?: string | null
          name?: string
          notes?: string | null
          turn_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "combat_participants_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "characters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combat_participants_encounter_id_fkey"
            columns: ["encounter_id"]
            isOneToOne: false
            referencedRelation: "combat_encounters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combat_participants_monster_id_fkey"
            columns: ["monster_id"]
            isOneToOne: false
            referencedRelation: "monsters"
            referencedColumns: ["id"]
          },
        ]
      }
      compendium_translations: {
        Row: {
          created_at: string
          entry_id: string
          id: string
          lang: string
          payload: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entry_id: string
          id?: string
          lang: string
          payload: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          entry_id?: string
          id?: string
          lang?: string
          payload?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      content_packages: {
        Row: {
          cover_url: string | null
          created_at: string
          description: string | null
          id: string
          install_count: number
          is_published: boolean
          owner_id: string
          system: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          install_count?: number
          is_published?: boolean
          owner_id?: string
          system?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          install_count?: number
          is_published?: boolean
          owner_id?: string
          system?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      discord_sessions: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string
          description: string | null
          discord_message_id: string | null
          discord_server_code: string | null
          discord_url: string | null
          error_message: string | null
          game: string
          id: string
          join_url: string | null
          max_players: number | null
          organizer_name: string | null
          starts_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string
          description?: string | null
          discord_message_id?: string | null
          discord_server_code?: string | null
          discord_url?: string | null
          error_message?: string | null
          game: string
          id?: string
          join_url?: string | null
          max_players?: number | null
          organizer_name?: string | null
          starts_at: string
          status?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string
          description?: string | null
          discord_message_id?: string | null
          discord_server_code?: string | null
          discord_url?: string | null
          error_message?: string | null
          game?: string
          id?: string
          join_url?: string | null
          max_players?: number | null
          organizer_name?: string | null
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "discord_sessions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_rate_limits: {
        Row: {
          bucket: string
          created_at: string
          hits: number
          updated_at: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          hits?: number
          updated_at?: string
          window_start: string
        }
        Update: {
          bucket?: string
          created_at?: string
          hits?: number
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      entity_gm_notes: {
        Row: {
          campaign_id: string
          entity_id: string
          notes: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          entity_id: string
          notes?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          entity_id?: string
          notes?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entity_gm_notes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entity_gm_notes_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: true
            referencedRelation: "campaign_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_links: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          relation: string
          source_id: string
          target_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          relation?: string
          source_id: string
          target_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          relation?: string
          source_id?: string
          target_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entity_links_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entity_links_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "campaign_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entity_links_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "campaign_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_permissions: {
        Row: {
          campaign_id: string
          created_at: string
          entity_id: string
          id: string
          level: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          entity_id: string
          id?: string
          level?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          entity_id?: string
          id?: string
          level?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entity_permissions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entity_permissions_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "campaign_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      entity_revisions: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string | null
          entity_id: string
          id: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string | null
          entity_id: string
          id?: string
          snapshot: NonNullable<Json>
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          entity_id?: string
          id?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "entity_revisions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entity_revisions_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "campaign_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          item_id: string
          item_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          item_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          item_type?: string
          user_id?: string
        }
        Relationships: []
      }
      glyphes_combat_state: {
        Row: {
          campaign_id: string
          confrontation: Json | null
          created_at: string
          tokens: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          confrontation?: Json | null
          created_at?: string
          tokens?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          campaign_id?: string
          confrontation?: Json | null
          created_at?: string
          tokens?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "glyphes_combat_state_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      glyphes_content: {
        Row: {
          created_at: string
          created_by: string
          data: NonNullable<Json>
          description: string
          id: string
          image_url: string | null
          is_public: boolean
          kind: Database["public"]["Enums"]["glyphes_content_kind"]
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          data?: NonNullable<Json>
          description?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          kind: Database["public"]["Enums"]["glyphes_content_kind"]
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          data?: NonNullable<Json>
          description?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          kind?: Database["public"]["Enums"]["glyphes_content_kind"]
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      homebrew_content: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          id: string
          image_url: string | null
          is_public: boolean
          kind: string
          name: string
          owner_id: string
          summary: string | null
          system: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          image_url?: string | null
          is_public?: boolean
          kind: string
          name: string
          owner_id?: string
          summary?: string | null
          system?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          image_url?: string | null
          is_public?: boolean
          kind?: string
          name?: string
          owner_id?: string
          summary?: string | null
          system?: string
          updated_at?: string
        }
        Relationships: []
      }
      legal_requests: {
        Row: {
          created_at: string
          email_status: string
          id: string
          message: string
          page_url: string | null
          reference: string
          request_type: string
          requester_email: string
          requester_name: string
          status: string
          subject: string
          updated_at: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_status?: string
          id?: string
          message: string
          page_url?: string | null
          reference: string
          request_type: string
          requester_email: string
          requester_name: string
          status?: string
          subject: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email_status?: string
          id?: string
          message?: string
          page_url?: string | null
          reference?: string
          request_type?: string
          requester_email?: string
          requester_name?: string
          status?: string
          subject?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      macros: {
        Row: {
          actions: NonNullable<Json>
          campaign_id: string | null
          category: string
          character_id: string | null
          color: string | null
          created_at: string
          icon: string | null
          id: string
          is_private_roll: boolean
          is_shared: boolean
          name: string
          owner_user_id: string
          sort_order: number
          system: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          campaign_id?: string | null
          category?: string
          character_id?: string | null
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_private_roll?: boolean
          is_shared?: boolean
          name: string
          owner_user_id: string
          sort_order?: number
          system?: string
          updated_at?: string
        }
        Update: {
          actions?: NonNullable<Json>
          campaign_id?: string | null
          category?: string
          character_id?: string | null
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_private_roll?: boolean
          is_shared?: boolean
          name?: string
          owner_user_id?: string
          sort_order?: number
          system?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "macros_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "macros_character_id_fkey"
            columns: ["character_id"]
            isOneToOne: false
            referencedRelation: "characters"
            referencedColumns: ["id"]
          },
        ]
      }
      magic_items: {
        Row: {
          attunement: boolean
          campaign_id: string | null
          created_at: string
          created_by: string | null
          description: string
          id: string
          is_public: boolean
          name: string
          properties: string | null
          rarity: string
          scope: string
          system: string
          type: string
        }
        ComputedFields: never
        Insert: {
          attunement?: boolean
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          is_public?: boolean
          name: string
          properties?: string | null
          rarity: string
          scope?: string
          system?: string
          type: string
        }
        Update: {
          attunement?: boolean
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          is_public?: boolean
          name?: string
          properties?: string | null
          rarity?: string
          scope?: string
          system?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "magic_items_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      media_assets: {
        Row: {
          campaign_id: string | null
          checksum: string | null
          created_at: string
          file_type: string
          folder: string | null
          height: number | null
          id: string
          mime: string
          name: string
          owner_id: string
          size_bytes: number
          storage_path: string
          tags: string[]
          thumbnail_path: string | null
          updated_at: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          checksum?: string | null
          created_at?: string
          file_type: string
          folder?: string | null
          height?: number | null
          id?: string
          mime: string
          name: string
          owner_id: string
          size_bytes: number
          storage_path: string
          tags?: string[]
          thumbnail_path?: string | null
          updated_at?: string
          width?: number | null
        }
        Update: {
          campaign_id?: string | null
          checksum?: string | null
          created_at?: string
          file_type?: string
          folder?: string | null
          height?: number | null
          id?: string
          mime?: string
          name?: string
          owner_id?: string
          size_bytes?: number
          storage_path?: string
          tags?: string[]
          thumbnail_path?: string | null
          updated_at?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "media_assets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      monsters: {
        Row: {
          alignment: string
          armor_class: number
          campaign_id: string | null
          challenge_rating: string
          created_at: string
          created_by: string | null
          description: string
          hit_points: string
          id: string
          is_public: boolean
          name: string
          scope: string
          size: string
          speed: string
          system: string
          type: string
        }
        ComputedFields: never
        Insert: {
          alignment: string
          armor_class: number
          campaign_id?: string | null
          challenge_rating: string
          created_at?: string
          created_by?: string | null
          description: string
          hit_points: string
          id?: string
          is_public?: boolean
          name: string
          scope?: string
          size: string
          speed: string
          system?: string
          type: string
        }
        Update: {
          alignment?: string
          armor_class?: number
          campaign_id?: string | null
          challenge_rating?: string
          created_at?: string
          created_by?: string | null
          description?: string
          hit_points?: string
          id?: string
          is_public?: boolean
          name?: string
          scope?: string
          size?: string
          speed?: string
          system?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "monsters_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      package_installs: {
        Row: {
          created_at: string
          id: string
          package_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          package_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          package_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_installs_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "content_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      package_items: {
        Row: {
          created_at: string
          id: string
          kind: string
          name: string
          package_id: string
          payload: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          name: string
          package_id: string
          payload?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          name?: string
          package_id?: string
          payload?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "package_items_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "content_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_key_attempts: {
        Row: {
          created_at: string
          id: string
          success: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          success: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          success?: boolean
          user_id?: string
        }
        Relationships: []
      }
      partner_keys: {
        Row: {
          activated_at: string | null
          activated_by: string | null
          created_at: string
          created_by: string
          disabled_at: string | null
          duration_days: number
          expires_at: string | null
          id: string
          key_hash: string
          key_hint: string
          plan: Database["public"]["Enums"]["subscription_tier"]
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          activated_by?: string | null
          created_at?: string
          created_by: string
          disabled_at?: string | null
          duration_days?: number
          expires_at?: string | null
          id?: string
          key_hash: string
          key_hint: string
          plan?: Database["public"]["Enums"]["subscription_tier"]
          status?: string
          updated_at?: string
        }
        Update: {
          activated_at?: string | null
          activated_by?: string | null
          created_at?: string
          created_by?: string
          disabled_at?: string | null
          duration_days?: number
          expires_at?: string | null
          id?: string
          key_hash?: string
          key_hint?: string
          plan?: Database["public"]["Enums"]["subscription_tier"]
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          tier: Database["public"]["Enums"]["subscription_tier"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          tier?: Database["public"]["Enums"]["subscription_tier"]
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          tier?: Database["public"]["Enums"]["subscription_tier"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      session_email_notifications: {
        Row: {
          campaign_id: string
          created_at: string
          error_message: string | null
          id: string
          kind: string
          recipient_email: string | null
          sent_at: string | null
          session_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          kind: string
          recipient_email?: string | null
          sent_at?: string | null
          session_id: string
          status?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          kind?: string
          recipient_email?: string | null
          sent_at?: string | null
          session_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "session_email_notifications_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_email_notifications_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "campaign_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      spells: {
        Row: {
          campaign_id: string | null
          casting_time: string
          classes: string[]
          components: string
          created_at: string
          created_by: string | null
          description: string
          duration: string
          id: string
          is_public: boolean
          level: number
          name: string
          range: string
          school: string
          scope: string
          system: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          casting_time: string
          classes?: string[]
          components: string
          created_at?: string
          created_by?: string | null
          description: string
          duration: string
          id?: string
          is_public?: boolean
          level?: number
          name: string
          range: string
          school: string
          scope?: string
          system?: string
        }
        Update: {
          campaign_id?: string | null
          casting_time?: string
          classes?: string[]
          components?: string
          created_at?: string
          created_by?: string | null
          description?: string
          duration?: string
          id?: string
          is_public?: boolean
          level?: number
          name?: string
          range?: string
          school?: string
          scope?: string
          system?: string
        }
        Relationships: [
          {
            foreignKeyName: "spells_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          billing_period: string
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          last_payment_failed_at: string | null
          paddle_customer_id: string
          paddle_subscription_id: string
          paddle_updated_at: string | null
          price_id: string
          product_id: string
          refunded_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          billing_period: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          last_payment_failed_at?: string | null
          paddle_customer_id: string
          paddle_subscription_id: string
          paddle_updated_at?: string | null
          price_id: string
          product_id: string
          refunded_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          billing_period?: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          last_payment_failed_at?: string | null
          paddle_customer_id?: string
          paddle_subscription_id?: string
          paddle_updated_at?: string | null
          price_id?: string
          product_id?: string
          refunded_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tabletop_state: {
        Row: {
          active_scene_id: string | null
          campaign_id: string
          drawings: NonNullable<Json>
          fog_visible: boolean
          id: string
          initiative: NonNullable<Json>
          initiative_active_idx: number
          initiative_round: number
          layers: NonNullable<Json>
          lights: NonNullable<Json>
          map_image_url: string | null
          night_mode: boolean
          pan_offset: NonNullable<Json>
          scenes: NonNullable<Json>
          shared_documents: NonNullable<Json>
          tokens: NonNullable<Json>
          updated_at: string
          updated_by: string | null
          walls: NonNullable<Json>
          zoom: number
        }
        ComputedFields: never
        Insert: {
          active_scene_id?: string | null
          campaign_id: string
          drawings?: NonNullable<Json>
          fog_visible?: boolean
          id?: string
          initiative?: NonNullable<Json>
          initiative_active_idx?: number
          initiative_round?: number
          layers?: NonNullable<Json>
          lights?: NonNullable<Json>
          map_image_url?: string | null
          night_mode?: boolean
          pan_offset?: NonNullable<Json>
          scenes?: NonNullable<Json>
          shared_documents?: NonNullable<Json>
          tokens?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
          walls?: NonNullable<Json>
          zoom?: number
        }
        Update: {
          active_scene_id?: string | null
          campaign_id?: string
          drawings?: NonNullable<Json>
          fog_visible?: boolean
          id?: string
          initiative?: NonNullable<Json>
          initiative_active_idx?: number
          initiative_round?: number
          layers?: NonNullable<Json>
          lights?: NonNullable<Json>
          map_image_url?: string | null
          night_mode?: boolean
          pan_offset?: NonNullable<Json>
          scenes?: NonNullable<Json>
          shared_documents?: NonNullable<Json>
          tokens?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
          walls?: NonNullable<Json>
          zoom?: number
        }
        Relationships: [
          {
            foreignKeyName: "tabletop_state_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      tabletop_state_image_backups: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          map_image_url: string | null
          scenes: Json | null
          tokens: Json | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          map_image_url?: string | null
          scenes?: Json | null
          tokens?: Json | null
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          map_image_url?: string | null
          scenes?: Json | null
          tokens?: Json | null
        }
        Relationships: []
      }
      tabletop_token_notes: {
        Row: {
          campaign_id: string
          content: string
          created_at: string
          created_by: string
          id: string
          token_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          content?: string
          created_at?: string
          created_by: string
          id?: string
          token_id: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          token_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      talespire_link_codes: {
        Row: {
          code_hash: string
          created_at: string
          expires_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          created_at?: string
          expires_at: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code_hash?: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_cosmetics: {
        Row: {
          dice_skin: string
          sfx_pack: string
          token_frame: string
          ui_theme: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          dice_skin?: string
          sfx_pack?: string
          token_frame?: string
          ui_theme?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          dice_skin?: string
          sfx_pack?: string
          token_frame?: string
          ui_theme?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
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
      wa_creatures: {
        Row: {
          author: string | null
          charisma: number
          constitution: number
          created_at: string
          created_by: string | null
          description: string
          dexterity: number
          id: string
          image_url: string | null
          intelligence: number
          is_public: boolean
          name: string
          power_level: string
          profile: string
          ra: string
          size: string
          strength: number
          wisdom: number
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          charisma?: number
          constitution?: number
          created_at?: string
          created_by?: string | null
          description?: string
          dexterity?: number
          id?: string
          image_url?: string | null
          intelligence?: number
          is_public?: boolean
          name: string
          power_level?: string
          profile?: string
          ra?: string
          size?: string
          strength?: number
          wisdom?: number
        }
        Update: {
          author?: string | null
          charisma?: number
          constitution?: number
          created_at?: string
          created_by?: string | null
          description?: string
          dexterity?: number
          id?: string
          image_url?: string | null
          intelligence?: number
          is_public?: boolean
          name?: string
          power_level?: string
          profile?: string
          ra?: string
          size?: string
          strength?: number
          wisdom?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _assign_pregen: {
        Args: { _by_gm: boolean; _pregen_id: string; _user_id: string }
        Returns: string
      }
      _copy_character: {
        Args: { _overrides: Json; _src: Json }
        Returns: string
      }
      _is_campaign_manager: {
        Args: { _campaign: string; _uid: string }
        Returns: boolean
      }
      add_library_pregen_to_campaign: {
        Args: { _campaign_id: string; _homebrew_id: string }
        Returns: string
      }
      admin_disable_partner_key: { Args: { _key_id: string }; Returns: boolean }
      admin_generate_partner_keys:
        | {
            Args: { _count: number }
            Returns: {
              id: string
              partner_key: string
            }[]
          }
        | {
            Args: { _count: number; _duration_days?: number }
            Returns: {
              id: string
              partner_key: string
            }[]
          }
      admin_list_partner_keys: {
        Args: Record<PropertyKey, never>
        Returns: {
          activated_at: string
          activated_by: string
          activated_email: string
          activated_name: string
          created_at: string
          disabled_at: string
          expires_at: string
          id: string
          key_hint: string
          plan: Database["public"]["Enums"]["subscription_tier"]
          status: string
        }[]
      }
      can_edit_entity: {
        Args: { _entity_id: string; _user_id: string }
        Returns: boolean
      }
      can_view_entity: {
        Args: { _entity_id: string; _user_id: string }
        Returns: boolean
      }
      cancel_character_proposal: {
        Args: { _proposal_id: string }
        Returns: undefined
      }
      check_campaign_access: {
        Args: { _campaign_id: string; _user_id: string }
        Returns: boolean
      }
      claim_pregen_character: { Args: { _pregen_id: string }; Returns: string }
      consume_edge_rate_limit: {
        Args: { _bucket: string; _max: number; _window_seconds: number }
        Returns: boolean
      }
      consume_talespire_link_code: { Args: { _code: string }; Returns: string }
      create_content_package: {
        Args: {
          _description: string
          _homebrew_ids: string[]
          _is_published: boolean
          _system: string
          _tags: string[]
          _title: string
        }
        Returns: string
      }
      create_talespire_link_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      duplicate_pregen: { Args: { _pregen_id: string }; Returns: string }
      effective_tier: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["subscription_tier"]
      }
      generate_invite_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_my_partner_grant: {
        Args: Record<PropertyKey, never>
        Returns: {
          effective_tier: Database["public"]["Enums"]["subscription_tier"]
          partner_expires_at: string
        }[]
      }
      get_storage_quota: {
        Args: { _tier: Database["public"]["Enums"]["subscription_tier"] }
        Returns: number
      }
      get_storage_usage: {
        Args: { _user_id: string }
        Returns: {
          file_count: number
          quota_bytes: number
          tier: Database["public"]["Enums"]["subscription_tier"]
          used_bytes: number
        }[]
      }
      gm_assign_pregen: {
        Args: { _pregen_id: string; _user_id: string }
        Returns: string
      }
      gm_unassign_pregen: {
        Args: { _pregen_id: string; _user_id: string }
        Returns: undefined
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      install_content_package: {
        Args: { _package_id: string }
        Returns: number
      }
      is_campaign_gm: {
        Args: { _campaign_id: string; _user_id: string }
        Returns: boolean
      }
      is_campaign_member: {
        Args: { _campaign_id: string; _user_id: string }
        Returns: boolean
      }
      is_gm_of_character_member: {
        Args: { _character_id: string; _uid: string }
        Returns: boolean
      }
      join_campaign_by_invite_code: { Args: { _code: string }; Returns: string }
      jsonb_change_diff: { Args: { _new: Json; _old: Json }; Returns: Json }
      list_campaign_pregens: { Args: { _campaign_id: string }; Returns: Json }
      list_campaign_proposals: {
        Args: { _campaign_id: string }
        Returns: {
          character_class: string
          character_id: string
          character_level: number
          character_name: string
          character_race: string
          created_at: string
          id: string
          player_name: string
          status: string
          user_id: string
        }[]
      }
      list_package_creators: {
        Args: Record<PropertyKey, never>
        Returns: {
          display_name: string
          owner_id: string
        }[]
      }
      merge_glyphes_tokens: {
        Args: { _campaign_id: string; _tokens: Json }
        Returns: undefined
      }
      merge_tabletop_items: {
        Args: {
          _campaign_id: string
          _check_scene?: boolean
          _column: string
          _expected_scene_id?: string
          _removed: string[]
          _upserts: Json
        }
        Returns: Json
      }
      publish_pregen_to_shop: {
        Args: {
          _description: string
          _pregen_id: string
          _tags: string[]
          _title: string
        }
        Returns: string
      }
      redeem_partner_key: { Args: { _key: string }; Returns: Json }
      review_character_proposal: {
        Args: { _proposal_id: string; _status: string }
        Returns: undefined
      }
      submit_character_proposal: {
        Args: { _campaign_id: string; _character_id: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      campaign_role: "gm" | "player"
      glyphes_content_kind: "creature" | "object" | "map"
      subscription_tier:
        | "free"
        | "gm_premium"
        | "premium_plus"
        | "premium_pj"
        | "premium_mj"
        | "premium_mixed"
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
      app_role: ["admin", "moderator", "user"],
      campaign_role: ["gm", "player"],
      glyphes_content_kind: ["creature", "object", "map"],
      subscription_tier: [
        "free",
        "gm_premium",
        "premium_plus",
        "premium_pj",
        "premium_mj",
        "premium_mixed",
      ],
    },
  },
} as const
