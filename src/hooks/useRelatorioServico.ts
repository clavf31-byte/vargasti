import { supabase } from "@/integrations/supabase/client";
import { RELATORIO_VAZIO, type RelatorioCampos } from "@/lib/crm/relatorioServico";

export interface RelatorioServico extends RelatorioCampos {
  publicado: boolean;
}

export async function obterRelatorio(orcamento_id: string): Promise<RelatorioServico | null> {
  const { data, error } = await supabase
    .from("relatorios_servico")
    .select("diagnostico, correcoes, configuracoes, testes, situacao_atual, publicado")
    .eq("orcamento_id", orcamento_id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ?? null;
}

export async function salvarRelatorio(orcamento_id: string, user_id: string, relatorio: RelatorioServico) {
  const { error } = await supabase
    .from("relatorios_servico")
    .upsert(
      { ...RELATORIO_VAZIO, ...relatorio, orcamento_id, user_id, updated_at: new Date().toISOString() },
      { onConflict: "orcamento_id" },
    );
  if (error) return { success: false, error: error.message };
  return { success: true };
}
