interface ItemSomavel {
  tipo?: string | null;
  subtotal?: number | null;
}

export interface Secao<T> {
  titulo: string | null;
  rotuloResumo: string;
  itens: T[];
  subtotal: number;
}

const somar = (itens: ItemSomavel[]) => itens.reduce((s, i) => s + (i.subtotal || 0), 0);

function secao<T extends ItemSomavel>(
  titulo: string | null,
  rotuloResumo: string,
  itens: T[],
): Secao<T> {
  return { titulo, rotuloResumo, itens, subtotal: somar(itens) };
}

/** Separa equipamentos e serviços quando o orçamento tem os dois; senão, uma lista só. */
export function secoesDeItens<T extends ItemSomavel>(itens: T[]): Secao<T>[] {
  const servicos = itens.filter((i) => i.tipo === "servico");
  const equipamentos = itens.filter((i) => i.tipo !== "servico");
  if (servicos.length === 0 || equipamentos.length === 0) {
    return [secao(null, "Subtotal", itens)];
  }
  return [
    secao("1. Equipamentos e materiais", "Equipamentos e materiais", equipamentos),
    secao("2. Serviços técnicos", "Mão de obra e serviços", servicos),
  ];
}

/** Linhas que antecedem o total. Fica vazio quando o total já diz tudo. */
export function linhasResumo(secoes: Secao<ItemSomavel>[], desconto = 0, impostos = 0) {
  const temAjuste = desconto > 0 || impostos > 0;
  const linhas =
    secoes.length > 1 || temAjuste
      ? secoes.map((s) => ({ rotulo: s.rotuloResumo, valor: s.subtotal }))
      : [];
  if (desconto > 0) linhas.push({ rotulo: "Desconto", valor: -desconto });
  if (impostos > 0) linhas.push({ rotulo: "Impostos", valor: impostos });
  return linhas;
}
