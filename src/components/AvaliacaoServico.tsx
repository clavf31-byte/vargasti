import type { AcompanhamentoPublico } from "@/hooks/useAvaliacao";

interface Props {
  enviada: AcompanhamentoPublico["avaliacao"];
  nota: number;
  onNota: (nota: number) => void;
  comentario: string;
  onComentario: (texto: string) => void;
  salvando: boolean;
  onEnviar: () => void;
}

const legenda = { fontSize: 12, color: "#64748b", marginBottom: 8 } as const;

function AvaliacaoEnviada({ avaliacao }: { avaliacao: NonNullable<Props["enviada"]> }) {
  return (
    <div style={{ textAlign: "center", paddingTop: 16 }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>✅</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#22c55e", marginBottom: 8 }}>
        Obrigado pela avaliação!
      </div>
      <div style={{ fontSize: 12, color: "#64748b" }}>
        Sua opinião é muito importante para melhorarmos.
      </div>
      <div style={{ fontSize: 12, fontWeight: 600, marginTop: 12, color: "#111" }}>
        Avaliação: {"⭐".repeat(avaliacao.rating)}
      </div>
      {avaliacao.comentario && (
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 8, fontStyle: "italic" }}>
          "{avaliacao.comentario}"
        </div>
      )}
    </div>
  );
}

function Estrelas({ nota, onNota }: Pick<Props, "nota" | "onNota">) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={legenda}>Como foi o atendimento?</div>
      <div className="stars" style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {[1, 2, 3, 4, 5].map((estrela) => (
          <span
            key={estrela}
            className={`star ${nota >= estrela ? "active" : ""}`}
            onClick={() => onNota(estrela)}
            style={{ color: nota >= estrela ? "#fbbf24" : "#ddd" }}
          >
            ★
          </span>
        ))}
      </div>
    </div>
  );
}

function Formulario(props: Omit<Props, "enviada">) {
  const semNota = props.nota === 0;
  return (
    <div>
      <Estrelas nota={props.nota} onNota={props.onNota} />
      <div style={{ marginBottom: 16 }}>
        <div style={{ ...legenda, fontWeight: 600 }}>Comentário (opcional)</div>
        <textarea
          value={props.comentario}
          onChange={(e) => props.onComentario(e.target.value)}
          placeholder="Conte-nos sua experiência..."
          maxLength={1000}
          style={{
            width: "100%",
            minHeight: 80,
            padding: 12,
            border: "1px solid #e2e8f0",
            borderRadius: 6,
            fontFamily: "inherit",
            fontSize: 12,
            resize: "vertical",
          }}
        />
      </div>
      <button
        onClick={props.onEnviar}
        disabled={props.salvando || semNota}
        style={{
          width: "100%",
          padding: 12,
          background: semNota ? "#ddd" : "#22c55e",
          color: semNota ? "#999" : "white",
          border: "none",
          borderRadius: 6,
          fontWeight: 600,
          cursor: semNota ? "not-allowed" : "pointer",
          transition: "all 0.3s",
        }}
      >
        {props.salvando ? "Enviando..." : "✉️ Enviar Avaliação"}
      </button>
    </div>
  );
}

/** Quadro "avalie nosso serviço" da página pública de acompanhamento. */
export function AvaliacaoServico(props: Props) {
  return (
    <div
      style={{
        background: "#f0fdf4",
        border: "2px solid #22c55e",
        borderRadius: 8,
        padding: 16,
        marginTop: 24,
      }}
    >
      <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12, fontWeight: 600 }}>
        AVALIE NOSSO SERVIÇO
      </div>
      {props.enviada ? <AvaliacaoEnviada avaliacao={props.enviada} /> : <Formulario {...props} />}
    </div>
  );
}
