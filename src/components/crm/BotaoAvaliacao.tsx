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

/** Estrela da linha: só aparece quando o cliente já avaliou. Abre a janela da avaliação. */
export function BotaoAvaliacao({ avaliacao, nomeCliente, onAtualizada }: Props) {
  const [aberta, setAberta] = useState(false);
  if (!avaliacao) return null;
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
