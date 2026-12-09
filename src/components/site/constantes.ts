export const SYSTEM_URL = "https://www.vargasti.com.br/login";
export const WHATSAPP_URL = "https://wa.me/5551998808343";
export const INSTAGRAM_URL = "https://www.instagram.com/suporte.vargasti";

export function whatsappCom(texto: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(texto)}`;
}

export const MENU = [
  { to: "/", label: "Início", hash: undefined },
  { to: "/suporte-ti", label: "Suporte de TI", hash: undefined },
  { to: "/computadores", label: "Computadores", hash: undefined },
  { to: "/sites-e-apps", label: "Sites e Apps", hash: undefined },
  { to: "/mapa-de-processos", label: "Mapa de Processos", hash: undefined },
  { to: "/", label: "Clientes", hash: "clientes" },
  { to: "/contato", label: "Contato", hash: undefined },
] as const;

export const CARTAO =
  "rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-white/[0.01] backdrop-blur-sm";
export const CONTAINER = "max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-10";
