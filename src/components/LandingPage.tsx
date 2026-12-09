import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Globe, HeartHandshake, Laptop, Leaf, Map, ShieldCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BotaoLink, BotaoWhats, CtaFinal, IconeCaixa, Secao, TituloSecao } from "@/components/site/blocos";
import { CARTAO, CONTAINER } from "@/components/site/constantes";
import { tituloSite } from "@/lib/titulo";
import { AvaliacoesHome } from "@/components/site/AvaliacoesHome";
import { SiteShell } from "@/components/site/SiteShell";

const PORTAS: { to: string; icon: LucideIcon; para: string; titulo: string; texto: string; ver: string; novo?: boolean }[] = [
  {
    to: "/suporte-ti",
    icon: Building2,
    para: "Para empresas",
    titulo: "Suporte de TI",
    texto: "Suporte técnico, gestão de ativos, central de chamados, orçamentos online e agenda, numa plataforma própria.",
    ver: "Conhecer o suporte",
  },
  {
    to: "/computadores",
    icon: Laptop,
    para: "Para empresas e pessoas",
    titulo: "Computadores e notebooks",
    texto: "Manutenção preventiva, limpeza, troca de pasta térmica, upgrade de SSD e conserto de placas. Com coleta e entrega.",
    ver: "Ver serviços",
  },
  {
    to: "/sites-e-apps",
    icon: Globe,
    para: "Para negócios",
    titulo: "Sites e apps",
    texto: "Site institucional, sistema web e aplicativo sob medida, mais manutenção e evolução depois de no ar.",
    ver: "Ver o que fazemos",
  },
  {
    to: "/mapa-de-processos",
    icon: Map,
    para: "Para empresas e escolas",
    titulo: "Mapa de Processos",
    texto: "Cada rotina da sua empresa descrita passo a passo, revisada e sempre atualizada. 15 dias de teste grátis.",
    ver: "Conhecer o mapa",
    novo: true,
  },
];

const CLIENTES = ["INTERATIVE TECNOLOGIA", "FERRARI ADVOCACIA"];

const PILARES = [
  { icon: Sparkles, titulo: "Plataforma Própria", texto: "Desenvolvida para centralizar sua gestão." },
  { icon: HeartHandshake, titulo: "Atendimento Humanizado", texto: "Suporte próximo, ágil e eficiente." },
  { icon: Leaf, titulo: "Tecnologia & Inovação", texto: "Soluções modernas para desafios reais." },
  { icon: ShieldCheck, titulo: "Segurança Garantida", texto: "Ambiente seguro e dados sempre protegidos." },
];

function Porta({ to, icon, para, titulo, texto, ver, novo }: (typeof PORTAS)[number]) {
  return (
    <Link to={to} className={`${CARTAO} group flex flex-col p-6 hover:border-cyan-400/40 hover:-translate-y-1 transition-all ${novo ? "border-emerald-400/30" : ""}`}>
      <IconeCaixa icon={icon} tamanho={26} />
      <p className="mt-5 mb-1 text-[10px] font-extrabold tracking-[0.14em] uppercase text-emerald-300">{para}</p>
      <h3 className="text-xl font-bold text-white mb-2">
        {tituloSite(titulo)}
        {novo && <span className="ml-2 align-middle rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">Novo</span>}
      </h3>
      <p className="flex-1 text-[13px] text-slate-400 leading-relaxed mb-4">{texto}</p>
      <span className="inline-flex items-center gap-1 text-sm font-bold text-cyan-300">
        {ver} <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}

function Pilar({ icon, titulo, texto }: (typeof PILARES)[number]) {
  return (
    <div className="flex items-start gap-3">
      <IconeCaixa icon={icon} tamanho={16} />
      <div>
        <div className="text-[13px] font-bold text-white">{titulo}</div>
        <div className="text-[11px] text-slate-400 leading-snug">{texto}</div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative">
      <div className={`${CONTAINER} pt-12 lg:pt-20 pb-8 space-y-7`}>
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.32em] text-cyan-300 uppercase">Soluções que conectam</p>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.98] tracking-tight">
          <span className="text-white">Tecnologia que</span>{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Resolve,</span>
          <br />
          <span className="text-white">Do Computador ao</span>{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Site.</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          Suporte de TI para empresas, conserto de computadores e notebooks e criação de sites e aplicativos, em Porto Alegre e região.
        </p>
        <div className="flex flex-wrap gap-3">
          <BotaoWhats texto="Falar no WhatsApp" mensagem="Olá! Quero conversar com a VargasTI." />
          <BotaoLink to="/suporte-ti" texto="Conhecer o suporte de TI" />
        </div>
      </div>
    </section>
  );
}

export function LandingPage({ scrollTo }: { scrollTo?: string } = {}) {
  useEffect(() => {
    if (!scrollTo) return;
    const t = setTimeout(() => document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" }), 50);
    return () => clearTimeout(t);
  }, [scrollTo]);

  return (
    <SiteShell>
      <Hero />

      <Secao id="solucoes">
        <TituloSecao eyebrow="Como podemos ajudar" titulo="Escolha o que você precisa" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTAS.map((p) => (
            <Porta key={p.to} {...p} />
          ))}
        </div>
      </Secao>

      <AvaliacoesHome />

      <Secao id="clientes">
        <TituloSecao eyebrow="Quem confia" titulo="Empresas atendidas" />
        <div className="flex flex-wrap justify-center gap-3">
          {CLIENTES.map((c) => (
            <div key={c} className="rounded-xl border border-white/10 bg-white/[0.02] px-6 py-4 text-[11px] font-bold tracking-[0.12em] text-slate-300">
              {c}
            </div>
          ))}
        </div>
      </Secao>

      <Secao id="sobre">
        <div className={`${CARTAO} p-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-center`}>
          <p className="text-sm text-slate-400 leading-relaxed">
            A VargasTI une suporte especializado e uma plataforma própria para transformar a gestão da sua empresa.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PILARES.map((p) => (
              <Pilar key={p.titulo} {...p} />
            ))}
          </div>
        </div>
      </Secao>

      <CtaFinal
        id="contato"
        titulo="Conte o que o seu negócio precisa"
        texto="Respondemos rápido, sem compromisso."
        botao="Falar no WhatsApp"
        mensagem="Olá! Quero conversar com a VargasTI."
      />
    </SiteShell>
  );
}
