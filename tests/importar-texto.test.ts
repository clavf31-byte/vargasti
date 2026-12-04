import { describe, expect, test } from "bun:test";
import {
  montarImportacao,
  preencherVazios,
  temItemSemPreco,
  valoresNaLinha,
  type ItemExtraido,
} from "../src/lib/crm/importarTexto";

const item = (parcial: Partial<ItemExtraido> & { linha_original: string }): ItemExtraido => ({
  descricao: "Item",
  quantidade: 1,
  valor_total: null,
  tipo: "peca",
  kit: false,
  ...parcial,
});

const importar = (itens: ItemExtraido[], texto: string) =>
  montarImportacao({ abertura: "", fechamento: "", itens }, texto);

describe("valoresNaLinha", () => {
  test("lê os formatos usados nas anotações", () => {
    expect(valoresNaLinha("Caixa 20a R$75")).toEqual([75]);
    expect(valoresNaLinha("Kit c/ 225w R3200")).toEqual([3200]);
    expect(valoresNaLinha("Serviço R$ 1.475,50")).toEqual([1475.5]);
    expect(valoresNaLinha("Microfone FX2200 sem preço")).toEqual([]);
  });
});

describe("montarImportacao", () => {
  test("o valor escrito é o total da linha", () => {
    const linha = "04 Caixas acústicas R3200";
    const [r] = importar(
      [item({ linha_original: linha, quantidade: 4, valor_total: 3200 })],
      linha,
    ).itens;
    expect([r.quantidade, r.preco_unitario, r.subtotal]).toEqual([4, 800, 3200]);
  });

  test("kit entra como 1 unidade com aviso", () => {
    const linha = "04 Caixas + Mesa Kit R3200";
    const [r] = importar(
      [item({ linha_original: linha, quantidade: 4, valor_total: 3200, kit: true })],
      linha,
    ).itens;
    expect([r.quantidade, r.subtotal]).toEqual([1, 3200]);
    expect(r.avisos.join()).toContain("kit");
  });

  test("preço que não está no texto é descartado", () => {
    const linha = "01 Instalação do sistema";
    const [r] = importar(
      [item({ linha_original: linha, valor_total: 1475, tipo: "servico" })],
      linha,
    ).itens;
    expect([r.subtotal, r.sem_preco]).toEqual([0, true]);
  });

  test("avisa sobre número inventado na descrição e linha esquecida", () => {
    const texto = "01 Cabo R$290\n01 Maleta R$190";
    const r = importar(
      [item({ linha_original: "01 Cabo R$290", descricao: "Cabo de 100 m", valor_total: 290 })],
      texto,
    );
    expect(r.itens[0].avisos.join()).toContain("número");
    expect(r.naoImportadas).toEqual(["01 Maleta R$190"]);
  });

  test("zero à esquerda não conta como número novo", () => {
    const linha = "04 Caixa 2 Ativa Kit R3200";
    const [r] = importar(
      [item({ linha_original: linha, descricao: "Kit com 4 caixas, 2 ativas", kit: true })],
      linha,
    ).itens;
    expect(r.avisos.join()).not.toContain("número");
  });

  test("equipamentos vêm antes dos serviços", () => {
    const r = importar(
      [item({ linha_original: "Instalação", tipo: "servico" }), item({ linha_original: "Cabo" })],
      "Instalação\nCabo",
    );
    expect(r.itens.map((i) => i.tipo)).toEqual(["peca", "servico"]);
  });
});

describe("regras do formulário", () => {
  test("bloqueia só o item importado que continua sem preço", () => {
    expect(temItemSemPreco([{ sem_preco: true, preco_unitario: 0 }])).toBe(true);
    expect(temItemSemPreco([{ sem_preco: true, preco_unitario: 90 }, { preco_unitario: 0 }])).toBe(
      false,
    );
  });

  test("não sobrescreve o que já foi digitado", () => {
    const r = preencherVazios(
      { descricao: "Minha", observacoes: " " },
      { abertura: "A", fechamento: "F" },
    );
    expect(r).toEqual({ descricao: "Minha", observacoes: "F" });
  });
});
