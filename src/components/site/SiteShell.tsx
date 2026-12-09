import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Menu, MessageCircle, User, X } from "lucide-react";
import vargastiLogo from "@/assets/vargasti-logo-clean.png.asset.json";
import { CONTAINER, INSTAGRAM_URL, MENU, SYSTEM_URL, WHATSAPP_URL } from "./constantes";

const LINK_MENU = "relative whitespace-nowrap text-sm font-medium transition-colors text-slate-300 hover:text-white";
const LINK_ATIVO = { className: "text-cyan-300 border-b-2 border-cyan-400 pb-1" };

function FundoGlobal() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(circle_at_85%_30%,rgba(16,185,129,0.10),transparent_55%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,0.10),transparent_60%)]" />
    </div>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <img src={vargastiLogo.url} alt="VargasTI" className="h-14 w-14 object-contain drop-shadow-[0_0_14px_rgba(34,211,238,0.45)]" />
      <div className="leading-tight">
        <div className="text-xl font-extrabold tracking-tight">
          <span className="text-white">Vargas</span>
          <span className="bg-gradient-to-r from-cyan-300 to-emerald-400 bg-clip-text text-transparent">TI</span>
        </div>
        <div className="text-[9px] tracking-[0.22em] text-cyan-300/70 uppercase">Soluções que conectam</div>
      </div>
    </Link>
  );
}

function ItemMenu({ item, aoClicar }: { item: (typeof MENU)[number]; aoClicar?: () => void }) {
  if (item.hash) {
    return (
      <Link to={item.to} hash={item.hash} onClick={aoClicar} className={LINK_MENU}>
        {item.label}
      </Link>
    );
  }
  return (
    <Link to={item.to} onClick={aoClicar} className={LINK_MENU} activeOptions={{ exact: true }} activeProps={LINK_ATIVO}>
      {item.label}
    </Link>
  );
}

function BotoesSistema() {
  return (
    <>
      <a href={SYSTEM_URL} className="inline-flex items-center gap-2 whitespace-nowrap h-11 px-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-cyan-400/40 text-sm text-slate-100 transition">
        <User size={15} /> Portal do Cliente
      </a>
      <a href={SYSTEM_URL} className="inline-flex items-center gap-2 whitespace-nowrap h-11 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-sm font-bold text-slate-950 transition hover:brightness-110">
        Acessar Sistema <ArrowUpRight size={15} />
      </a>
    </>
  );
}

function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#04060e]/80 border-b border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center gap-4">
        <Logo />
        <nav className="hidden xl:flex items-center gap-5 mx-auto">
          {MENU.map((item) => (
            <ItemMenu key={item.label} item={item} />
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <BotoesSistema />
        </div>
        <button
          onClick={() => setAberto((s) => !s)}
          className="xl:hidden ml-auto md:ml-0 p-2 rounded-lg border border-white/10 bg-white/[0.03] text-slate-200"
          aria-label="Menu"
        >
          {aberto ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {aberto && (
        <div className="xl:hidden border-t border-white/5 bg-[#04060e]/95 px-4 py-4 flex flex-col gap-4">
          {MENU.map((item) => (
            <ItemMenu key={item.label} item={item} aoClicar={() => setAberto(false)} />
          ))}
          <div className="grid grid-cols-2 gap-2 text-center text-sm">
            <a href={SYSTEM_URL} className="py-2.5 rounded-lg border border-white/10 bg-white/[0.03]">Portal</a>
            <a href={SYSTEM_URL} className="py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold">Acessar</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Rodape() {
  return (
    <footer className="border-t border-white/[0.06] mt-6">
      <div className={`${CONTAINER} py-6 flex flex-col sm:flex-row gap-3 items-center justify-between`}>
        <p className="text-[11px] text-slate-500 tracking-wider">
          © {new Date().getFullYear()} VargasTI · Soluções que conectam · Porto Alegre, RS
        </p>
        <div className="flex items-center gap-3 text-xs">
          <Link to="/blog" className="text-slate-400 hover:text-cyan-300 transition">Blog</Link>
          <span className="text-slate-700">·</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-400 hover:text-cyan-300 transition">
            <Instagram size={12} /> Instagram
          </a>
          <span className="text-slate-700">·</span>
          <a href={SYSTEM_URL} className="text-slate-400 hover:text-cyan-300 transition">Acessar Sistema</a>
        </div>
      </div>
    </footer>
  );
}

function WhatsFlutuante() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:brightness-110 transition"
    >
      <MessageCircle size={18} /> WhatsApp
    </a>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#04060e] text-slate-100 overflow-x-hidden">
      <FundoGlobal />
      <Cabecalho />
      <main>{children}</main>
      <Rodape />
      <WhatsFlutuante />
    </div>
  );
}
