import { ClipboardCheck, Cpu, Disc3, HardDrive, Instagram, Keyboard, Laptop, MessageCircle, Search, Sparkles, Thermometer, Truck } from "lucide-react";
import { BotaoWhats, CartaoServico, CtaFinal, IconeCaixa, Migalhas, Secao, TituloSecao, Topo } from "./blocos";
import { CARTAO } from "./constantes";
import { INSTAGRAM_URL } from "./constantes";
import { SiteShell } from "./SiteShell";

const PEDIDO = "Olá! Quero um orçamento para o meu computador/notebook.";

const SERVICOS = [
  { icon: Sparkles, titulo: "Manutenção preventiva", texto: "Limpeza interna completa, revisão e testes antes que o equipamento pare de vez.", dica: "Indicado para: ventoinha barulhenta, poeira, uso diário intenso." },
  { icon: Thermometer, titulo: "Limpeza e troca de pasta térmica", texto: "Devolve a refrigeração do processador e da placa de vídeo.", dica: "Indicado para: esquentando muito, desligando sozinho, lento." },
  { icon: Cpu, titulo: "Reparo de placa-mãe e de vídeo", texto: "Diagnóstico e conserto de placas.", dica: "Indicado para: não liga, sem imagem, travando." },
  { icon: HardDrive, titulo: "Upgrade de SSD e memória", texto: "Troca do HD por SSD e mais memória RAM.", dica: "Indicado para: demora para ligar e abrir programas." },
  { icon: Keyboard, titulo: "Teclado, tela, bateria e peças", texto: "Substituição de peças com o equipamento revisado depois.", dica: "Indicado para: teclas falhando, tela quebrada, bateria fraca." },
  { icon: Disc3, titulo: "Formatação e Windows", texto: "Instalação limpa, drivers e programas.", dica: "Indicado para: vírus, lentidão geral, Windows com erro." },
];

const PASSOS = [
  { icon: MessageCircle, titulo: "Conte o problema", texto: "Pelo WhatsApp, com foto ou descrição do que está acontecendo." },
  { icon: ClipboardCheck, titulo: "Valor antes de começar", texto: "Você recebe o orçamento e aprova pelo celular." },
  { icon: Truck, titulo: "Coleta no seu endereço", texto: "Buscamos o equipamento. Região e valor são combinados no orçamento." },
  { icon: Search, titulo: "Diagnóstico", texto: "Você recebe o que encontramos e o que será feito." },
  { icon: Cpu, titulo: "Serviço e testes", texto: "Avisamos o andamento e fazemos testes de estabilidade e desempenho antes de devolver." },
  { icon: Laptop, titulo: "Entrega com relatório", texto: "Equipamento funcionando e o relatório do serviço." },
];

const ACOMPANHA = [
  "Status do equipamento em tempo real",
  "Relatório do serviço com o que foi encontrado e testado",
  "Técnico responsável pelo serviço",
  "Aviso quando o serviço é concluído",
  "Avaliação do atendimento ao final",
];

function Acompanhamento() {
  return (
    <div className={`${CARTAO} p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center`}>
      <div>
        <h3 className="text-xl font-bold text-white mb-2">Acompanhe pelo celular</h3>
        <p className="text-sm text-slate-400 mb-4">
          Você recebe um link para ver em que etapa está o seu equipamento. Ao final, avalia o atendimento no mesmo link.
        </p>
        <ul className="space-y-2">
          {ACOMPANHA.map((t) => (
            <li key={t} className="flex gap-2 text-sm text-slate-200">
              <span className="text-emerald-400 font-black">✓</span> {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-cyan-400/25 bg-cyan-500/[0.05] p-5">
        <h4 className="text-sm font-bold text-cyan-300 mb-3">O relatório do serviço traz</h4>
        <ul className="space-y-2 text-sm text-slate-200">
          <li>Diagnóstico: o que causou o problema, em linguagem simples</li>
          <li>Correções realizadas</li>
          <li>Configurações que você pediu</li>
          <li>Testes e análises feitos no equipamento</li>
          <li>Situação atual e o que falta para a entrega</li>
        </ul>
      </div>
    </div>
  );
}

function Revisados() {
  return (
    <div className={`${CARTAO} p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between`}>
      <div className="flex gap-4 items-start">
        <IconeCaixa icon={Laptop} />
        <div>
          <h3 className="text-lg font-bold text-white">Equipamentos revisados à venda</h3>
          <p className="mt-1 text-sm text-slate-400 max-w-xl">
            Trabalhamos apenas com equipamentos revisados. As opções mudam toda semana, então o melhor jeito de ver o que está disponível é pelo WhatsApp.
          </p>
        </div>
      </div>
      <BotaoWhats variante="borda" texto="Ver disponíveis" mensagem="Olá! Quero ver os equipamentos revisados que estão disponíveis." />
    </div>
  );
}

export function ComputadoresPagina() {
  return (
    <SiteShell>
      <Migalhas atual="Computadores e notebooks" />
      <Topo
        eyebrow="Computadores e notebooks"
        linhas={["Seu computador de volta,", "rápido e confiável."]}
        texto="Manutenção, conserto e melhoria de desktops e notebooks, feita em bancada. Buscamos o equipamento no seu endereço e você acompanha cada etapa."
      >
        <div className="flex flex-wrap gap-3">
          <BotaoWhats texto="Fazer orçamento no WhatsApp" mensagem={PEDIDO} />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 py-3.5 px-6 rounded-xl border border-white/15 bg-white/[0.03] text-sm font-semibold text-slate-200 hover:bg-white/[0.07] transition"
          >
            <Instagram size={15} /> Trabalhos recentes no Instagram
          </a>
        </div>
      </Topo>

      <Secao id="servicos">
        <TituloSecao eyebrow="Serviços" titulo="O que fazemos na bancada" texto="Reconhece algum destes sinais? Provavelmente temos a solução." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICOS.map((s) => (
            <CartaoServico key={s.titulo} icon={s.icon} titulo={s.titulo} texto={s.texto} dica={s.dica} />
          ))}
        </div>
      </Secao>

      <Secao id="como-funciona">
        <TituloSecao eyebrow="Como funciona" titulo="Você acompanha tudo, do início ao fim" texto="Avisamos a cada etapa e entregamos um relatório do que foi feito." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PASSOS.map((p, i) => (
            <CartaoServico key={p.titulo} icon={p.icon} titulo={`${i + 1}. ${p.titulo}`} texto={p.texto} />
          ))}
        </div>
        <div className="mt-8">
          <Acompanhamento />
        </div>
      </Secao>

      <Secao id="revisados">
        <Revisados />
      </Secao>

      <CtaFinal
        titulo="Seu equipamento está com problema?"
        texto="Conte o que está acontecendo e receba um orçamento."
        botao="Fazer orçamento no WhatsApp"
        mensagem={PEDIDO}
      />
    </SiteShell>
  );
}
