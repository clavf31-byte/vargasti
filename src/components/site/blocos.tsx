import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CARTAO, CONTAINER, whatsappCom } from "./constantes";

const CAIXA_ICONE =
  "grid place-items-center rounded-xl border border-cyan-400/25 bg-cyan-500/[0.07] text-cyan-300";

export function Secao({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-24">
      <div className={`${CONTAINER} py-10`}>{children}</div>
    </section>
  );
}

export function TituloSecao({ eyebrow, titulo, texto }: { eyebrow: string; titulo: string; texto?: string }) {
  return (
    <div className="text-center mb-9">
      <p className="text-[11px] font-bold tracking-[0.28em] text-cyan-300 uppercase mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{titulo}</h2>
      {texto && <p className="mt-3 text-slate-400 text-sm max-w-xl mx-auto">{texto}</p>}
    </div>
  );
}

export function Migalhas({ atual }: { atual: string }) {
  return (
    <div className={`${CONTAINER} pt-8 text-xs text-slate-400`}>
      <Link to="/" className="text-cyan-300 hover:underline">Início</Link> <span className="mx-1">›</span> {atual}
    </div>
  );
}

export function IconeCaixa({ icon: Icon, tamanho = 22 }: { icon: LucideIcon; tamanho?: number }) {
  return (
    <div className={`${CAIXA_ICONE} size-12`}>
      <Icon size={tamanho} strokeWidth={1.6} />
    </div>
  );
}

export function CartaoServico({ icon, titulo, texto, dica }: { icon: LucideIcon; titulo: string; texto: string; dica?: string }) {
  return (
    <div className={`${CARTAO} p-5 hover:border-cyan-400/30 transition-colors`}>
      <IconeCaixa icon={icon} />
      <h3 className="mt-4 mb-1.5 text-base font-bold text-white">{titulo}</h3>
      <p className="text-[13px] text-slate-400 leading-relaxed">{texto}</p>
      {dica && <p className="mt-3 text-[11px] text-cyan-300/90">{dica}</p>}
    </div>
  );
}

export function BotaoWhats({ texto, mensagem, variante = "cheio" }: { texto: string; mensagem: string; variante?: "cheio" | "borda" }) {
  const base = "inline-flex items-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold transition hover:-translate-y-0.5";
  const estilo =
    variante === "cheio"
      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-[0_15px_40px_-12px_rgba(16,185,129,0.6)]"
      : "border border-emerald-400/40 bg-emerald-500/[0.05] text-emerald-300 hover:bg-emerald-500/[0.12]";
  return (
    <a href={whatsappCom(mensagem)} target="_blank" rel="noreferrer" className={`${base} ${estilo}`}>
      <MessageCircle size={16} /> {texto}
    </a>
  );
}

export function BotaoLink({ to, texto }: { to: string; texto: string }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 py-3.5 px-6 rounded-xl border border-cyan-400/40 bg-cyan-500/[0.05] text-sm font-semibold text-cyan-300 hover:bg-cyan-500/[0.12] transition"
    >
      {texto} <ArrowRight size={15} />
    </Link>
  );
}

export function Topo({ eyebrow, linhas, texto, children }: { eyebrow: string; linhas: [string, string]; texto: string; children?: ReactNode }) {
  return (
    <section className="relative">
      <div className={`${CONTAINER} pt-10 lg:pt-14 pb-6 space-y-6`}>
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.32em] text-cyan-300 uppercase">{eyebrow}</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] tracking-tight">
          <span className="text-white">{linhas[0]}</span>
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">{linhas[1]}</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">{texto}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaFinal({ id, titulo, texto, botao, mensagem }: { id?: string; titulo: string; texto: string; botao: string; mensagem: string }) {
  return (
    <Secao id={id}>
      <div className="rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/[0.09] to-emerald-500/[0.05] p-8 sm:p-10 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{titulo}</h2>
        <p className="mt-2 mb-6 text-slate-300 text-sm">{texto}</p>
        <BotaoWhats texto={botao} mensagem={mensagem} />
      </div>
    </Secao>
  );
}
