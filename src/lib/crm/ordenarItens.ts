/** Troca o item de lugar com o vizinho. Fora dos limites, devolve a mesma lista. */
export function moverItem<T>(itens: T[], indice: number, passo: -1 | 1): T[] {
  const destino = indice + passo;
  if (!itens[indice] || !itens[destino]) return itens;
  const nova = [...itens];
  [nova[indice], nova[destino]] = [nova[destino], nova[indice]];
  return nova;
}

/** Posição para um item novo entrar no fim da lista. */
export function proximaOrdem(itens: { ordem?: number | null }[]): number {
  return Math.max(-1, ...itens.map((i) => i.ordem ?? 0)) + 1;
}

/** Ordena pela posição salva, para quando a consulta não garante a ordem. */
export function porOrdem<T extends { ordem?: number | null }>(itens: T[]): T[] {
  return [...itens].sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
}
