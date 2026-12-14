import { describe, expect, test } from "bun:test";
import type { Licenca } from "@/lib/api/licencas.functions";
import { validadeDoCliente } from "./validade";

const em = (dias: number) => new Date(Date.now() + dias * 86_400_000 + 3_600_000).toISOString();
const licenca = (dados: Partial<Licenca>) =>
  ({ status: "active", expired: false, plan: "monthly", valid_until: null, ...dados }) as Licenca;

describe("validade por cliente", () => {
  test("mostra a que vence primeiro e avisa a partir de 15 dias", () => {
    const [texto, cor] = validadeDoCliente([
      licenca({ valid_until: em(40) }),
      licenca({ valid_until: em(13) }),
    ]);
    expect(texto).toContain("13 dia(s)");
    expect(cor).toBe("text-warning");
  });

  test("uma vencida tem prioridade sobre as demais", () => {
    const [texto, cor] = validadeDoCliente([
      licenca({ valid_until: em(5) }),
      licenca({ valid_until: em(-2), expired: true }),
    ]);
    expect(texto).toStartWith("vencida");
    expect(cor).toBe("text-destructive");
  });

  test("licença interna não vence e bloqueada não conta", () => {
    expect(validadeDoCliente([licenca({ plan: "internal" })])[0]).toBe("não vence");
    expect(validadeDoCliente([licenca({ status: "blocked", valid_until: em(3) })])[0]).toBe("—");
  });
});
