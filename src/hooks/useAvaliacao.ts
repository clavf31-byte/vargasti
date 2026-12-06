import { supabase } from "@/integrations/supabase/client";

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

export interface AcompanhamentoPublico {
  id: string;
  numero_formatado: string;
  total: number | null;
  data_criacao: string;
  cliente_nome: string | null;
  os: { status: string; tecnico: string | null; data_inicio: string | null } | null;
  avaliacao: { rating: number; comentario: string | null } | null;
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
