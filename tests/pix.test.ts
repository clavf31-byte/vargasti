import { describe, expect, test } from "bun:test";
import { crc16, gerarPixCopiaECola, lerValor, textoPix } from "../src/lib/pix";

describe("pix copia e cola", () => {
  test("monta o código com o valor, a chave e o CRC no fim", () => {
    const codigo = gerarPixCopiaECola({
      chave: "63790122000149",
      valor: 450,
      nome: "VargasTI",
      cidade: "Porto Alegre",
      txid: "VTI12AB34CD",
    });
    expect(codigo.startsWith("000201010211")).toBe(true);
    expect(codigo).toContain("br.gov.bcb.pix0114" + "63790122000149");
    expect(codigo).toContain("5406450.00");
    expect(codigo).toContain("5908VARGASTI");
    expect(codigo).toContain("6012PORTO ALEGRE");
    expect(codigo).toContain("0511VTI12AB34CD");
    expect(codigo.slice(-8, -4)).toBe("6304");
  });

  test("CRC confere com o valor de referência do CRC16-CCITT", () => {
    expect(crc16("123456789")).toBe("29B1");
  });

  test("texto sem acento e dentro do limite", () => {
    expect(textoPix("São Paulo - Ação", 15)).toBe("SAO PAULO ACAO");
    expect(textoPix("a".repeat(40), 25).length).toBe(25);
  });

  test("lê valores digitados do jeito brasileiro", () => {
    expect(lerValor("1.250,50")).toBe(1250.5);
    expect(lerValor("450")).toBe(450);
    expect(lerValor("450,5")).toBe(450.5);
    expect(lerValor("abc")).toBe(0);
  });
});
