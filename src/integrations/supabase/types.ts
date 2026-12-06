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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      agenda_eventos: {
        Row: {
          atendimento_id: string | null
          cliente_id: string | null
          created_at: string
          data_fim: string | null
          data_inicio: string
          descricao: string | null
          dia_inteiro: boolean
          id: string
          local: string | null
          notificado_em: string | null
          notificar_minutos_antes: number
          notificar_numero: string | null
          notificar_whatsapp: boolean
          os_id: string | null
          prioridade: string
          status: string
          tipo: string
          titulo: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          atendimento_id?: string | null
          cliente_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio: string
          descricao?: string | null
          dia_inteiro?: boolean
          id?: string
          local?: string | null
          notificado_em?: string | null
          notificar_minutos_antes?: number
          notificar_numero?: string | null
          notificar_whatsapp?: boolean
          os_id?: string | null
          prioridade?: string
          status?: string
          tipo?: string
          titulo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          atendimento_id?: string | null
          cliente_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          descricao?: string | null
          dia_inteiro?: boolean
          id?: string
          local?: string | null
          notificado_em?: string | null
          notificar_minutos_antes?: number
          notificar_numero?: string | null
          notificar_whatsapp?: boolean
          os_id?: string | null
          prioridade?: string
          status?: string
          tipo?: string
          titulo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agenda_eventos_chamado_id_fkey"
            columns: ["atendimento_id"]
            isOneToOne: false
            referencedRelation: "atendimentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_eventos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_eventos_os_id_fkey"
            columns: ["os_id"]
            isOneToOne: false
            referencedRelation: "ordens_servico"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_agenda_eventos_atendimento_id"
            columns: ["atendimento_id"]
            isOneToOne: false
            referencedRelation: "atendimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas: {
        Row: {
          created_at: string
          data_criacao: string
          data_leitura: string | null
          id: string
          lido: boolean
          mensagem: string
          orcamento_id: string | null
          severidade: string
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_criacao?: string
          data_leitura?: string | null
          id?: string
          lido?: boolean
          mensagem: string
          orcamento_id?: string | null
          severidade?: string
          tipo: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          data_criacao?: string
          data_leitura?: string | null
          id?: string
          lido?: boolean
          mensagem?: string
          orcamento_id?: string | null
          severidade?: string
          tipo?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alertas_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      atendimento_comentarios: {
        Row: {
          atendimento_id: string
          conteudo: string
          created_at: string
          id: string
          metadata: Json | null
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          atendimento_id: string
          conteudo: string
          created_at?: string
          id?: string
          metadata?: Json | null
          tipo?: string
          user_id: string
        }
        Update: {
          atendimento_id?: string
          conteudo?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "atendimento_comentarios_atendimento_id_fkey"
            columns: ["atendimento_id"]
            isOneToOne: false
            referencedRelation: "atendimentos"
            referencedColumns: ["id"]
          },
        ]
      }
      atendimentos: {
        Row: {
          anotacoes: string | null
          cliente_id: string | null
          created_at: string
          data_agendamento: string | null
          data_conclusao: string | null
          data_inicio: string | null
          defeito: string | null
          descricao: string | null
          equipamento: string | null
          id: string
          numero_formatado: string | null
          orcamento_id: string | null
          ordem_servico_id: string | null
          pagamento_id: string | null
          prioridade: string
          responsavel_id: string | null
          status: string
          titulo: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anotacoes?: string | null
          cliente_id?: string | null
          created_at?: string
          data_agendamento?: string | null
          data_conclusao?: string | null
          data_inicio?: string | null
          defeito?: string | null
          descricao?: string | null
          equipamento?: string | null
          id?: string
          numero_formatado?: string | null
          orcamento_id?: string | null
          ordem_servico_id?: string | null
          pagamento_id?: string | null
          prioridade?: string
          responsavel_id?: string | null
          status?: string
          titulo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          anotacoes?: string | null
          cliente_id?: string | null
          created_at?: string
          data_agendamento?: string | null
          data_conclusao?: string | null
          data_inicio?: string | null
          defeito?: string | null
          descricao?: string | null
          equipamento?: string | null
          id?: string
          numero_formatado?: string | null
          orcamento_id?: string | null
          ordem_servico_id?: string | null
          pagamento_id?: string | null
          prioridade?: string
          responsavel_id?: string | null
          status?: string
          titulo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "atendimentos_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atendimentos_ordem_servico_id_fkey"
            columns: ["ordem_servico_id"]
            isOneToOne: false
            referencedRelation: "ordens_servico"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atendimentos_pagamento_id_fkey"
            columns: ["pagamento_id"]
            isOneToOne: false
            referencedRelation: "pagamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chamados_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      avaliacoes: {
        Row: {
          cliente_id: string
          comentario: string | null
          created_at: string | null
          id: string
          nome_publico: string | null
          orcamento_id: string
          publicar_na_home: boolean
          rating: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          comentario?: string | null
          created_at?: string | null
          id?: string
          nome_publico?: string | null
          orcamento_id: string
          publicar_na_home?: boolean
          rating: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cliente_id?: string
          comentario?: string | null
          created_at?: string | null
          id?: string
          nome_publico?: string | null
          orcamento_id?: string
          publicar_na_home?: boolean
          rating?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "avaliacoes_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacoes_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: true
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_financeiro: {
        Row: {
          cliente_id: string
          created_at: string
          id: string
          qtd_nf: number
          qtd_orcamentos: number
          qtd_os: number
          total_aberto: number
          total_nf: number
          total_orcamentos: number
          total_os: number
          total_pago: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          id?: string
          qtd_nf?: number
          qtd_orcamentos?: number
          qtd_os?: number
          total_aberto?: number
          total_nf?: number
          total_orcamentos?: number
          total_os?: number
          total_pago?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          id?: string
          qtd_nf?: number
          qtd_orcamentos?: number
          qtd_os?: number
          total_aberto?: number
          total_nf?: number
          total_orcamentos?: number
          total_os?: number
          total_pago?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_financeiro_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: true
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_tags: {
        Row: {
          cliente_id: string
          created_at: string
          id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          id?: string
          tag: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_tags_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          celular: string | null
          cep: string | null
          cidade: string | null
          cnpj_cpf: string | null
          contato: string | null
          created_at: string
          email: string | null
          endereco: string | null
          estado: string | null
          id: string
          nome: string
          observacoes: string | null
          tags: string[]
          telefone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          estado?: string | null
          id?: string
          nome: string
          observacoes?: string | null
          tags?: string[]
          telefone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          celular?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj_cpf?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          endereco?: string | null
          estado?: string | null
          id?: string
          nome?: string
          observacoes?: string | null
          tags?: string[]
          telefone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      contract_access_tokens: {
        Row: {
          contract_id: string
          created_at: string | null
          email: string
          expires_at: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string | null
          email: string
          expires_at: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          contract_id?: string
          created_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_access_tokens_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_signatures: {
        Row: {
          client_ip: unknown
          contract_id: string
          created_at: string | null
          email: string | null
          id: string
          signed_at: string | null
          signed_by: string
        }
        ComputedFields: never
        Insert: {
          client_ip?: unknown
          contract_id: string
          created_at?: string | null
          email?: string | null
          id?: string
          signed_at?: string | null
          signed_by: string
        }
        Update: {
          client_ip?: unknown
          contract_id?: string
          created_at?: string | null
          email?: string | null
          id?: string
          signed_at?: string | null
          signed_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_signatures_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_templates: {
        Row: {
          ativo: boolean
          conteudo: string
          created_at: string
          descricao: string | null
          id: string
          nome: string
          user_id: string
          variaveis: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          conteudo: string
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          user_id: string
          variaveis?: NonNullable<Json>
        }
        Update: {
          ativo?: boolean
          conteudo?: string
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          user_id?: string
          variaveis?: NonNullable<Json>
        }
        Relationships: []
      }
      contracts: {
        Row: {
          archived: boolean | null
          archived_at: string | null
          assinado_em: string | null
          cliente_id: string | null
          conteudo: string | null
          created_at: string
          email_enviado_em: string | null
          id: string
          signed_at: string | null
          signed_by: string | null
          status: string
          template_id: string | null
          titulo: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean | null
          archived_at?: string | null
          assinado_em?: string | null
          cliente_id?: string | null
          conteudo?: string | null
          created_at?: string
          email_enviado_em?: string | null
          id?: string
          signed_at?: string | null
          signed_by?: string | null
          status?: string
          template_id?: string | null
          titulo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived?: boolean | null
          archived_at?: string | null
          assinado_em?: string | null
          cliente_id?: string | null
          conteudo?: string | null
          created_at?: string
          email_enviado_em?: string | null
          id?: string
          signed_at?: string | null
          signed_by?: string | null
          status?: string
          template_id?: string | null
          titulo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_pauses: {
        Row: {
          created_at: string
          from_number: string
          id: string
          instance_name: string
          is_group: boolean
          paused_at: string
          resume_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_number: string
          id?: string
          instance_name: string
          is_group: boolean
          paused_at?: string
          resume_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          from_number?: string
          id?: string
          instance_name?: string
          is_group?: boolean
          paused_at?: string
          resume_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_logs: {
        Row: {
          created_at: string
          id: string
          orcamento_id: string | null
          recipient: string
          sent_at: string
          status: string
          subject: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          orcamento_id?: string | null
          recipient: string
          sent_at?: string
          status?: string
          subject: string
          type: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          orcamento_id?: string | null
          recipient?: string
          sent_at?: string
          status?: string
          subject?: string
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      email_processing_log: {
        Row: {
          created_at: string
          email_id: string
          error: string | null
          id: string
          status: string
          ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_id: string
          error?: string | null
          id?: string
          status: string
          ticket_id?: string | null
        }
        Update: {
          created_at?: string
          email_id?: string
          error?: string | null
          id?: string
          status?: string
          ticket_id?: string | null
        }
        Relationships: []
      }
      email_settings: {
        Row: {
          blacklist: NonNullable<Json>
          categories: NonNullable<Json>
          created_at: string
          id: string
          priorities: NonNullable<Json>
          updated_at: string
          whitelist: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          blacklist?: NonNullable<Json>
          categories?: NonNullable<Json>
          created_at?: string
          id?: string
          priorities?: NonNullable<Json>
          updated_at?: string
          whitelist?: NonNullable<Json>
        }
        Update: {
          blacklist?: NonNullable<Json>
          categories?: NonNullable<Json>
          created_at?: string
          id?: string
          priorities?: NonNullable<Json>
          updated_at?: string
          whitelist?: NonNullable<Json>
        }
        Relationships: []
      }
      file_records: {
        Row: {
          created_at: string | null
          file_type: string | null
          id: string
          name: string
          origin: string | null
          size_bytes: number | null
          storage_path: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          file_type?: string | null
          id?: string
          name?: string
          origin?: string | null
          size_bytes?: number | null
          storage_path?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          file_type?: string | null
          id?: string
          name?: string
          origin?: string | null
          size_bytes?: number | null
          storage_path?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      gmail_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string | null
          id: string
          refresh_token: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at?: string | null
          id?: string
          refresh_token?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          refresh_token?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      item_modelos: {
        Row: {
          created_at: string | null
          descricao: string | null
          id: string
          nome: string
          preco_unitario: number
          tarefas: Json | null
          tipo: string | null
          unidade: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          descricao?: string | null
          id?: string
          nome: string
          preco_unitario?: number
          tarefas?: Json | null
          tipo?: string | null
          unidade?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          preco_unitario?: number
          tarefas?: Json | null
          tipo?: string | null
          unidade?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      kb_articles: {
        Row: {
          content: string
          created_at: string
          id: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notas_fiscais: {
        Row: {
          chave_acesso: string | null
          cliente_id: string
          created_at: string
          data_emissao: string
          data_saida: string | null
          id: string
          numero: string
          numero_nfe: string | null
          orcamento_id: string
          os_id: string | null
          pdf_url: string | null
          protocolo_autorizacao: string | null
          serie_nfe: number | null
          status: string
          updated_at: string
          user_id: string | null
          valor_desconto: number | null
          valor_impostos: number | null
          valor_subtotal: number | null
          valor_total: number
          xml_nfe: string | null
          xml_url: string | null
        }
        ComputedFields: never
        Insert: {
          chave_acesso?: string | null
          cliente_id: string
          created_at?: string
          data_emissao: string
          data_saida?: string | null
          id?: string
          numero: string
          numero_nfe?: string | null
          orcamento_id: string
          os_id?: string | null
          pdf_url?: string | null
          protocolo_autorizacao?: string | null
          serie_nfe?: number | null
          status?: string
          updated_at?: string
          user_id?: string | null
          valor_desconto?: number | null
          valor_impostos?: number | null
          valor_subtotal?: number | null
          valor_total: number
          xml_nfe?: string | null
          xml_url?: string | null
        }
        Update: {
          chave_acesso?: string | null
          cliente_id?: string
          created_at?: string
          data_emissao?: string
          data_saida?: string | null
          id?: string
          numero?: string
          numero_nfe?: string | null
          orcamento_id?: string
          os_id?: string | null
          pdf_url?: string | null
          protocolo_autorizacao?: string | null
          serie_nfe?: number | null
          status?: string
          updated_at?: string
          user_id?: string | null
          valor_desconto?: number | null
          valor_impostos?: number | null
          valor_subtotal?: number | null
          valor_total?: number
          xml_nfe?: string | null
          xml_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_os_id_fkey"
            columns: ["os_id"]
            isOneToOne: false
            referencedRelation: "ordens_servico"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          category: string | null
          content: string | null
          created_at: string | null
          id: string
          status: string | null
          tags: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content?: string | null
          created_at?: string | null
          id?: string
          status?: string | null
          tags?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string | null
          content?: string | null
          created_at?: string | null
          id?: string
          status?: string | null
          tags?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      oportunidades: {
        Row: {
          cliente_id: string
          created_at: string
          data_fechamento_esperada: string | null
          descricao: string | null
          etapa_data: string | null
          id: string
          motivo_perda: string | null
          probabilidade: number | null
          status: string
          titulo: string
          updated_at: string
          user_id: string
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          data_fechamento_esperada?: string | null
          descricao?: string | null
          etapa_data?: string | null
          id?: string
          motivo_perda?: string | null
          probabilidade?: number | null
          status?: string
          titulo: string
          updated_at?: string
          user_id: string
          valor?: number | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          data_fechamento_esperada?: string | null
          descricao?: string | null
          etapa_data?: string | null
          id?: string
          motivo_perda?: string | null
          probabilidade?: number | null
          status?: string
          titulo?: string
          updated_at?: string
          user_id?: string
          valor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "oportunidades_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_approval_links: {
        Row: {
          approved_at: string | null
          created_at: string
          expires_at: string
          id: string
          orcamento_id: string
          rejected_at: string | null
          rejection_reason: string | null
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          orcamento_id: string
          rejected_at?: string | null
          rejection_reason?: string | null
          status?: string
          token: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          orcamento_id?: string
          rejected_at?: string | null
          rejection_reason?: string | null
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_approval_links_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_compartilhamento: {
        Row: {
          canal: string
          clicado_em: string | null
          cliente_id: string
          created_at: string | null
          enviado_em: string | null
          id: string
          orcamento_id: string
          status: string
          tipo: string
          updated_at: string | null
          visualizado_em: string | null
        }
        ComputedFields: never
        Insert: {
          canal: string
          clicado_em?: string | null
          cliente_id: string
          created_at?: string | null
          enviado_em?: string | null
          id?: string
          orcamento_id: string
          status?: string
          tipo?: string
          updated_at?: string | null
          visualizado_em?: string | null
        }
        Update: {
          canal?: string
          clicado_em?: string | null
          cliente_id?: string
          created_at?: string | null
          enviado_em?: string | null
          id?: string
          orcamento_id?: string
          status?: string
          tipo?: string
          updated_at?: string | null
          visualizado_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_compartilhamento_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_compartilhamento_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      relatorios_servico: {
        Row: {
          configuracoes: string
          correcoes: string
          created_at: string
          diagnostico: string
          id: string
          orcamento_id: string
          publicado: boolean
          situacao_atual: string
          testes: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          configuracoes?: string
          correcoes?: string
          created_at?: string
          diagnostico?: string
          id?: string
          orcamento_id: string
          publicado?: boolean
          situacao_atual?: string
          testes?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          configuracoes?: string
          correcoes?: string
          created_at?: string
          diagnostico?: string
          id?: string
          orcamento_id?: string
          publicado?: boolean
          situacao_atual?: string
          testes?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "relatorios_servico_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: true
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_itens: {
        Row: {
          created_at: string
          descricao: string
          id: string
          orcamento_id: string
          ordem: number
          peca_id: string | null
          preco_unitario: number
          quantidade: number
          servico_id: string | null
          subtotal: number
          tarefas: Json | null
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao: string
          id?: string
          orcamento_id: string
          ordem?: number
          peca_id?: string | null
          preco_unitario?: number
          quantidade?: number
          servico_id?: string | null
          subtotal?: number
          tarefas?: Json | null
          tipo?: string | null
        }
        Update: {
          created_at?: string
          descricao?: string
          id?: string
          orcamento_id?: string
          ordem?: number
          peca_id?: string | null
          preco_unitario?: number
          quantidade?: number
          servico_id?: string | null
          subtotal?: number
          tarefas?: Json | null
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_itens_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_itens_peca_id_fkey"
            columns: ["peca_id"]
            isOneToOne: false
            referencedRelation: "pecas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamento_itens_servico_id_fkey"
            columns: ["servico_id"]
            isOneToOne: false
            referencedRelation: "servicos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamento_modelos: {
        Row: {
          created_at: string | null
          descricao: string | null
          id: string
          itens: NonNullable<Json>
          nome: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          descricao?: string | null
          id?: string
          itens?: NonNullable<Json>
          nome: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          descricao?: string | null
          id?: string
          itens?: NonNullable<Json>
          nome?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      orcamento_sequences: {
        Row: {
          created_at: string
          id: string
          next_number: number
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          next_number?: number
          user_id: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          next_number?: number
          user_id?: string
          year?: number
        }
        Relationships: []
      }
      orcamento_status_history: {
        Row: {
          alterado_por: string | null
          data_alteracao: string
          id: string
          motivo: string | null
          orcamento_id: string
          status_anterior: string | null
          status_novo: string
        }
        ComputedFields: never
        Insert: {
          alterado_por?: string | null
          data_alteracao?: string
          id?: string
          motivo?: string | null
          orcamento_id: string
          status_anterior?: string | null
          status_novo: string
        }
        Update: {
          alterado_por?: string | null
          data_alteracao?: string
          id?: string
          motivo?: string | null
          orcamento_id?: string
          status_anterior?: string | null
          status_novo?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamento_status_history_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      orcamentos: {
        Row: {
          alerta_enviado: boolean
          approval_status: string | null
          approval_token: string | null
          approved_at: string | null
          atendimento_id: string | null
          cliente_id: string
          created_at: string
          data_agendamento: string | null
          data_aprovacao: string | null
          data_criacao: string
          data_pagamento: string | null
          data_rejeicao: string | null
          data_vencimento: string | null
          data_visualizacao: string | null
          desconto: number | null
          descricao: string | null
          id: string
          impostos: number | null
          local: string | null
          motivo_rejeicao: string | null
          notas: string | null
          numero: string
          numero_formatado: string | null
          observacoes: string | null
          rejected_at: string | null
          resumo_executivo: string | null
          status: string
          status_enum: string | null
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alerta_enviado?: boolean
          approval_status?: string | null
          approval_token?: string | null
          approved_at?: string | null
          atendimento_id?: string | null
          cliente_id: string
          created_at?: string
          data_agendamento?: string | null
          data_aprovacao?: string | null
          data_criacao?: string
          data_pagamento?: string | null
          data_rejeicao?: string | null
          data_vencimento?: string | null
          data_visualizacao?: string | null
          desconto?: number | null
          descricao?: string | null
          id?: string
          impostos?: number | null
          local?: string | null
          motivo_rejeicao?: string | null
          notas?: string | null
          numero: string
          numero_formatado?: string | null
          observacoes?: string | null
          rejected_at?: string | null
          resumo_executivo?: string | null
          status?: string
          status_enum?: string | null
          total?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          alerta_enviado?: boolean
          approval_status?: string | null
          approval_token?: string | null
          approved_at?: string | null
          atendimento_id?: string | null
          cliente_id?: string
          created_at?: string
          data_agendamento?: string | null
          data_aprovacao?: string | null
          data_criacao?: string
          data_pagamento?: string | null
          data_rejeicao?: string | null
          data_vencimento?: string | null
          data_visualizacao?: string | null
          desconto?: number | null
          descricao?: string | null
          id?: string
          impostos?: number | null
          local?: string | null
          motivo_rejeicao?: string | null
          notas?: string | null
          numero?: string
          numero_formatado?: string | null
          observacoes?: string | null
          rejected_at?: string | null
          resumo_executivo?: string | null
          status?: string
          status_enum?: string | null
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_atendimento_id_fkey"
            columns: ["atendimento_id"]
            isOneToOne: false
            referencedRelation: "atendimentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      ordens_servico: {
        Row: {
          anotacoes: string | null
          cliente_id: string
          created_at: string
          data_conclusao: string | null
          data_inicio: string | null
          descricao: string | null
          id: string
          numero_formatado: string | null
          orcamento_id: string | null
          prioridade: string
          responsavel_id: string | null
          solucao: string | null
          status: string
          tecnico: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anotacoes?: string | null
          cliente_id: string
          created_at?: string
          data_conclusao?: string | null
          data_inicio?: string | null
          descricao?: string | null
          id?: string
          numero_formatado?: string | null
          orcamento_id?: string | null
          prioridade?: string
          responsavel_id?: string | null
          solucao?: string | null
          status?: string
          tecnico?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          anotacoes?: string | null
          cliente_id?: string
          created_at?: string
          data_conclusao?: string | null
          data_inicio?: string | null
          descricao?: string | null
          id?: string
          numero_formatado?: string | null
          orcamento_id?: string | null
          prioridade?: string
          responsavel_id?: string | null
          solucao?: string | null
          status?: string
          tecnico?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ordens_servico_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_servico_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      os_itens: {
        Row: {
          created_at: string
          id: string
          os_id: string
          peca_id: string | null
          preco_unitario: number | null
          quantidade: number | null
          servico_id: string | null
          subtotal: number | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          os_id: string
          peca_id?: string | null
          preco_unitario?: number | null
          quantidade?: number | null
          servico_id?: string | null
          subtotal?: number | null
          tipo: string
        }
        Update: {
          created_at?: string
          id?: string
          os_id?: string
          peca_id?: string | null
          preco_unitario?: number | null
          quantidade?: number | null
          servico_id?: string | null
          subtotal?: number | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "os_itens_os_id_fkey"
            columns: ["os_id"]
            isOneToOne: false
            referencedRelation: "ordens_servico"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "os_itens_peca_id_fkey"
            columns: ["peca_id"]
            isOneToOne: false
            referencedRelation: "pecas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "os_itens_servico_id_fkey"
            columns: ["servico_id"]
            isOneToOne: false
            referencedRelation: "servicos"
            referencedColumns: ["id"]
          },
        ]
      }
      os_sequences: {
        Row: {
          created_at: string | null
          id: string
          next_number: number
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          next_number?: number
          user_id: string
          year: number
        }
        Update: {
          created_at?: string | null
          id?: string
          next_number?: number
          user_id?: string
          year?: number
        }
        Relationships: []
      }
      pagamentos: {
        Row: {
          agenda_evento_id: string | null
          atendimento_id: string | null
          created_at: string
          data_lembrete: string | null
          data_pagamento: string
          descricao: string | null
          id: string
          lembrete_visto: boolean | null
          metodo: string | null
          orcamento_id: string
          referencia: string | null
          status: string
          updated_at: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          agenda_evento_id?: string | null
          atendimento_id?: string | null
          created_at?: string
          data_lembrete?: string | null
          data_pagamento?: string
          descricao?: string | null
          id?: string
          lembrete_visto?: boolean | null
          metodo?: string | null
          orcamento_id: string
          referencia?: string | null
          status?: string
          updated_at?: string
          user_id: string
          valor: number
        }
        Update: {
          agenda_evento_id?: string | null
          atendimento_id?: string | null
          created_at?: string
          data_lembrete?: string | null
          data_pagamento?: string
          descricao?: string | null
          id?: string
          lembrete_visto?: boolean | null
          metodo?: string | null
          orcamento_id?: string
          referencia?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fk_pagamentos_atendimento"
            columns: ["atendimento_id"]
            isOneToOne: false
            referencedRelation: "atendimentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pagamentos_agenda_evento_id_fkey"
            columns: ["agenda_evento_id"]
            isOneToOne: false
            referencedRelation: "agenda_eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pagamentos_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      pecas: {
        Row: {
          ativo: boolean
          categoria: string
          codigo: string
          created_at: string
          descricao: string
          estoque: number
          fabricante: string | null
          id: string
          updated_at: string
          user_id: string
          valor_custo: number
          valor_venda: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria: string
          codigo: string
          created_at?: string
          descricao: string
          estoque?: number
          fabricante?: string | null
          id?: string
          updated_at?: string
          user_id: string
          valor_custo?: number
          valor_venda?: number
        }
        Update: {
          ativo?: boolean
          categoria?: string
          codigo?: string
          created_at?: string
          descricao?: string
          estoque?: number
          fabricante?: string | null
          id?: string
          updated_at?: string
          user_id?: string
          valor_custo?: number
          valor_venda?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          links: string | null
          name: string
          observations: string | null
          status: string | null
          technologies: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          links?: string | null
          name?: string
          observations?: string | null
          status?: string | null
          technologies?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          links?: string | null
          name?: string
          observations?: string | null
          status?: string | null
          technologies?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      role_default_permissions: {
        Row: {
          permissions: NonNullable<Json>
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          permissions?: NonNullable<Json>
          role: string
          updated_at?: string
        }
        Update: {
          permissions?: NonNullable<Json>
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      servico_tarefas: {
        Row: {
          created_at: string | null
          descricao: string
          id: string
          ordem: number
          servico_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          descricao: string
          id?: string
          ordem?: number
          servico_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          descricao?: string
          id?: string
          ordem?: number
          servico_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "servico_tarefas_servico_id_fkey"
            columns: ["servico_id"]
            isOneToOne: false
            referencedRelation: "servicos"
            referencedColumns: ["id"]
          },
        ]
      }
      servicos: {
        Row: {
          ativo: boolean
          categoria: string
          created_at: string
          descricao: string | null
          id: string
          nome: string
          unidade: string
          updated_at: string
          user_id: string
          valor_padrao: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria: string
          created_at?: string
          descricao?: string | null
          id?: string
          nome: string
          unidade?: string
          updated_at?: string
          user_id: string
          valor_padrao?: number
        }
        Update: {
          ativo?: boolean
          categoria?: string
          created_at?: string
          descricao?: string | null
          id?: string
          nome?: string
          unidade?: string
          updated_at?: string
          user_id?: string
          valor_padrao?: number
        }
        Relationships: []
      }
      tarefas: {
        Row: {
          cliente_id: string | null
          concluida_em: string | null
          created_at: string
          data_vencimento: string
          descricao: string | null
          id: string
          orcamento_id: string | null
          prioridade: string
          status: string
          titulo: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          concluida_em?: string | null
          created_at?: string
          data_vencimento: string
          descricao?: string | null
          id?: string
          orcamento_id?: string | null
          prioridade?: string
          status?: string
          titulo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cliente_id?: string | null
          concluida_em?: string | null
          created_at?: string
          data_vencimento?: string
          descricao?: string | null
          id?: string
          orcamento_id?: string | null
          prioridade?: string
          status?: string
          titulo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tarefas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tarefas_orcamento_id_fkey"
            columns: ["orcamento_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      user_module_permissions: {
        Row: {
          can_access_crm: boolean
          can_access_email: boolean
          can_access_excel: boolean
          can_access_files: boolean
          can_access_notes: boolean
          can_access_projects: boolean
          created_at: string
          id: string
          permissions: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_access_crm?: boolean
          can_access_email?: boolean
          can_access_excel?: boolean
          can_access_files?: boolean
          can_access_notes?: boolean
          can_access_projects?: boolean
          created_at?: string
          id?: string
          permissions?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          can_access_crm?: boolean
          can_access_email?: boolean
          can_access_excel?: boolean
          can_access_files?: boolean
          can_access_notes?: boolean
          can_access_projects?: boolean
          created_at?: string
          id?: string
          permissions?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          requested_at: string | null
          role: Database["public"]["Enums"]["app_role"]
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          requested_at?: string | null
          role: Database["public"]["Enums"]["app_role"]
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          requested_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_config: {
        Row: {
          auto_reply: boolean | null
          claude_system_prompt: string | null
          created_at: string | null
          evolution_key: string
          evolution_url: string
          group_system_prompt: string | null
          id: string
          instance_name: string
          label: string
          reply_to_groups: boolean | null
          save_as_notes: boolean | null
          schedule_days: string
          schedule_enabled: boolean
          schedule_end: string
          schedule_start: string
          updated_at: string | null
          user_id: string
          webhook_token: string | null
        }
        ComputedFields: never
        Insert: {
          auto_reply?: boolean | null
          claude_system_prompt?: string | null
          created_at?: string | null
          evolution_key?: string
          evolution_url?: string
          group_system_prompt?: string | null
          id?: string
          instance_name?: string
          label?: string
          reply_to_groups?: boolean | null
          save_as_notes?: boolean | null
          schedule_days?: string
          schedule_enabled?: boolean
          schedule_end?: string
          schedule_start?: string
          updated_at?: string | null
          user_id: string
          webhook_token?: string | null
        }
        Update: {
          auto_reply?: boolean | null
          claude_system_prompt?: string | null
          created_at?: string | null
          evolution_key?: string
          evolution_url?: string
          group_system_prompt?: string | null
          id?: string
          instance_name?: string
          label?: string
          reply_to_groups?: boolean | null
          save_as_notes?: boolean | null
          schedule_days?: string
          schedule_enabled?: boolean
          schedule_end?: string
          schedule_start?: string
          updated_at?: string | null
          user_id?: string
          webhook_token?: string | null
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          created_at: string | null
          direction: string | null
          from_name: string | null
          from_number: string | null
          id: string
          instance_name: string | null
          message: string | null
          response: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          direction?: string | null
          from_name?: string | null
          from_number?: string | null
          id?: string
          instance_name?: string | null
          message?: string | null
          response?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          direction?: string | null
          from_name?: string | null
          from_number?: string | null
          id?: string
          instance_name?: string | null
          message?: string | null
          response?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      approve_orcamento_by_token: { Args: { _token: string }; Returns: boolean }
      gerar_approval_token: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      gerar_numero_os: { Args: { _user_id: string }; Returns: string }
      get_approval_link_by_token: {
        Args: { _token: string }
        Returns: {
          approved_at: string
          created_at: string
          expires_at: string
          id: string
          orcamento_id: string
          rejected_at: string
          rejection_reason: string
          status: string
          token: string
        }[]
      }
      get_acompanhamento_by_orcamento_id: {
        Args: { _id: string }
        Returns: Json
      }
      get_orcamento_by_approval_token: {
        Args: { _token: string }
        Returns: {
          approval_status: string
          approved_at: string
          cliente_id: string
          cliente_nome: string
          created_at: string
          data_aprovacao: string
          data_criacao: string
          data_rejeicao: string
          data_vencimento: string
          data_visualizacao: string
          desconto: number
          descricao: string
          id: string
          impostos: number
          motivo_rejeicao: string
          notas: string
          numero: string
          numero_formatado: string
          observacoes: string
          rejected_at: string
          status: string
          status_enum: string
          total: number
          updated_at: string
        }[]
      }
      get_orcamento_itens_by_approval_token: {
        Args: { _token: string }
        Returns: {
          created_at: string
          descricao: string
          id: string
          orcamento_id: string
          ordem: number
          peca_id: string | null
          preco_unitario: number
          quantidade: number
          servico_id: string | null
          subtotal: number
          tarefas: Json | null
          tipo: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "orcamento_itens"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      load_email_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          blacklist: Json
          categories: Json
          priorities: Json
          whitelist: Json
        }[]
      }
      listar_avaliacoes_home: {
        Args: never
        Returns: Json
      }
      salvar_avaliacao_by_orcamento_id: {
        Args: { _comentario: string; _id: string; _rating: number }
        Returns: boolean
      }
      reject_orcamento_by_token: {
        Args: { _motivo: string; _token: string }
        Returns: boolean
      }
      save_email_settings: {
        Args: {
          p_blacklist?: Json
          p_categories?: Json
          p_priorities?: Json
          p_whitelist?: Json
        }
        Returns: {
          message: string
          success: boolean
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "moderator"
        | "user"
        | "gestor"
        | "administrativo"
        | "tecnico"
        | "operador"
        | "cliente"
      orcamento_status: "rascunho" | "enviado" | "aprovado" | "rejeitado"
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
      app_role: [
        "admin",
        "moderator",
        "user",
        "gestor",
        "administrativo",
        "tecnico",
        "operador",
        "cliente",
      ],
      orcamento_status: ["rascunho", "enviado", "aprovado", "rejeitado"],
    },
  },
} as const
