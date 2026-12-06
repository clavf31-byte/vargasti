import { Boxes, CalendarDays, CheckCircle2, FileText, Headphones, MessageCircle, MessagesSquare, Search, ShieldCheck, Wrench } from "lucide-react";
import { BotaoWhats, CartaoServico, CtaFinal, Migalhas, Secao, TituloSecao, Topo } from "./blocos";
import { PainelIlustrativo } from "./PainelIlustrativo";
import { SiteShell } from "./SiteShell";

const SERVICOS = [
  { icon: Headphones, titulo: "Suporte Técnico", texto: "Atendimento presencial e remoto com agilidade, qualidade e eficiência." },
  { icon: Boxes, titulo: "Gestão de Ativos", texto: "Inventário completo, histórico, peças, garantia e localização." },
  { icon: MessagesSquare, titulo: "Central de Serviços", texto: "Chamados, ordens de serviço e SLA em um único lugar." },
  { icon: FileText, titulo: "Orçamentos", texto: "Propostas digitais, aprovação online e histórico completo." },
  { icon: CalendarDays, titulo: "Agenda Integrada", texto: "Agendamentos, técnicos, visitas e compromissos centralizados." },
  { icon: ShieldCheck, titulo: "Segurança & Backup", texto: "Proteção de dados, monitoramento e backup em nuvem." },
];

const ETAPAS = [
  { icon: MessageCircle, titulo: "Abertura do chamado", texto: "O cliente abre o chamado pelo portal, WhatsApp ou telefone. O sistema registra e prioriza." },
  { icon: Search, titulo: "Diagnóstico e triagem", texto: "Nossa equipe analisa, identifica a causa e define o plano de ação, remoto ou presencial." },
  { icon: Wrench, titulo: "Atendimento técnico", texto: "O técnico resolve o problema e registra cada etapa no sistema." },
  { icon: CheckCircle2, titulo: "Resolução e relatório", texto: "Problema resolvido, relatório gerado e ativos atualizados. O cliente aprova o fechamento." },
];

export function SuporteTiPagina() {
  return (
    <SiteShell>
      <Migalhas atual="Suporte de TI" />
      <Topo
        eyebrow="Suporte de TI para empresas"
        linhas={["Sua TI funcionando,", "sem você se preocupar."]}
        texto="Suporte técnico, gestão de ativos, central de chamados, orçamentos online e agenda, tudo em uma plataforma própria que mostra o andamento de cada serviço."
      >
        <BotaoWhats texto="Falar com especialista" mensagem="Olá! Quero conhecer o suporte de TI da VargasTI para minha empresa." />
      </Topo>

      <Secao>
        <TituloSecao eyebrow="O que entregamos" titulo="Suporte e gestão em um só lugar" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICOS.map((s) => (
            <CartaoServico key={s.titulo} icon={s.icon} titulo={s.titulo} texto={s.texto} />
          ))}
        </div>
      </Secao>

      <Secao id="plataforma">
        <TituloSecao eyebrow="Plataforma própria" titulo="Como funciona" texto="Do chamado à resolução, tudo rastreado e documentado." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ETAPAS.map((e, i) => (
            <CartaoServico key={e.titulo} icon={e.icon} titulo={`${i + 1}. ${e.titulo}`} texto={e.texto} />
          ))}
        </div>
      </Secao>

      <Secao>
        <div className="max-w-3xl mx-auto">
          <PainelIlustrativo />
        </div>
      </Secao>

      <CtaFinal
        titulo="Quer um suporte de TI de verdade para sua empresa?"
        texto="Conte como é a sua estrutura hoje e mostramos como podemos ajudar."
        botao="Falar no WhatsApp"
        mensagem="Olá! Quero conhecer o suporte de TI da VargasTI para minha empresa."
      />
    </SiteShell>
  );
}
