import type { CSSProperties } from "react";
import { linhasResumo, secoesDeItens, type Secao } from "@/lib/crm/secoesOrcamento";

export interface ItemAprovacao {
  descricao: string;
  quantidade: number;
  preco_unitario: number;
  subtotal: number;
  tipo?: string | null;
  tarefas?: unknown;
}

interface Props {
  itens: ItemAprovacao[];
  total: number;
  desconto?: number;
  impostos?: number;
  observacoes?: string | null;
}

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const titulo: CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.1em",
  color: "#64748b",
  marginBottom: 12,
};
const cabecalho: CSSProperties = {
  padding: "8px 12px",
  fontSize: 10,
  fontWeight: 700,
  textTransform: "uppercase",
  color: "#64748b",
  textAlign: "right",
};
const celula: CSSProperties = { padding: 12, fontSize: 14, color: "#64748b", textAlign: "right" };
const nome: CSSProperties = { ...celula, textAlign: "left", color: "#1a2332", fontWeight: 500 };
const valor: CSSProperties = { ...celula, color: "#1a2332", fontWeight: 600, whiteSpace: "nowrap" };
const linha: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: 12,
  fontSize: 13,
  color: "#64748b",
  padding: "4px 0",
};

function Tarefas({ tarefas }: { tarefas: unknown }) {
  if (!Array.isArray(tarefas) || tarefas.length === 0) return null;
  return (
    <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 12, fontWeight: 400 }}>
      {tarefas.map((t, i) => (
        <li key={i}>{String(t)}</li>
      ))}
    </ul>
  );
}

function Tabela({ secao }: { secao: Secao<ItemAprovacao> }) {
  return (
    <div style={{ marginBottom: 24, overflowX: "auto" }}>
      <div style={titulo}>{secao.titulo ?? "Itens do orçamento"}</div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e8edf2" }}>
            <th style={{ ...cabecalho, textAlign: "left" }}>Descrição</th>
            <th style={cabecalho}>Qtd</th>
            <th style={cabecalho}>Unitário</th>
            <th style={cabecalho}>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {secao.itens.map((item, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
              <td style={nome}>
                {item.descricao}
                <Tarefas tarefas={item.tarefas} />
              </td>
              <td style={celula}>{item.quantidade}</td>
              <td style={celula}>{brl(item.preco_unitario || 0)}</td>
              <td style={valor}>{brl(item.subtotal || 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AprovacaoItens({ itens, total, desconto, impostos, observacoes }: Props) {
  const secoes = secoesDeItens(itens);
  const separado = secoes.length > 1;
  return (
    <>
      {itens.length > 0 && secoes.map((s) => <Tabela key={s.rotuloResumo} secao={s} />)}

      {separado && <div style={titulo}>3. Resumo do investimento</div>}
      <div
        style={{ background: "#f8fafc", borderRadius: 10, padding: "16px 18px", marginBottom: 24 }}
      >
        {linhasResumo(secoes, desconto, impostos).map((l) => (
          <div key={l.rotulo} style={linha}>
            <span>{l.rotulo}</span>
            <span>{brl(l.valor)}</span>
          </div>
        ))}
        <div style={{ ...linha, fontSize: 16, fontWeight: 700, color: "#0c2a3e", paddingTop: 8 }}>
          <span>{separado ? "Investimento total" : "Total"}</span>
          <span style={{ color: "#0e7490" }}>{brl(total)}</span>
        </div>
      </div>

      {observacoes && (
        <p
          style={{
            fontSize: 14,
            color: "#475569",
            lineHeight: 1.6,
            whiteSpace: "pre-wrap",
            margin: "0 0 28px",
          }}
        >
          {observacoes}
        </p>
      )}
    </>
  );
}
