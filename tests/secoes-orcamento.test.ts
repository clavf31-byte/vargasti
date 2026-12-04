import { describe, expect, test } from "bun:test";
import { linhasResumo, secoesDeItens } from "../src/lib/crm/secoesOrcamento";

const peca = { tipo: "peca", subtotal: 4324 };
const servico = { tipo: "servico", subtotal: 1475 };

describe("secoesDeItens", () => {
  test("separa equipamentos e serviços com subtotais", () => {
    expect(secoesDeItens([servico, peca]).map((s) => s.subtotal)).toEqual([4324, 1475]);
  });

  test("orçamento de um tipo só continua em lista única", () => {
    const secoes = secoesDeItens([peca, { subtotal: 10 }]);
    expect(secoes.length).toBe(1);
    expect(linhasResumo(secoes)).toEqual([]);
  });

  test("desconto e impostos entram no resumo", () => {
    expect(linhasResumo(secoesDeItens([peca]), 100, 20).map((l) => l.valor)).toEqual([
      4324, -100, 20,
    ]);
  });
});
