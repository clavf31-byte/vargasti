import { describe, expect, test } from "bun:test";
import { valorPorExtenso } from "../src/lib/crm/valorPorExtenso";

describe("valorPorExtenso", () => {
  test("valores simples", () => {
    expect(valorPorExtenso(0)).toBe("zero reais");
    expect(valorPorExtenso(1)).toBe("um real");
    expect(valorPorExtenso(2)).toBe("dois reais");
    expect(valorPorExtenso(15)).toBe("quinze reais");
    expect(valorPorExtenso(21)).toBe("vinte e um reais");
    expect(valorPorExtenso(100)).toBe("cem reais");
    expect(valorPorExtenso(101)).toBe("cento e um reais");
    expect(valorPorExtenso(900)).toBe("novecentos reais");
  });

  test("com centavos", () => {
    expect(valorPorExtenso(0.01)).toBe("um centavo");
    expect(valorPorExtenso(0.5)).toBe("cinquenta centavos");
    expect(valorPorExtenso(900.5)).toBe("novecentos reais e cinquenta centavos");
    expect(valorPorExtenso(1.01)).toBe("um real e um centavo");
  });

  test("milhares e milhões", () => {
    expect(valorPorExtenso(1000)).toBe("mil reais");
    expect(valorPorExtenso(1250)).toBe("mil duzentos e cinquenta reais");
    expect(valorPorExtenso(2000)).toBe("dois mil reais");
    expect(valorPorExtenso(2100)).toBe("dois mil e cem reais");
    expect(valorPorExtenso(6228)).toBe("seis mil duzentos e vinte e oito reais");
    expect(valorPorExtenso(10001)).toBe("dez mil e um reais");
    expect(valorPorExtenso(1_000_000)).toBe("um milhão de reais");
  });

  test("arredonda centavos de ponto flutuante", () => {
    expect(valorPorExtenso(0.1 + 0.2)).toBe("trinta centavos");
  });
});
