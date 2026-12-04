import { describe, expect, test } from "bun:test";
import { moverItem, porOrdem, proximaOrdem } from "../src/lib/crm/ordenarItens";

describe("moverItem", () => {
  test("sobe e desce um item", () => {
    expect(moverItem(["a", "b", "c"], 2, -1)).toEqual(["a", "c", "b"]);
    expect(moverItem(["a", "b", "c"], 0, 1)).toEqual(["b", "a", "c"]);
  });

  test("não faz nada nas pontas", () => {
    const itens = ["a", "b"];
    expect(moverItem(itens, 0, -1)).toBe(itens);
    expect(moverItem(itens, 1, 1)).toBe(itens);
  });
});

describe("porOrdem", () => {
  test("respeita a posição salva", () => {
    expect(porOrdem([{ ordem: 2 }, { ordem: 0 }, { ordem: 1 }]).map((i) => i.ordem)).toEqual([
      0, 1, 2,
    ]);
  });
});

describe("proximaOrdem", () => {
  test("item novo vai para o fim, mesmo com buracos na numeração", () => {
    expect(proximaOrdem([])).toBe(0);
    expect(proximaOrdem([{ ordem: 0 }, { ordem: 4 }])).toBe(5);
  });
});
