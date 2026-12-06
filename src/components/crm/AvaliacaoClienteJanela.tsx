import { useState } from "react";
import { Janela } from "@/components/ui/janela";
import { definirPublicacaoNaHome } from "@/hooks/useAvaliacao";

const ROTULOS = ["Péssimo", "Ruim", "Regular", "Bom", "Excelente"];
const BOTAO = "px-4 py-2 font-semibold rounded-lg transition text-sm disabled:opacity-50";

interface Avaliacao {
  orcamento_id: string;
  rating: number;
  comentario?: string | null;
  created_at: string | null;
  publicar_na_home?: boolean;
  nome_publico?: string | null;
}

interface Props {
  avaliacao: Avaliacao;
  nomeCliente?: string | null;
  onFechar: () => void;
  onAtualizada: (nova: Avaliacao) => void;
}

function quando(iso: string | null) {
  if (!iso) return "Avaliado pelo cliente";
  const d = new Date(iso);
  const hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  return `Avaliado em ${d.toLocaleDateString("pt-BR")} às ${hora}`;
}

function Nota({ rating }: { rating: number }) {
  return (
    <div className="bg-select/10 border border-select/30 rounded-lg p-4 text-center">
      <div className="text-3xl mb-2">{"⭐".repeat(rating)}</div>
      <div className="font-semibold text-select">
        {rating} de 5 - {ROTULOS[rating - 1]}
      </div>
    </div>
  );
}

function BlocoHome(props: {
  publicada: boolean;
  semComentario: boolean;
  nome: string;
  onNome: (v: string) => void;
}) {
  return (
    <div className="mt-5 border-t border-border pt-4">
      <p className="text-xs font-semibold text-muted-foreground mb-1">Mostrar na home do site</p>
      <input
        value={props.nome}
        onChange={(e) => props.onNome(e.target.value)}
        disabled={props.publicada || props.semComentario}
        placeholder="Nome que vai aparecer"
        className="input-base w-full text-sm"
      />
      <p className="mt-1.5 text-[11px] text-muted-foreground">
        {props.semComentario
          ? "Só dá para mostrar avaliações que têm comentário."
          : "Use o nome da empresa. Para pessoa física, só o primeiro nome. O nome do cadastro não é usado."}
      </p>
    </div>
  );
}

export function AvaliacaoClienteJanela({ avaliacao, nomeCliente, onFechar, onAtualizada }: Props) {
  const [nome, setNome] = useState(avaliacao.nome_publico || nomeCliente || "");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const publicada = !!avaliacao.publicar_na_home;
  const semComentario = !avaliacao.comentario?.trim();

  async function alternar() {
    setSalvando(true);
    setErro(null);
    const r = await definirPublicacaoNaHome(avaliacao.orcamento_id, !publicada, nome);
    setSalvando(false);
    if (!r.success) {
      setErro(r.error ?? "Não foi possível salvar.");
      return;
    }
    onAtualizada({ ...avaliacao, publicar_na_home: !publicada, nome_publico: nome.trim() || null });
  }

  return (
    <Janela
      titulo="Avaliação do Cliente"
      subtitulo={quando(avaliacao.created_at)}
      tamanho="pequena"
      onFechar={onFechar}
      rodape={
        <>
          <button onClick={onFechar} className={`${BOTAO} border border-border text-foreground hover:bg-surface-2`}>
            Fechar
          </button>
          <button
            onClick={alternar}
            disabled={salvando || semComentario}
            className={`${BOTAO} bg-brand text-brand-foreground hover:bg-brand/90`}
          >
            {publicada ? "Tirar da home" : "Mostrar na home"}
          </button>
        </>
      }
    >
      <Nota rating={avaliacao.rating} />
      {!semComentario && (
        <div className="mt-4">
          <label className="text-xs font-semibold text-muted-foreground block mb-2">Comentário</label>
          <div className="bg-surface-2 border border-border rounded-lg p-3 text-sm text-foreground">{avaliacao.comentario}</div>
        </div>
      )}
      <BlocoHome publicada={publicada} semComentario={semComentario} nome={nome} onNome={setNome} />
      {publicada && <p className="mt-2 text-xs text-emerald-400">Esta avaliação está aparecendo na home.</p>}
      {erro && <p className="mt-2 text-xs text-destructive">{erro}</p>}
    </Janela>
  );
}
