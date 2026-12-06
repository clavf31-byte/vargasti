const UNIDADES = ["", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
const DEZENAS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
const CENTENAS = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];

function ate999(n: number): string {
  if (n === 100) return "cem";
  const c = Math.floor(n / 100);
  const resto = n % 100;
  const partes: string[] = [];
  if (c) partes.push(CENTENAS[c]);
  if (resto < 20) {
    if (resto) partes.push(UNIDADES[resto]);
  } else {
    const d = DEZENAS[Math.floor(resto / 10)];
    const u = UNIDADES[resto % 10];
    partes.push(u ? `${d} e ${u}` : d);
  }
  return partes.join(" e ");
}

const ESCALAS = [
  { valor: 1_000_000, singular: "milhão", plural: "milhões" },
  { valor: 1_000, singular: "mil", plural: "mil" },
];

function grupo(escala: (typeof ESCALAS)[number], q: number) {
  if (escala.valor === 1_000 && q === 1) return "mil";
  const nome = q === 1 ? escala.singular : escala.plural;
  return `${ate999(q)} ${nome}`;
}

function inteiroPorExtenso(n: number): string {
  if (n === 0) return "zero";
  const partes: string[] = [];
  let resto = n;
  for (const e of ESCALAS) {
    const q = Math.floor(resto / e.valor);
    resto %= e.valor;
    if (!q) continue;
    partes.push(grupo(e, q));
  }
  if (resto) partes.push(ate999(resto));
  // "e" antes do último grupo só quando ele é menor que 100 ou centena exata
  return partes.reduce((txt, p, i) => {
    if (i === 0) return p;
    const ultima = i === partes.length - 1;
    const liga = ultima && (resto < 100 || resto % 100 === 0) ? " e " : " ";
    return `${txt}${liga}${p}`;
  }, "");
}

function nomeCentavos(centavos: number) {
  return centavos === 1 ? "centavo" : "centavos";
}

function nomeMoeda(reais: number) {
  if (reais === 1) return "real";
  return reais % 1_000_000 === 0 ? "de reais" : "reais";
}

/** Ex.: 1250.5 -> "mil duzentos e cinquenta reais e cinquenta centavos". */
export function valorPorExtenso(valor: number): string {
  const centavosTotal = Math.round(valor * 100);
  const reais = Math.floor(centavosTotal / 100);
  const centavos = centavosTotal % 100;
  const txtReais = reais ? `${inteiroPorExtenso(reais)} ${nomeMoeda(reais)}` : "";
  const txtCent = centavos ? `${inteiroPorExtenso(centavos)} ${nomeCentavos(centavos)}` : "";
  if (txtReais && txtCent) return `${txtReais} e ${txtCent}`;
  return txtReais || txtCent || "zero reais";
}
