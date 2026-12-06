export const SECOES_RELATORIO = [
  { chave: "diagnostico", titulo: "Diagnóstico", dica: "O que causou o problema, em linguagem simples." },
  { chave: "correcoes", titulo: "Correções realizadas", dica: "O que foi feito, um item por linha." },
  { chave: "configuracoes", titulo: "Configurações solicitadas", dica: "O que o cliente pediu para ajustar." },
  { chave: "testes", titulo: "Testes e análises", dica: "Testes de estabilidade e desempenho e o que foi encontrado." },
  { chave: "situacao_atual", titulo: "Situação atual", dica: "Em que ponto está e o que falta para a entrega." },
] as const;

export type ChaveSecao = (typeof SECOES_RELATORIO)[number]["chave"];
export type RelatorioCampos = Record<ChaveSecao, string>;

export const RELATORIO_VAZIO: RelatorioCampos = {
  diagnostico: "",
  correcoes: "",
  configuracoes: "",
  testes: "",
  situacao_atual: "",
};

export function primeiroNome(nome?: string | null) {
  return (nome ?? "").trim().split(/\s+/)[0] ?? "";
}

export function secoesPreenchidas(r: Partial<RelatorioCampos>) {
  return SECOES_RELATORIO.filter((s) => (r[s.chave] ?? "").trim() !== "");
}

interface OpcoesTexto {
  nomeCliente?: string | null;
  assinatura?: string;
}

/** Texto limpo para WhatsApp/e-mail: sem negrito nem símbolos, títulos numerados. */
export function relatorioComoTexto(r: Partial<RelatorioCampos>, opcoes: OpcoesTexto = {}) {
  const nome = primeiroNome(opcoes.nomeCliente);
  const abertura = nome ? `Olá, ${nome}! Tudo bem?` : "Olá! Tudo bem?";
  const blocos = secoesPreenchidas(r).map((s, i) => `${i + 1}. ${s.titulo}\n${(r[s.chave] ?? "").trim()}`);
  const assinatura = opcoes.assinatura?.trim() || "VargasTI";
  return [
    abertura,
    "Segue um relatório sobre o serviço realizado no seu equipamento.",
    ...blocos,
    `Atenciosamente,\n${assinatura}`,
  ].join("\n\n");
}
