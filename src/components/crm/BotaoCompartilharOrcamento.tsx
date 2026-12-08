import { useState } from "react";
import { Share2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { gerarLinkAprovacao } from "@/hooks/useOrcamentoApproval";
import { OrcamentoCompartilhamento } from "@/components/crm/OrcamentoCompartilhamento";

interface OrcamentoLinha {
  id: string;
  numero_formatado: string;
  total: number | null;
  cliente_id: string | null;
}

interface Pronto {
  cliente: { id: string; nome: string; email?: string; telefone?: string };
  url: string;
}

async function carregar(o: OrcamentoLinha): Promise<Pronto | null> {
  if (!o.cliente_id) return null;
  const { data: cli } = await supabase.from("clientes").select("*").eq("id", o.cliente_id).single();
  const resultado = await gerarLinkAprovacao(o.id);
  const url = typeof resultado === "string" ? resultado : (resultado?.approval_url ?? "");
  if (!cli || !url) return null;
  return {
    cliente: { id: cli.id, nome: cli.nome, email: cli.email ?? undefined, telefone: cli.telefone ?? undefined },
    url,
  };
}

/** Ícone da linha: busca cliente e link na hora do clique e abre a janela de compartilhar. */
export function BotaoCompartilharOrcamento({ orcamento }: { orcamento: OrcamentoLinha }) {
  const [pronto, setPronto] = useState<Pronto | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);

  async function abrir() {
    setCarregando(true);
    setErro(false);
    try {
      const dados = await carregar(orcamento);
      setPronto(dados);
      setErro(!dados);
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <button
        onClick={abrir}
        disabled={carregando}
        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-info/30 text-info bg-info/10 rounded-lg hover:bg-info/20 transition-colors disabled:opacity-50"
        title={erro ? "Não foi possível compartilhar: confira se o orçamento tem cliente" : "Compartilhar"}
      >
        <Share2 className="size-3" />
      </button>
      {pronto && (
        <OrcamentoCompartilhamento
          orcamento={{ id: orcamento.id, numero_formatado: orcamento.numero_formatado, total: orcamento.total ?? 0 }}
          cliente={pronto.cliente}
          approvalUrl={pronto.url}
          onClose={() => setPronto(null)}
        />
      )}
    </>
  );
}
