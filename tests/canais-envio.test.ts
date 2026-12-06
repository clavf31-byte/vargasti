import { describe, expect, test } from "bun:test";
import { telefoneComDdi, urlDoCanal } from "../src/lib/crm/canaisEnvio";

const base = { mensagem: "Olá, tudo bem?", assunto: "Orçamento 1" };

describe("telefoneComDdi", () => {
  test("limpa a máscara e acrescenta o 55 uma vez só", () => {
    expect(telefoneComDdi("(11) 99999-0000")).toBe("5511999990000");
    expect(telefoneComDdi("+55 11 99999-0000")).toBe("5511999990000");
    expect(telefoneComDdi("")).toBe("");
  });
});

describe("urlDoCanal", () => {
  test("WhatsApp leva telefone e mensagem codificada", () => {
    expect(urlDoCanal("whatsapp", { ...base, telefone: "11 99999-0000" })).toBe(
      "https://wa.me/5511999990000?text=Ol%C3%A1%2C%20tudo%20bem%3F",
    );
  });

  test("SMS e e-mail usam o destino certo", () => {
    expect(urlDoCanal("sms", { ...base, telefone: "(11) 99999-0000" })).toStartWith(
      "sms:11999990000?body=",
    );
    expect(urlDoCanal("email", { ...base, email: "a@b.com" })).toBe(
      "mailto:a@b.com?subject=Or%C3%A7amento%201&body=Ol%C3%A1%2C%20tudo%20bem%3F",
    );
  });
});
