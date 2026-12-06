import { AppWindow, ArrowUpRight, Globe, MessagesSquare, RefreshCw, Rocket, Search, Wrench } from "lucide-react";
import { BotaoWhats, CartaoServico, CtaFinal, Migalhas, Secao, TituloSecao, Topo } from "./blocos";
import { CARTAO } from "./constantes";
import { SiteShell } from "./SiteShell";

const SITE_INSTITUCIONAL = "Site institucional";

const PEDIDO = "Olá! Quero conversar sobre um site ou aplicativo para o meu negócio.";

const SERVICOS = [
  { icon: Globe, titulo: SITE_INSTITUCIONAL, texto: "Seu negócio bem apresentado na internet, com contato direto por WhatsApp e pronto para ser encontrado no Google." },
  { icon: AppWindow, titulo: "Sistema web e aplicativo sob medida", texto: "Quando o processo da sua empresa não cabe em um programa pronto, desenhamos a solução em torno dele." },
  { icon: RefreshCw, titulo: "Manutenção e evolução", texto: "Depois de no ar, cuidamos de atualizações, correções e melhorias contínuas, sem dor de cabeça." },
];

const ETAPAS = [
  { icon: MessagesSquare, titulo: "Conversa", texto: "Entendemos o seu negócio e o que você quer resolver." },
  { icon: Search, titulo: "Proposta", texto: "Você recebe o escopo e o orçamento antes de começar." },
  { icon: Wrench, titulo: "Desenvolvimento", texto: "Construímos e mostramos o resultado para você validar." },
  { icon: Rocket, titulo: "Publicação e cuidado", texto: "Colocamos no ar e seguimos cuidando e evoluindo." },
];

const CASES = [
  {
    nome: "Pessin Corpo & Mente",
    tipo: SITE_INSTITUCIONAL,
    texto: "Site de um estúdio de treinamento funcional e yoga em Porto Alegre, com planos, horários, localização e agendamento.",
    url: "https://pessincorpoemente.com.br",
  },
  {
    nome: "Instala Porto Alegre",
    tipo: SITE_INSTITUCIONAL,
    texto: "Site de uma empresa de instalações elétricas, climatização e automação, com apresentação dos serviços, projetos e pedido de orçamento.",
    url: "https://instalapoa.com.br",
  },
];

function CartaoCase({ nome, tipo, texto, url }: (typeof CASES)[number]) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className={`${CARTAO} block p-6 hover:border-cyan-400/40 transition-colors`}>
      <span className="inline-block text-[10px] tracking-[0.14em] uppercase text-cyan-300 border border-cyan-400/30 rounded-full px-2.5 py-0.5 mb-3">{tipo}</span>
      <h3 className="text-lg font-bold text-white">{nome}</h3>
      <p className="mt-2 text-sm text-slate-400">{texto}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300">
        Ver o site <ArrowUpRight size={14} />
      </span>
    </a>
  );
}

export function SitesAppsPagina() {
  return (
    <SiteShell>
      <Migalhas atual="Sites e apps" />
      <Topo
        eyebrow="Sites e aplicativos"
        linhas={["Seu negócio no ar,", "do jeito certo."]}
        texto="Criamos sites e aplicativos sob medida e continuamos cuidando depois que ficam prontos."
      >
        <BotaoWhats texto="Conversar sobre meu projeto" mensagem={PEDIDO} />
      </Topo>

      <Secao id="servicos">
        <TituloSecao eyebrow="O que fazemos" titulo="Da ideia ao ar, e depois também" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SERVICOS.map((s) => (
            <CartaoServico key={s.titulo} icon={s.icon} titulo={s.titulo} texto={s.texto} />
          ))}
        </div>
      </Secao>

      <Secao id="como-trabalhamos">
        <TituloSecao eyebrow="Como trabalhamos" titulo="Você participa de cada etapa" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ETAPAS.map((e, i) => (
            <CartaoServico key={e.titulo} icon={e.icon} titulo={`${i + 1}. ${e.titulo}`} texto={e.texto} />
          ))}
        </div>
      </Secao>

      <Secao id="portfolio">
        <TituloSecao eyebrow="Portfólio" titulo="Trabalhos no ar" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {CASES.map((c) => (
            <CartaoCase key={c.nome} {...c} />
          ))}
        </div>
      </Secao>

      <CtaFinal
        titulo="Tem um projeto em mente?"
        texto="Conte a ideia e receba uma proposta."
        botao="Conversar no WhatsApp"
        mensagem={PEDIDO}
      />
    </SiteShell>
  );
}
