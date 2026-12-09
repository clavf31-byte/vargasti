import { describe, expect, test } from "bun:test";
import { tituloSite } from "../src/lib/titulo";

describe("tituloSite", () => {
  test("sobe as iniciais e mantém as palavras miúdas", () => {
    expect(tituloSite("Escolha o que você precisa")).toBe("Escolha o que Você Precisa");
    expect(tituloSite("Da ideia ao ar, e depois também")).toBe("Da Ideia ao Ar, e Depois Também");
  });

  test("a primeira palavra sempre sobe, mesmo miúda ou depois de número", () => {
    expect(tituloSite("como as coisas se fazem.")).toBe("Como as Coisas se Fazem.");
    expect(tituloSite("4. Segue com a gente")).toBe("4. Segue com a Gente");
  });

  test("respeita acentos, aspas e siglas", () => {
    expect(tituloSite("Do “só ele sabe” para o “está registrado”")).toBe("Do “Só Ele Sabe” para o “Está Registrado”");
    expect(tituloSite("Sua TI funcionando,")).toBe("Sua TI Funcionando,");
    expect(tituloSite("Equipamentos revisados à venda")).toBe("Equipamentos Revisados à Venda");
  });
});
