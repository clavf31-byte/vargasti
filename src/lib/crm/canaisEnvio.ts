export type Canal = "whatsapp" | "email" | "sms";

interface Destino {
  telefone?: string | null;
  email?: string | null;
  mensagem: string;
  assunto: string;
}

/** Só os dígitos do telefone, com o 55 do Brasil na frente quando faltar. */
export function telefoneComDdi(telefone?: string | null): string {
  const digitos = (telefone ?? "").replace(/\D/g, "");
  if (!digitos) return "";
  return digitos.startsWith("55") ? digitos : `55${digitos}`;
}

/** Endereço que abre o aplicativo do canal já com a mensagem pronta. */
export function urlDoCanal(canal: Canal, destino: Destino): string {
  const texto = encodeURIComponent(destino.mensagem);
  if (canal === "whatsapp")
    return `https://wa.me/${telefoneComDdi(destino.telefone)}?text=${texto}`;
  if (canal === "sms") return `sms:${(destino.telefone ?? "").replace(/\D/g, "")}?body=${texto}`;
  const assunto = encodeURIComponent(destino.assunto);
  return `mailto:${destino.email ?? ""}?subject=${assunto}&body=${texto}`;
}
