import { jsPDF } from "jspdf";
import { linhasResumo, secoesDeItens, type Secao } from "./crm/secoesOrcamento";

interface OrcamentoItem {
  descricao: string;
  quantidade: number;
  preco_unitario: number;
  subtotal: number;
  categoria?: string;
  tipo?: "servico" | "peca";
  tarefas?: Array<{ descricao: string }>;
}

interface OrcamentoPDF {
  numero: string;
  cliente_nome: string;
  cliente_telefone?: string;
  cliente_endereco?: string;
  data_criacao: string;
  data_vencimento?: string;
  itens: OrcamentoItem[];
  total: number;
  status: string;
  desconto?: number;
  impostos?: number;
  descricao?: string | null;
  observacoes?: string;
  approval_url?: string;
}

export const EMPRESA = {
  nome: "VargasTI",
  responsavel: "Cláudio Vargas",
  cidade: "Porto Alegre - RS",
  telefone: "(51) 99880-8343",
  email: "suporte.vargasti@gmail.com",
  cnpj: "63.790.122/0001-49",
};

const C = {
  primary:   [11, 208, 215] as [number, number, number],
  dark:      [20, 30, 48]   as [number, number, number],
  gray:      [100, 116, 139] as [number, number, number],
  lightGray: [248, 250, 252] as [number, number, number],
  border:    [226, 232, 240] as [number, number, number],
  white:     [255, 255, 255] as [number, number, number],
  green:     [34, 197, 94]  as [number, number, number],
  red:       [239, 68, 68]  as [number, number, number],
};

function addPageIfNeeded(doc: jsPDF, y: number, needed: number, margin: number): number {
  if (y + needed > doc.internal.pageSize.getHeight() - 20) {
    doc.addPage();
    return margin;
  }
  return y;
}

