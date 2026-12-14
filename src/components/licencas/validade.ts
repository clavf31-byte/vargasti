import type { Licenca } from "@/lib/api/licencas.functions";

/** Com quantos dias de antecedência a tela avisa que a licença vai vencer. */
export const DIAS_DE_AVISO = 15;

export const diasRestantes = (l: Licenca) =>
  l.valid_until ? Math.floor((new Date(l.valid_until).getTime() - Date.now()) / 86_400_000) : null;

export const venceLogo = (l: Licenca) => {
  const dias = diasRestantes(l);
  return l.status === "active" && !l.expired && dias !== null && dias <= DIAS_DE_AVISO;
};

export function validade(l: Licenca) {
  if (l.valid_until) return new Date(l.valid_until).toLocaleDateString("pt-BR");
  return l.plan === "internal" ? "não vence" : "—";
}

/** Validade mostrada por cliente: a vencida ou a que vence primeiro entre os computadores dele. */
export function validadeDoCliente(licencas: Licenca[]): [string, string] {
  const ativas = licencas.filter((l) => l.status === "active");
  const vencida = ativas.find((l) => l.expired);
  if (vencida) return [`vencida · ${validade(vencida)}`, "text-destructive"];
  const [proxima] = ativas
    .filter((l) => l.valid_until)
    .sort((a, b) => String(a.valid_until).localeCompare(String(b.valid_until)));
  if (!proxima) {
    return [ativas.some((l) => l.plan === "internal") ? "não vence" : "—", "text-muted-foreground"];
  }
  if (!venceLogo(proxima)) return [validade(proxima), ""];
  const dias = diasRestantes(proxima);
  const falta = dias === 0 ? "vence hoje" : `${dias} dia(s)`;
  return [`${validade(proxima)} · ${falta}`, "text-warning"];
}
