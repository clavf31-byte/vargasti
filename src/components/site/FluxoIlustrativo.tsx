// Desenho do Mapa de Processos para a página do produto: um exemplo de rotina de escola.
const CORES = {
  Secretaria: "bg-emerald-500/15 text-emerald-300",
  Financeiro: "bg-amber-500/15 text-amber-300",
  Coordenação: "bg-blue-500/15 text-blue-300",
  Decisão: "bg-blue-500/15 text-blue-300",
} as const;

function Etapa({ texto, setor, decisao }: { texto: string; setor: keyof typeof CORES; decisao?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-[13px] font-semibold text-slate-100 ${
        decisao ? "border-cyan-400/40 bg-cyan-500/[0.07]" : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <span>{texto}</span>
      <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold ${CORES[setor]}`}>{setor}</span>
    </div>
  );
}

function Ligacao({ rotulo }: { rotulo?: string }) {
  return (
    <div className="relative ml-7 h-5 w-0.5 bg-cyan-400/30">
      {rotulo && <span className="absolute left-3 top-0.5 text-[10px] font-bold text-emerald-300">{rotulo}</span>}
    </div>
  );
}

export function FluxoIlustrativo() {
  return (
    <figure
      aria-label="Exemplo de rotina no Mapa de Processos: matrícula de novo aluno"
      className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#0b0f18] shadow-[0_30px_70px_-30px_rgba(6,182,212,0.35)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-3.5">
        <div>
          <div className="text-sm font-bold text-white">Matrícula de Novo Aluno</div>
          <div className="text-[11px] text-slate-400">Secretaria · versão 3</div>
        </div>
        <span className="whitespace-nowrap rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">✓ Aprovado</span>
      </div>
      <div className="p-5">
        <Etapa texto="1. Receber os documentos" setor="Secretaria" />
        <Ligacao />
        <Etapa texto="◇ Documentos completos?" setor="Decisão" decisao />
        <div className="ml-14 mt-2 flex items-center gap-2 text-xs font-semibold text-rose-300">
          Não →<span className="rounded-lg border border-dashed border-rose-400/40 px-2.5 py-1.5 font-medium text-slate-200">Avisar a família do que falta</span>
        </div>
        <Ligacao rotulo="Sim" />
        <Etapa texto="2. Gerar o contrato" setor="Financeiro" />
        <Ligacao />
        <Etapa texto="3. Definir a turma do aluno" setor="Coordenação" />
      </div>
    </figure>
  );
}