const reais = (v: number) =>
  `${v < 0 ? "- " : ""}R$ ${Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function margens(doc: jsPDF) {
  const ml = 14;
  const mr = doc.internal.pageSize.getWidth() - ml;
  return { ml, mr, cw: mr - ml };
}

function colunas(doc: jsPDF) {
  const { ml, cw } = margens(doc);
  const desc = cw * 0.46;
  return {
    desc: ml,
    descW: desc,
    qty: ml + desc,
    unit: ml + desc + cw * 0.11,
    fim: ml + cw,
  };
}

function desenharDescricao(doc: jsPDF, texto: string | null | undefined, y: number) {
  if (!texto?.trim()) return y;
  const { ml, cw } = margens(doc);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  for (const linha of doc.splitTextToSize(texto.trim(), cw) as string[]) {
    y = addPageIfNeeded(doc, y, 5, ml);
    doc.setTextColor(...C.gray);
    doc.text(linha, ml, y);
    y += 4.5;
  }
  return y + 5;
}

function desenharCabecalho(doc: jsPDF, titulo: string | null, y: number) {
  const { ml, cw } = margens(doc);
  const col = colunas(doc);
  y = addPageIfNeeded(doc, y, 30, ml);
  if (titulo) {
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...C.dark);
    doc.text(titulo, ml, y + 3);
    y += 6;
  }
  doc.setFillColor(...C.dark);
  doc.rect(ml, y, cw, 9, "F");
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.white);
  doc.text("DESCRIÇÃO", col.desc + 3, y + 6);
  doc.text("QTD", col.qty + 2, y + 6);
  doc.text("PREÇO UNIT.", col.unit + 2, y + 6);
  doc.text("SUBTOTAL", col.fim - 2, y + 6, { align: "right" });
  return y + 9;
}

function tarefasDoServico(item: OrcamentoItem) {
  return item.tipo === "servico" ? (item.tarefas ?? []) : [];
}

function desenharTarefas(doc: jsPDF, item: OrcamentoItem, y: number) {
  const tarefas = tarefasDoServico(item);
  if (tarefas.length === 0) return;
  const x = colunas(doc).desc;
  doc.setFontSize(7);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.primary);
  doc.text("Tarefas incluídas:", x + 3, y);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C.gray);
  tarefas.forEach((t, i) => doc.text(`• ${t.descricao}`, x + 5, y + 3 + i * 4));
}

function desenharItem(doc: jsPDF, item: OrcamentoItem, y: number, sombra: boolean) {
  const { ml, mr, cw } = margens(doc);
  const col = colunas(doc);
  doc.setFontSize(8);
  const linhas = doc.splitTextToSize(item.descricao, col.descW - 6) as string[];
  const tarefas = tarefasDoServico(item).length;
  const altura = Math.max(9, linhas.length * 4.8 + 4) + (tarefas ? 2 + tarefas * 4 : 0);
  y = addPageIfNeeded(doc, y, altura + 2, ml);
  if (sombra) {
    doc.setFillColor(...C.lightGray);
    doc.rect(ml, y, cw, altura, "F");
  }
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C.dark);
  doc.text(linhas, col.desc + 3, y + 5.5);
  doc.text(String(item.quantidade), col.qty + 2, y + 5.5);
  doc.text(reais(item.preco_unitario), col.unit + 2, y + 5.5);
  doc.setFont("helvetica", "bold");
  doc.text(reais(item.subtotal), col.fim - 2, y + 5.5, { align: "right" });
  desenharTarefas(doc, item, y + linhas.length * 4.8 + 4);
  doc.setDrawColor(...C.border);
  doc.line(ml, y + altura, mr, y + altura);
  return y + altura;
}

function desenharSecoes(doc: jsPDF, secoes: Secao<OrcamentoItem>[], y: number) {
  for (const secao of secoes) {
    y = desenharCabecalho(doc, secao.titulo, y);
    secao.itens.forEach((item, i) => {
      y = desenharItem(doc, item, y, i % 2 === 1);
    });
    y += 6;
  }
  return y;
}

function desenharTotais(doc: jsPDF, orcamento: OrcamentoPDF, secoes: Secao<OrcamentoItem>[], y: number) {
  const { ml, mr, cw } = margens(doc);
  const x = ml + cw * 0.45;
  const linhas = linhasResumo(secoes, orcamento.desconto, orcamento.impostos);
  y = addPageIfNeeded(doc, y, linhas.length * 6 + 24, ml);
  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  for (const linha of linhas) {
    doc.setTextColor(...(linha.valor < 0 ? C.red : C.gray));
    doc.text(`${linha.rotulo}:`, x, y);
    doc.text(reais(linha.valor), mr, y, { align: "right" });
    y += 6;
  }
  y += 2;
  doc.setFillColor(...C.dark);
  doc.roundedRect(x - 4, y - 2, mr - x + 6, 12, 2, 2, "F");
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(200, 220, 225);
  doc.text(secoes.length > 1 ? "INVESTIMENTO TOTAL" : "TOTAL", x, y + 6);
  doc.setTextColor(...C.primary);
  doc.text(reais(orcamento.total), mr - 1, y + 6, { align: "right" });
  return y + 20;
}

export function gerarPDFOrcamento(orcamento: OrcamentoPDF) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const ml = 14;
  const mr = W - ml;
  const cw = mr - ml;

  let y = 0;

  // ── HEADER BAR ──────────────────────────────────────────────────────────────
  doc.setFillColor(...C.dark);
  doc.rect(0, 0, W, 28, "F");

  // Accent stripe
  doc.setFillColor(...C.primary);
  doc.rect(0, 24, W, 4, "F");

  // Company name
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.primary);
  doc.text(EMPRESA.nome, ml + 2, 15);

  // Company details (right)
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 200, 210);
  doc.text(EMPRESA.email, mr - 2, 10, { align: "right" });
  doc.text(EMPRESA.telefone, mr - 2, 15, { align: "right" });
  doc.text(`CNPJ: ${EMPRESA.cnpj}`, mr - 2, 20, { align: "right" });

  y = 35;

  // ── DOCUMENT TITLE + META ────────────────────────────────────────────────────
  // Left: quotation number
  doc.setFontSize(17);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.dark);
  doc.text(`Orçamento #${orcamento.numero}`, ml, y + 6);

  // Status badge
  const statusLabel = {
    rascunho: "Rascunho",
    enviado:  "Enviado",
    aprovado: "Aprovado",
    rejeitado: "Rejeitado",
  }[orcamento.status] || orcamento.status;

  const statusColor = {
    rascunho:  C.gray,
    enviado:   C.primary,
    aprovado:  C.green,
    rejeitado: C.red,
  }[orcamento.status] || C.gray;

  doc.setFillColor(...(statusColor as [number, number, number]));
  doc.roundedRect(mr - 28, y, 28, 8, 2, 2, "F");
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.white);
  doc.text(statusLabel.toUpperCase(), mr - 14, y + 5.5, { align: "center" });

  y += 14;

  // Dates row
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C.gray);
  doc.text(
    `Emitido em: ${new Date(orcamento.data_criacao).toLocaleDateString("pt-BR")}` +
    (orcamento.data_vencimento
      ? `     Válido até: ${new Date(orcamento.data_vencimento).toLocaleDateString("pt-BR")}`
      : ""),
    ml, y
  );

  y += 10;

  // ── CLIENT BOX ───────────────────────────────────────────────────────────────
  doc.setFillColor(...C.lightGray);
  doc.setDrawColor(...C.border);
  doc.roundedRect(ml, y, cw, 22, 2, 2, "FD");

  doc.setFontSize(7);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.primary);
  doc.text("CLIENTE", ml + 5, y + 6);

  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.dark);
  doc.text(orcamento.cliente_nome, ml + 5, y + 13);

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C.gray);
  const clientDetails = [orcamento.cliente_telefone, orcamento.cliente_endereco]
    .filter(Boolean)
    .join("   |   ");
  if (clientDetails) doc.text(clientDetails, ml + 5, y + 19);

  y += 28;

  // ── DESCRIÇÃO, ITENS E TOTAIS ────────────────────────────────────────────────
  y = desenharDescricao(doc, orcamento.descricao, y);
  const secoes = secoesDeItens(orcamento.itens);
  y = desenharSecoes(doc, secoes, y);
  y = desenharTotais(doc, orcamento, secoes, y);

  // ── OBSERVAÇÕES ──────────────────────────────────────────────────────────────
  if (orcamento.observacoes && orcamento.observacoes.trim()) {
    const linhas = doc.splitTextToSize(orcamento.observacoes.trim(), cw - 10);
    const altura = 12 + linhas.length * 4.5;
    y = addPageIfNeeded(doc, y, altura, ml);

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(...C.gray);
    doc.roundedRect(ml, y, cw, altura, 2, 2, "FD");

    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...C.dark);
    doc.text("Observações", ml + 5, y + 7);

    doc.setFontSize(8.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...C.gray);
    doc.text(linhas, ml + 5, y + 13);

    y += altura + 6;
  }

  // ── APPROVAL BOX ─────────────────────────────────────────────────────────────
  if (orcamento.approval_url) {
    y = addPageIfNeeded(doc, y, 28, ml);

    doc.setFillColor(236, 254, 255);
    doc.setDrawColor(...C.primary);
    doc.roundedRect(ml, y, cw, 26, 2, 2, "FD");

    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...C.dark);
    doc.text("Aprovacao Online", ml + 5, y + 8);

    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...C.gray);
    doc.text("Acesse o link para aprovar ou recusar este orcamento:", ml + 5, y + 14);

    doc.setTextColor(...C.primary);
    const urlDisplay = orcamento.approval_url.length > 70
      ? orcamento.approval_url.substring(0, 70) + "..."
      : orcamento.approval_url;
    doc.text(urlDisplay, ml + 5, y + 20);

    y += 32;
  }

  // ── SIGNATURE LINE ───────────────────────────────────────────────────────────
  y = addPageIfNeeded(doc, y, 22, ml);

  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C.dark);
  doc.text("Aceite do Cliente", ml, y);

  y += 10;
  doc.setDrawColor(...C.border);
  doc.line(ml, y, ml + 80, y);
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C.gray);
  doc.text("Assinatura / Data", ml, y + 4);

  // ── FOOTER ───────────────────────────────────────────────────────────────────
  const footerY = H - 8;
  doc.setDrawColor(...C.border);
  doc.line(ml, footerY - 4, mr, footerY - 4);

  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C.gray);
  doc.text(
    `${EMPRESA.nome}  |  ${EMPRESA.email}  |  ${EMPRESA.telefone}  |  CNPJ: ${EMPRESA.cnpj}`,
    W / 2, footerY,
    { align: "center" }
  );

  return doc;
}

export function baixarPDFOrcamento(orcamento: OrcamentoPDF) {
  const doc = gerarPDFOrcamento(orcamento);
  const date = new Date().toISOString().split("T")[0];
  doc.save(`VargasTI_Orcamento-${orcamento.numero}_${date}.pdf`);
}
