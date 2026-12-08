import { useState } from "react";
import { Star } from "lucide-react";
import { AvaliacaoClienteJanela } from "@/components/crm/AvaliacaoClienteJanela";

export interface AvaliacaoLinha {
  orcamento_id: string;
  rating: number;
  comentario?: string | null;
  created_at: string | null;
  publicar_na_home?: boolean;
  nome_publico?: string | null;
}

interface Props {
  avaliacao?: AvaliacaoLinha;
  nomeCliente?: string | null;
  onAtualizada: (nova: AvaliacaoLinha) => void;
}

function SemAvaliacao() {
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-border text-muted-foreground/50 rounded-lg"
      title="Sem avaliação ainda"
    >
      <Star className="size-3" />
    </span>
  );
}

/** Estrela da linha: amarela com a nota quando o cliente já avaliou (abre a janela); cinza quando ainda não avaliou. */
export function BotaoAvaliacao({ avaliacao, nomeCliente, onAtualizada }: Props) {
  const [aberta, setAberta] = useState(false);
  if (!avaliacao) return <SemAvaliacao />;
  return (
    <>
      <button
        onClick={() => setAberta(true)}
        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-warning/30 text-warning bg-warning/10 rounded-lg hover:bg-warning/20 transition-colors"
        title={avaliacao.publicar_na_home ? "Avaliação (já está na home)" : "Ver avaliação do cliente"}
      >
        <Star className="size-3 fill-current" /> {avaliacao.rating}
      </button>
      {aberta && (
        <AvaliacaoClienteJanela
          avaliacao={avaliacao}
          nomeCliente={nomeCliente}
          onFechar={() => setAberta(false)}
          onAtualizada={onAtualizada}
        />
      )}
    </>
  );
}
