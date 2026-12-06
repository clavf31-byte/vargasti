import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export type TamanhoJanela = "pequena" | "media" | "grande" | "lateral" | "cheia";

interface JanelaProps {
  titulo: string;
  subtitulo?: string;
  onFechar: () => void;
  children: ReactNode;
  /** Botões fixos no rodapé (o corpo é que rola). */
  rodape?: ReactNode;
  tamanho?: TamanhoJanela;
  /** Quando verdadeiro, pergunta antes de fechar para não perder o que foi digitado. */
  alterado?: boolean;
}

const TEMPO_SAIDA_MS = 250;

const CENTRAL =
  "flex max-h-[88vh] flex-col gap-0 p-0 max-sm:top-auto max-sm:bottom-0 max-sm:max-w-none max-sm:translate-y-0 max-sm:rounded-b-none! max-sm:data-[state=open]:slide-in-from-bottom max-sm:data-[state=closed]:slide-out-to-bottom";

const TELA_INTEIRA =
  "inset-0 left-0 top-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none! border-0! p-0 data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100";

const LATERAL =
  "left-auto right-0 top-0 flex h-dvh max-w-md translate-x-0 translate-y-0 flex-col gap-0 rounded-none! rounded-l-xl! p-0 data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100";

const CLASSES: Record<TamanhoJanela, string> = {
  pequena: `${CENTRAL} max-w-sm`,
  media: `${CENTRAL} max-w-lg`,
  grande: `${CENTRAL} max-w-3xl`,
  lateral: LATERAL,
  cheia: TELA_INTEIRA,
};

function AvisoDescartar({
  onContinuar,
  onDescartar,
}: {
  onContinuar: () => void;
  onDescartar: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 border-t border-warning/40 bg-warning/10 px-6 py-3">
      <p className="mr-auto text-xs text-warning">
        Há alterações não salvas. Fechar agora vai descartá-las.
      </p>
      <button
        type="button"
        onClick={onContinuar}
        className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-2"
      >
        Continuar editando
      </button>
      <button
        type="button"
        onClick={onDescartar}
        className="rounded-lg bg-destructive px-3 py-2 text-xs font-semibold text-white hover:bg-destructive/90"
      >
        Descartar
      </button>
    </div>
  );
}

/**
 * Janela padrão do sistema: fecha com Esc, X e clique no fundo, prende o foco,
 * trava a rolagem de trás, mantém o rodapé sempre visível e anima entrada e saída.
 */
export function Janela({
  titulo,
  subtitulo,
  onFechar,
  children,
  rodape,
  tamanho = "media",
  alterado = false,
}: JanelaProps) {
  const [aberta, setAberta] = useState(true);
  const [confirmando, setConfirmando] = useState(false);

  // Deixa a animação de saída rodar antes de desmontar a janela.
  function fechar() {
    setAberta(false);
    setTimeout(onFechar, TEMPO_SAIDA_MS);
  }

  function pedirParaFechar() {
    if (alterado) setConfirmando(true);
    else fechar();
  }

  return (
    <Dialog open={aberta} onOpenChange={(valor) => !valor && pedirParaFechar()}>
      <DialogContent className={`w-full duration-300 ${CLASSES[tamanho]}`}>
        <header className="shrink-0 border-b border-border px-6 py-4 pr-14">
          <DialogTitle className="text-base">{titulo}</DialogTitle>
          <DialogDescription className={subtitulo ? "mt-1 text-xs" : "sr-only"}>
            {subtitulo ?? titulo}
          </DialogDescription>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {confirmando ? (
          <AvisoDescartar onContinuar={() => setConfirmando(false)} onDescartar={fechar} />
        ) : (
          rodape && (
            <footer className="flex shrink-0 justify-end gap-2 border-t border-border px-6 py-4">
              {rodape}
            </footer>
          )
        )}
      </DialogContent>
    </Dialog>
  );
}
