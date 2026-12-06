import { describe, expect, test } from "bun:test";
import { primeiroNome, relatorioComoTexto, secoesPreenchidas } from "../src/lib/crm/relatorioServico";

describe("primeiroNome", () => {
  test("pega só o primeiro nome e aceita vazio", () => {
    expect(primeiroNome("  Maria Souza ")).toBe("Maria");
    expect(primeiroNome("")).toBe("");
    expect(primeiroNome(null)).toBe("");
  });
});

describe("secoesPreenchidas", () => {
  test("ignora seções vazias ou só com espaços", () => {
    const r = { diagnostico: "SSD em MBR", correcoes: "   ", testes: "OCCT ok" };
    expect(secoesPreenchidas(r).map((s) => s.chave)).toEqual(["diagnostico", "testes"]);
  });
});

describe("relatorioComoTexto", () => {
  test("numera só as seções preenchidas, sem negrito e com assinatura", () => {
    const texto = relatorioComoTexto(
      { diagnostico: "SSD em MBR.", testes: "Teste de memória sem erros." },
      { nomeCliente: "Maria Souza", assinatura: "Cláudio Vargas\nVargasTI" },
    );
    expect(texto).toBe(
      [
        "Olá, Maria! Tudo bem?",
        "Segue um relatório sobre o serviço realizado no seu equipamento.",
        "1. Diagnóstico\nSSD em MBR.",
        "2. Testes e análises\nTeste de memória sem erros.",
        "Atenciosamente,\nCláudio Vargas\nVargasTI",
      ].join("\n\n"),
    );
    expect(texto).not.toContain("**");
    expect(texto).not.toContain("##");
  });

  test("sem nome nem assinatura usa saudação e assinatura padrão", () => {
    const texto = relatorioComoTexto({ situacao_atual: "Em teste." });
    expect(texto.startsWith("Olá! Tudo bem?")).toBe(true);
    expect(texto.endsWith("Atenciosamente,\nVargasTI")).toBe(true);
  });
});
