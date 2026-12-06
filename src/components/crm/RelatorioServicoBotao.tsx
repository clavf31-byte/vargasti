import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import { Janela } from "@/components/ui/janela";
import { obterRelatorio, salvarRelatorio, type RelatorioServico } from "@/hooks/useRelatorioServico";
import { RELATORIO_VAZIO, SECOES_RELATORIO, relatorioComoTexto } from "@/lib/crm/relatorioServico";

const VAZIO: RelatorioServico = { ...RELATORIO_VAZIO, publicado: false };
const BOTAO = "px-4 py-2 font-semibold rounded-lg transition text-sm disabled:opacity-50";

interface Props {
  orcamentoId: string;
  usuario?: { id: string } | null;
  cliente?: { nome?: string | null } | null;
  os?: { tecnico?: string | null } | null;
}

function Secoes({ valor, onMudar }: { valor: RelatorioServico; onMudar: (v: RelatorioServico) => void }) {
  return (
    <div className="space-y-4">
      {SECOES_RELATORIO.map((s, i) => (
        <label key={s.chave} className="block">
          <span className="text-sm font-semibold text-foreground">
            {i + 1}. {s.titulo}
          </span>
          <span className="block text-[11px] text-muted-foreground mb-1">{s.dica}</span>
          <textarea
            value={valor[s.chave]}
            onChange={(e) => onMudar({ ...valor, [s.chave]: e.target.value })}
            rows={3}
            className="input-base w-full resize-y text-sm"
          />
        </label>
      ))}
      <label className="flex items-start gap-2 rounded-lg border border-border bg-surface-2 p-3 text-sm">
        <input
          type="checkbox"
          checked={valor.publicado}
          onChange={(e) => onMudar({ ...valor, publicado: e.target.checked })}
          className="mt-0.5"
        />
        <span>
          Mostrar no link de acompanhamento do cliente
          <span className="block text-[11px] text-muted-foreground">
            Só aparece para quem tem o link. Desmarque para manter o relatório só para você.
          </span>
        </span>
      </label>
    </div>
  );
}

function Corpo({ props, aoFechar }: { props: Props; aoFechar: () => void }) {
  const userId = props.usuario?.id;
  const nomeCliente = props.cliente?.nome;
  const tecnico = props.os?.tecnico;
  const [salvo, setSalvo] = useState<RelatorioServico>(VAZIO);
  const [atual, setAtual] = useState<RelatorioServico>(VAZIO);
  const [carregando, setCarregando] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const alterado = JSON.stringify(salvo) !== JSON.stringify(atual);

  useEffect(() => {
    obterRelatorio(props.orcamentoId)
      .then((r) => {
        setSalvo(r ?? VAZIO);
        setAtual(r ?? VAZIO);
      })
      .catch((e: Error) => setAviso(e.message))
      .finally(() => setCarregando(false));
  }, [props.orcamentoId]);

  async function salvar() {
    if (!userId) return;
    setOcupado(true);
    const r = await salvarRelatorio(props.orcamentoId, userId, atual);
    setOcupado(false);
    if (r.success) setSalvo(atual);
    setAviso(r.success ? "Relatório salvo." : (r.error ?? "Não foi possível salvar."));
  }

  async function copiar() {
    const assinatura = `${tecnico || "Equipe"}\nVargasTI`;
    await navigator.clipboard.writeText(relatorioComoTexto(atual, { nomeCliente, assinatura }));
    setAviso("Texto copiado. É só colar no WhatsApp ou no e-mail.");
  }

  return (
    <Janela
      titulo="Relatório do serviço"
      subtitulo={nomeCliente ?? undefined}
      tamanho="grande"
      alterado={alterado}
      onFechar={aoFechar}
      rodape={
        <>
          {aviso && <span className="mr-auto self-center text-xs text-muted-foreground">{aviso}</span>}
          <button onClick={copiar} disabled={carregando} className={`${BOTAO} border border-border text-foreground hover:bg-surface-2`}>
            Copiar texto
          </button>
          <button onClick={salvar} disabled={ocupado || carregando || !alterado} className={`${BOTAO} bg-brand text-brand-foreground hover:bg-brand/90`}>
            {ocupado ? "Salvando..." : "Salvar"}
          </button>
        </>
      }
    >
      {carregando ? <p className="text-sm text-muted-foreground">Carregando...</p> : <Secoes valor={atual} onMudar={setAtual} />}
    </Janela>
  );
}

export function RelatorioServicoBotao(props: Props) {
  const [aberto, setAberto] = useState(false);
  return (
    <>
      <button
        onClick={() => setAberto(true)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-2 transition"
        title="Escrever o relatório do serviço"
      >
        <ClipboardList className="size-4" /> Relatório
      </button>
      {aberto && <Corpo props={props} aoFechar={() => setAberto(false)} />}
    </>
  );
}
