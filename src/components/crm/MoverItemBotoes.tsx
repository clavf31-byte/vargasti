import { ChevronDown, ChevronUp } from "lucide-react";

interface Props {
  indice: number;
  quantidade: number;
  onMover: (indice: number, passo: -1 | 1) => void;
}

const botao =
  "rounded p-0.5 text-muted-foreground hover:bg-surface-2 hover:text-foreground disabled:opacity-25 disabled:pointer-events-none";

export function MoverItemBotoes({ indice, quantidade, onMover }: Props) {
  return (
    <div className="flex shrink-0 flex-col">
      <button
        type="button"
        onClick={() => onMover(indice, -1)}
        disabled={indice === 0}
        title="Mover para cima"
        aria-label={`Mover item ${indice + 1} para cima`}
        className={botao}
      >
        <ChevronUp className="size-3.5" />
      </button>
      <button
        type="button"
        onClick={() => onMover(indice, 1)}
        disabled={indice === quantidade - 1}
        title="Mover para baixo"
        aria-label={`Mover item ${indice + 1} para baixo`}
        className={botao}
      >
        <ChevronDown className="size-3.5" />
      </button>
    </div>
  );
}
