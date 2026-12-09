import {
  BadgeCheck,
  Building,
  ClipboardList,
  Gift,
  GraduationCap,
  HeartHandshake,
  MessagesSquare,
  Monitor,
  Search,
  Users,
} from "lucide-react";
import { BotaoWhats, CartaoServico, CtaFinal, Migalhas, Secao, TituloSecao, Topo } from "./blocos";
import { FluxoIlustrativo } from "./FluxoIlustrativo";
import { SiteShell } from "./SiteShell";

const PEDIDO_TESTE = "Olá! Quero testar o Mapa de Processos por 15 dias na minha empresa.";
const PEDIDO_CONVERSA = "Olá! Quero conversar sobre o Mapa de Processos.";

const RESOLVE = [
  {
    icon: ClipboardList,
    titulo: "Registrar",
    texto:
      "Cada rotina vira um passo a passo com etapas, responsáveis e decisões de Sim ou Não, desenhado em fluxograma.",
  },
  {
    icon: BadgeCheck,
    titulo: "Revisar e aprovar",
    texto:
      "Nada vale sem passar por um revisor. Ficam guardados quem escreveu, quem aprovou e as versões antigas.",
  },
  {
    icon: Search,
    titulo: "Consultar",
    texto:
      "A equipe encontra a rotina certa por setor, no computador ou no celular, sempre na versão em vigor.",
  },
];

const PASSOS = [
  {
    icon: MessagesSquare,
    titulo: "Conversa",
    texto: "Entendemos o seu negócio e os setores da empresa.",
  },
  {
    icon: Gift,
    titulo: "Teste grátis",
    texto: "Criamos o seu acesso, com o nome e as cores da empresa.",
  },
  {
    icon: Users,
    titulo: "Equipe entra",
    texto: "Convidamos as pessoas, e cada uma descreve a sua rotina.",
  },
  {
    icon: HeartHandshake,
    titulo: "Segue com a gente",
    texto: "Gostou? Continua, com o suporte da VargasTI incluído.",
  },
];

const PARA_QUEM = [
  {
    icon: GraduationCap,
    titulo: "Escolas e colégios",
    texto:
      "Já vem com os setores Direção, Secretaria, Coordenação Pedagógica, Financeiro, Portaria e Inspeção, e Tecnologia e Suporte.",
  },
  {
    icon: Building,
    titulo: "Condomínios",
    texto: "Já vem com Portaria, Manutenção, Administrativo, Financeiro e Atendimento ao morador.",
  },
  {
    icon: Monitor,
    titulo: "Empresas de TI e outras",
    texto:
      "Já vem com Suporte, Infraestrutura, Desenvolvimento, Comercial e Administrativo, ou com setores gerais.",
  },
];

export function MapaProcessosPagina() {
  return (
    <SiteShell>
      <Migalhas atual="Mapa de Processos" />
      <Topo
        lateral={<FluxoIlustrativo />}
        eyebrow="Mapa de Processos"
        linhas={["Todo mundo sabendo", "como as coisas se fazem."]}
        texto="Descreva as rotinas da sua empresa passo a passo, com revisão e aprovação, num lugar que toda a equipe consulta. Sem planilha e sem “pergunta pro fulano”."
      >
        <div className="flex flex-wrap gap-3">
          <BotaoWhats texto="Pedir 15 dias de teste grátis" mensagem={PEDIDO_TESTE} />
          <BotaoWhats texto="Falar no WhatsApp" mensagem={PEDIDO_CONVERSA} variante="borda" />
        </div>
      </Topo>

      <Secao id="o-que-resolve">
        <TituloSecao
          eyebrow="O que resolve"
          titulo={
            <>
              Do <span className="text-rose-400">“Só Ele Sabe”</span> para o{" "}
              <span className="text-emerald-400">“Está Registrado”</span>
            </>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {RESOLVE.map((r) => (
            <CartaoServico key={r.titulo} icon={r.icon} titulo={r.titulo} texto={r.texto} />
          ))}
        </div>
      </Secao>

      <Secao id="como-funciona">
        <TituloSecao eyebrow="Como funciona" titulo="Em quatro passos" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PASSOS.map((p, i) => (
            <CartaoServico
              key={p.titulo}
              icon={p.icon}
              titulo={`${i + 1}. ${p.titulo}`}
              texto={p.texto}
            />
          ))}
        </div>
      </Secao>

      <Secao id="para-quem">
        <TituloSecao eyebrow="Para quem é" titulo="Já vem com os setores do seu negócio" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PARA_QUEM.map((q) => (
            <CartaoServico key={q.titulo} icon={q.icon} titulo={q.titulo} texto={q.texto} />
          ))}
        </div>
      </Secao>

      <CtaFinal
        titulo="Quer ver funcionando na sua empresa?"
        texto="Teste grátis por 15 dias, sem compromisso. Respondemos rápido."
        botao="Pedir meu teste no WhatsApp"
        mensagem={PEDIDO_TESTE}
      />
    </SiteShell>
  );
}
