import { supabase } from "@/integrations/supabase/client";
import type { RelatorioCampos } from "@/lib/crm/relatorioServico";

export async function obterAvaliacao(orcamento_id: string) {
  try {
    const { data, error } = await supabase
      .from("avaliacoes")
      .select("*")
      .eq("orcamento_id", orcamento_id)
      .single();

    if (error && error.code !== "PGRST116") throw error;
    return data || null;
  } catch (err) {
    console.error("Erro ao obter avaliação:", err);
    return null;
  }
}

/** Todas as avaliações do dono (RLS), indexadas pelo id do orçamento. */
export async function listarAvaliacoesPorOrcamento() {
  const { data } = await supabase.from("avaliacoes").select("*");
  return Object.fromEntries((data ?? []).map((a) => [a.orcamento_id, a]));
}

export interface AcompanhamentoPublico {
  id: string;
  numero_formatado: string;
  total: number | null;
  data_criacao: string;
  cliente_nome: string | null;
  os: { status: string; tecnico: string | null; data_inicio: string | null } | null;
  avaliacao: { rating: number; comentario: string | null } | null;
  relatorio?: (Partial<RelatorioCampos> & { atualizado_em: string }) | null;
}

/** Dados da página pública de acompanhamento (funciona sem login). */
export async function obterAcompanhamentoPublico(orcamento_id: string) {
  const { data, error } = await supabase.rpc("get_acompanhamento_by_orcamento_id", {
    _id: orcamento_id,
  });
  if (error) throw new Error(error.message);
  return (data as AcompanhamentoPublico | null) ?? null;
}

/** Grava a nota do cliente. Só aceita quando o serviço já foi concluído. */
export async function salvarAvaliacaoPublica(
  orcamento_id: string,
  rating: number,
  comentario: string,
) {
  const { data, error } = await supabase.rpc("salvar_avaliacao_by_orcamento_id", {
    _id: orcamento_id,
    _rating: rating,
    _comentario: comentario,
  });
  if (error) return { success: false, error: error.message };
  if (!data) return { success: false, error: "Não foi possível registrar a avaliação." };
  return { success: true };
}

/** Libera (ou tira) a avaliação da home, com o nome que vai aparecer. */
export async function definirPublicacaoNaHome(orcamento_id: string, publicar: boolean, nome: string) {
  const nomePublico = nome.trim();
  if (publicar && !nomePublico) return { success: false, error: "Informe o nome que vai aparecer na home." };
  const { error } = await supabase
    .from("avaliacoes")
    .update({ publicar_na_home: publicar, nome_publico: nomePublico || null })
    .eq("orcamento_id", orcamento_id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export interface AvaliacaoHome {
  rating: number;
  comentario: string;
  nome_publico: string;
  created_at: string;
}

/** Avaliações liberadas para a home (funciona sem login). */
export async function listarAvaliacoesHome(): Promise<AvaliacaoHome[]> {
  const { data, error } = await supabase.rpc("listar_avaliacoes_home");
  if (error || !Array.isArray(data)) return [];
  return data as unknown as AvaliacaoHome[];
}

export async function deletarAvaliacao(orcamento_id: string) {
  try {
    const { error } = await supabase.from("avaliacoes").delete().eq("orcamento_id", orcamento_id);

    if (error) throw error;
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Erro ao deletar avaliação";
    return { success: false, error: msg };
  }
}
