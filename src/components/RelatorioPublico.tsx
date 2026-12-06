import type { AcompanhamentoPublico } from "@/hooks/useAvaliacao";
import { secoesPreenchidas } from "@/lib/crm/relatorioServico";

function quando(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

/** Relatório que o dono liberou no link de acompanhamento. Sem relatório, não mostra nada. */
export function RelatorioPublico({ relatorio }: { relatorio: AcompanhamentoPublico["relatorio"] }) {
  const secoes = relatorio ? secoesPreenchidas(relatorio) : [];
  if (!relatorio || secoes.length === 0) return null;

  return (
    <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 16, marginBottom: 24 }}>
      <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, marginBottom: 4, textTransform: "uppercase" }}>
        Relatório do serviço
      </div>
      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 12 }}>Atualizado em {quando(relatorio.atualizado_em)}</div>
      {secoes.map((s, i) => (
        <div key={s.chave} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
            {i + 1}. {s.titulo}
          </div>
          <div style={{ fontSize: 13, color: "#334155", whiteSpace: "pre-wrap", lineHeight: 1.55 }}>{relatorio[s.chave]}</div>
        </div>
      ))}
    </div>
  );
}
