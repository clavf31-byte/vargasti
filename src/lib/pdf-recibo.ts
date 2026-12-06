import jsPDF from "jspdf";
import { EMPRESA } from "./pdf-generator";
import { valorPorExtenso } from "./crm/valorPorExtenso";

export interface ReciboPDF {
  numero: string;
  clienteNome: string;
  clienteDocumento?: string | null;
  valor: number;
  dataPagamento: string;
  metodo?: string | null;
  referencia?: string | null;
}

const ESCURO: [number, number, number] = [20, 30, 48];
const DESTAQUE: [number, number, number] = [11, 208, 215];
const CINZA: [number, number, number] = [100, 116, 139];

function reais(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Aceita "2026-12-06" ou data com hora, sem deslocar o dia por fuso. */
function dataDe(texto: string) {
  const dia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  return dia ? new Date(Number(dia[1]), Number(dia[2]) - 1, Number(dia[3])) : new Date(texto);
}

function dataLonga(texto: string) {
  return dataDe(texto).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

export function textoDoRecibo(r: ReciboPDF) {
  const quem = r.clienteDocumento ? `${r.clienteNome}, inscrito(a) sob o CPF/CNPJ ${r.clienteDocumento}` : r.clienteNome;
  const motivo = r.referencia ? `referente a ${r.referencia}` : "referente a serviços prestados";
  const forma = r.metodo ? `, pago via ${r.metodo}` : "";
  return `Recebi de ${quem}, a quantia de ${reais(r.valor)} (${valorPorExtenso(r.valor)}), ${motivo}${forma}, em ${dataLonga(r.dataPagamento)}. Pelo que dou plena e geral quitação do valor recebido.`;
}

function cabecalho(doc: jsPDF, largura: number) {
  doc.setFillColor(...ESCURO);
  doc.rect(0, 0, largura, 28, "F");
  doc.setFillColor(...DESTAQUE);
  doc.rect(0, 24, largura, 4, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...DESTAQUE);
  doc.text(EMPRESA.nome, 16, 15);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(180, 200, 210);
  doc.text(EMPRESA.email, largura - 16, 10, { align: "right" });
  doc.text(EMPRESA.telefone, largura - 16, 15, { align: "right" });
  doc.text(`CNPJ: ${EMPRESA.cnpj}`, largura - 16, 20, { align: "right" });
}

function titulo(doc: jsPDF, r: ReciboPDF, largura: number) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...ESCURO);
  doc.text("RECIBO", 16, 48);
  doc.setFontSize(9);
  doc.setTextColor(...CINZA);
  doc.text(`Nº ${r.numero}`, 16, 54);
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(...DESTAQUE);
  doc.roundedRect(largura - 76, 38, 60, 18, 2, 2, "FD");
  doc.setFontSize(8);
  doc.setTextColor(...CINZA);
  doc.text("VALOR", largura - 72, 44);
  doc.setFontSize(15);
  doc.setTextColor(...ESCURO);
  doc.text(reais(r.valor), largura - 72, 52);
}

function corpo(doc: jsPDF, r: ReciboPDF, largura: number) {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...ESCURO);
  const linhas = doc.splitTextToSize(textoDoRecibo(r), largura - 32);
  doc.text(linhas, 16, 74, { lineHeightFactor: 1.6 });
  return 74 + linhas.length * 7;
}

function assinatura(doc: jsPDF, r: ReciboPDF, y: number, largura: number) {
  doc.setFontSize(10);
  doc.setTextColor(...CINZA);
  doc.text(`${EMPRESA.cidade}, ${dataLonga(r.dataPagamento)}.`, 16, y);
  doc.setDrawColor(...ESCURO);
  doc.line(largura / 2 - 45, y + 28, largura / 2 + 45, y + 28);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...ESCURO);
  doc.text(EMPRESA.responsavel, largura / 2, y + 34, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...CINZA);
  doc.text(`${EMPRESA.nome} · CNPJ ${EMPRESA.cnpj}`, largura / 2, y + 39, { align: "center" });
}

export function gerarPDFRecibo(r: ReciboPDF) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const largura = doc.internal.pageSize.getWidth();
  cabecalho(doc, largura);
  titulo(doc, r, largura);
  const fim = corpo(doc, r, largura);
  assinatura(doc, r, fim + 14, largura);
  return doc;
}

export function baixarPDFRecibo(r: ReciboPDF) {
  gerarPDFRecibo(r).save(`Recibo-${r.numero}.pdf`);
}
