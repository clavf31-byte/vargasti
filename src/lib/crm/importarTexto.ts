export interface ItemExtraido {
  linha_original: string;
  descricao: string;
  quantidade: number;
  valor_total: number | null;
  tipo: "servico" | "peca";
  kit: boolean;
}

export interface TextoExtraido {
  abertura: string;
  fechamento: string;
  itens: ItemExtraido[];
}

export interface ItemImportado {
  descricao: string;
  quantidade: number;
  preco_unitario: number;
  subtotal: number;
  tipo: "servico" | "peca";
  linha_original: string;
  avisos: string[];
  sem_preco: boolean;
}

const compactar = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();
const centavos = (n: number) => Math.round(n * 100) / 100;

/** Valores escritos com "R" ou "R$" na linha, no formato brasileiro. */
export function valoresNaLinha(linha: string): number[] {
  return [...linha.matchAll(/\bR\$?\s*(\d+(?:[.,]\d+)*)/gi)].map(([, bruto]) => {
    const temMilhar = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(bruto);
    return Number((temMilhar ? bruto.replace(/\./g, "") : bruto).replace(",", "."));
  });
}

function temNumeroNovo(descricao: string, linha: string): boolean {
  // Compara pelo valor: "04" na anotação é o mesmo número que "4" na descrição.
  const numeros = (s: string) => (s.match(/\d+/g) ?? []).map(Number);
  const originais = new Set(numeros(linha));
  return numeros(descricao).some((n) => !originais.has(n));
}

// A IA só interpreta; o preço só vale se estiver escrito na linha colada.
function montarItem(item: ItemExtraido, texto: string): ItemImportado {
  const avisos: string[] = [];
  const linhaConfere = compactar(texto).includes(compactar(item.linha_original));
  const confirmado =
    linhaConfere &&
    item.valor_total !== null &&
    valoresNaLinha(item.linha_original).includes(item.valor_total);
  const total = confirmado ? (item.valor_total as number) : 0;
  const quantidade = item.kit || !(item.quantidade > 0) ? 1 : item.quantidade;

  if (!linhaConfere) avisos.push("Não encontrei esta linha no texto colado. Confira o item.");
  if (item.kit) avisos.push("Identificado como kit: quantidade 1, valor pelo conjunto.");
  if (!confirmado) avisos.push("Sem preço confirmado no texto. Preencha o valor.");
  if (temNumeroNovo(item.descricao, item.linha_original)) {
    avisos.push("A descrição tem um número que não está na linha original.");
  }

  return {
    descricao: item.descricao.trim(),
    quantidade,
    preco_unitario: centavos(total / quantidade),
    subtotal: total,
    tipo: item.tipo,
    linha_original: item.linha_original,
    avisos,
    sem_preco: !confirmado,
  };
}

export function montarImportacao(extraido: TextoExtraido, texto: string) {
  const itens = extraido.itens.map((item) => montarItem(item, texto));
  // Equipamentos primeiro, serviços depois.
  itens.sort((a, b) => Number(a.tipo === "servico") - Number(b.tipo === "servico"));

  const usadas = extraido.itens.map((i) => compactar(i.linha_original));
  const naoImportadas = texto
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => valoresNaLinha(l).length > 0)
    .filter((l) => !usadas.some((u) => u.includes(compactar(l)) || compactar(l).includes(u)));

  return {
    abertura: extraido.abertura.trim(),
    fechamento: extraido.fechamento.trim(),
    itens,
    naoImportadas,
  };
}

export function temItemSemPreco(itens: Array<{ sem_preco?: boolean; preco_unitario: number }>) {
  return itens.some((i) => i.sem_preco && !i.preco_unitario);
}

// Textos gerados só preenchem campos ainda vazios.
export function preencherVazios<T extends { descricao: string; observacoes: string }>(
  campos: T,
  gerado: { abertura: string; fechamento: string },
): T {
  return {
    ...campos,
    descricao: campos.descricao.trim() ? campos.descricao : gerado.abertura,
    observacoes: campos.observacoes.trim() ? campos.observacoes : gerado.fechamento,
  };
}
