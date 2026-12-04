import { useState } from "react";
import { ClipboardPaste } from "lucide-react";
import { interpretarTextoOrcamento } from "@/lib/api/orcamentoTexto.functions";
import type { montarImportacao } from "@/lib/crm/importarTexto";

export type Importacao = ReturnType<typeof montarImportacao>;

interface Props {
  onImportar: (resultado: Importacao) => void;
  onClose: () => void;
}

function PainelTexto({ onImportar, onClose }: Props) {
  const [texto, setTexto] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function interpretar() {
    setLoading(true);
    setError(null);
    try {
      const resultado = await interpretarTextoOrcamento({ data: { texto } });
      if (resultado.itens.length === 0) {
        setError("Não encontrei itens nesse texto.");
        return;
      }
      onImportar(resultado);
    } catch (err) {
      console.error("Erro ao interpretar texto:", err);
      setError("Não foi possível interpretar o texto. Seu texto foi mantido; tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-lg border border-select/40 bg-select/5 p-4 space-y-3">
      <label htmlFor="texto-orcamento" className="block text-sm font-semibold text-foreground">
        Cole aqui a lista, do jeito que você anotou
      </label>
      <textarea
        id="texto-orcamento"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={10}
        maxLength={8000}
        className="input-base w-full resize-y text-xs"
        placeholder={"01 Cabo de microfone 100m R$290\n01 Instalação do sistema de áudio"}
        autoFocus
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Os valores são copiados do texto. Sem preço, fica em branco.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 text-xs border border-border rounded-lg text-foreground hover:bg-surface-2"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={interpretar}
            disabled={loading || texto.trim().length < 5}
            className="px-4 py-2 text-xs font-semibold bg-brand text-brand-foreground rounded-lg hover:bg-brand/90 disabled:opacity-50"
          >
            {loading ? "Interpretando..." : "Interpretar"}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Botão, caixa de texto e linhas que ficaram de fora. Vive dentro de um contêiner flex-wrap. */
export function OrcamentoImportarTexto({ onImportar }: Pick<Props, "onImportar">) {
  const [aberto, setAberto] = useState(false);
  const [naoImportadas, setNaoImportadas] = useState<string[]>([]);

  function importar(resultado: Importacao) {
    setNaoImportadas(resultado.naoImportadas);
    setAberto(false);
    onImportar(resultado);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-select border border-select/50 rounded-lg hover:bg-select/10 transition-colors"
      >
        <ClipboardPaste className="size-3.5" /> Montar a partir de texto
      </button>
      {aberto && (
        <div className="basis-full">
          <PainelTexto onImportar={importar} onClose={() => setAberto(false)} />
        </div>
      )}
      {naoImportadas.length > 0 && (
        <div className="basis-full rounded-lg border border-warning/50 bg-warning/10 px-3 py-2 text-xs text-warning">
          <p className="font-semibold">Linhas com preço que não viraram item. Confira:</p>
          {naoImportadas.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
      )}
    </>
  );
}
