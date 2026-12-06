import { useEffect, useState } from "react";
import { listarAvaliacoesHome, type AvaliacaoHome } from "@/hooks/useAvaliacao";
import { CARTAO } from "./constantes";
import { Secao, TituloSecao } from "./blocos";

function estrelas(nota: number) {
  return "★".repeat(nota) + "☆".repeat(5 - nota);
}

function Depoimento({ a }: { a: AvaliacaoHome }) {
  return (
    <figure className={`${CARTAO} p-6 flex flex-col`}>
      <div className="text-amber-400 tracking-[0.2em] text-lg" aria-label={`${a.rating} de 5 estrelas`}>
        {estrelas(a.rating)}
      </div>
      <blockquote className="mt-3 mb-4 flex-1 text-sm leading-relaxed text-slate-200">“{a.comentario}”</blockquote>
      <figcaption className="text-sm font-semibold text-white">{a.nome_publico}</figcaption>
    </figure>
  );
}

/** Só aparece quando há avaliações liberadas; sem nenhuma, não ocupa espaço. */
export function AvaliacoesHome() {
  const [lista, setLista] = useState<AvaliacaoHome[]>([]);

  useEffect(() => {
    let ativo = true;
    listarAvaliacoesHome().then((r) => ativo && setLista(r));
    return () => {
      ativo = false;
    };
  }, []);

  if (lista.length === 0) return null;
  return (
    <Secao id="avaliacoes">
      <TituloSecao eyebrow="Avaliações" titulo="O que dizem nossos clientes" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {lista.slice(0, 6).map((a) => (
          <Depoimento key={`${a.nome_publico}-${a.created_at}`} a={a} />
        ))}
      </div>
    </Secao>
  );
}
