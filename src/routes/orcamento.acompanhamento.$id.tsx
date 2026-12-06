import client from "@/config/client";
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { obterAcompanhamentoPublico, salvarAvaliacaoPublica, type AcompanhamentoPublico } from "@/hooks/useAvaliacao";
import vargasLogo from "@/assets/vargasti-icon.png";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { AvaliacaoServico } from "@/components/AvaliacaoServico";
import { RelatorioPublico } from "@/components/RelatorioPublico";

export const Route = createFileRoute("/orcamento/acompanhamento/$id")({
  head: () => ({
    meta: [
      { title: `Acompanhamento de Orçamento · ${client.name}` },
      { name: "og:title", content: `Acompanhamento de Orçamento · ${client.name}` },
      { name: "og:description", content: "Acompanhe o status do seu equipamento" },
      { name: "og:type", content: "website" },
    ]
  }),
  component: AcompanhamentoPage,
});

function fmtBRL(val: number) {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

function AcompanhamentoPage() {
  const { id } = Route.useParams();

  const [orcamento, setOrcamento] = useState<{
    id: string;
    numero_formatado: string;
    total: number | null;
    data_criacao: string;
    clientes: { nome: string | null };
  } | null>(null);
  const [os, setOs] = useState<AcompanhamentoPublico["os"]>(null);
  const [avaliacao, setAvaliacao] = useState<AcompanhamentoPublico["avaliacao"]>(null);
  const [relatorio, setRelatorio] = useState<AcompanhamentoPublico["relatorio"]>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [comentario, setComentario] = useState("");
  const [savingAvaliacao, setSavingAvaliacao] = useState(false);
  const [avaliacaoEnviada, setAvaliacaoEnviada] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    try {
      setLoading(true);
      // Página pública: o cliente não está logado, então tudo vem de uma função do banco
      // que devolve só o que a página precisa.
      const dados = await obterAcompanhamentoPublico(id);
      if (!dados) throw new Error("Orçamento não encontrado");

      setOrcamento({
        id: dados.id,
        numero_formatado: dados.numero_formatado,
        total: dados.total,
        data_criacao: dados.data_criacao,
        clientes: { nome: dados.cliente_nome },
      });
      setOs(dados.os);
      setRelatorio(dados.relatorio);
      if (dados.avaliacao) {
        setAvaliacao(dados.avaliacao);
        setRating(dados.avaliacao.rating);
        setComentario(dados.avaliacao.comentario || "");
        setAvaliacaoEnviada(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  }

  async function handleEnviarAvaliacao() {
    if (rating === 0) {
      alert("Por favor, selecione uma avaliação com estrelas");
      return;
    }

    if (!orcamento) {
      alert("Orçamento não encontrado");
      return;
    }

    setSavingAvaliacao(true);
    try {
      const result = await salvarAvaliacaoPublica(orcamento.id, rating, comentario.trim());

      if (result.success) {
        setAvaliacaoEnviada(true);
        setAvaliacao({ rating, comentario: comentario.trim() });
        alert("✅ Avaliação enviada com sucesso! Obrigado pelo feedback.");
      } else {
        console.error("❌ Erro ao enviar:", result.error);
        alert("Erro ao enviar avaliação: " + result.error);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Desconhecido";
      console.error("❌ Erro na avaliação:", err, errorMsg);
      alert("Erro: " + errorMsg);
    } finally {
      setSavingAvaliacao(false);
    }
  }

  const statusOs: string = os?.status || "pendente";
  const statusLabels: Record<string, string> = {
    aberta: "👷 Em Andamento",
    concluida: "✅ Concluída",
    cancelada: "❌ Cancelada",
    pendente: "⏳ Aguardando Início",
  };
  const statusLabel = statusLabels[statusOs] || "? Status Desconhecido";

  const statusColors: Record<string, string> = {
    aberta: "#3b82f6",
    concluida: "#22c55e",
    cancelada: "#ef4444",
    pendente: "#f59e0b",
  };
  const statusColor = statusColors[statusOs] || "#6b7280";

  if (loading) {
    return (
      <div style={styles.page}>
        <div style={{ textAlign: "center", color: "#64748b" }}>
          <div style={{ width: 32, height: 32, border: "3px solid #e2e8f0", borderTopColor: "#0bd0d7", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 16px" }} />
          Carregando acompanhamento...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.page}>
        <div style={{ textAlign: "center", color: "#dc2626" }}>
          <AlertCircle size={48} style={{ margin: "0 auto 16px" }} />
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: "16px 0" }}>Erro</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!orcamento) {
    return (
      <div style={styles.page}>
        <div style={{ textAlign: "center", color: "#64748b" }}>
          Orçamento não encontrado
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .star { cursor: pointer; font-size: 32px; margin: 0 4px; transition: all 0.2s; }
        .star:hover, .star.active { transform: scale(1.2); color: #fbbf24; }
      `}</style>

      <div style={styles.header} className="letterhead">
        <div className="letterhead-content" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <img src={vargasLogo} alt="VargasTI" style={{ height: 60 }} />
          <div className="letterhead-text" style={{ flex: 1 }}>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#1e293b" }}>VargasTI</h2>
            <p style={{ margin: "4px 0 0 0", fontSize: 13, color: "#64748b" }}>Soluções em Tecnologia</p>
          </div>
        </div>
        <div style={{ fontSize: 13, color: "#888", textAlign: "center", marginTop: 12, paddingTop: 12, borderTop: "3px solid #0bd0d7" }}>
          <p style={{ margin: "0 0 4px 0" }}>📧 suporte@vargasti.com.br</p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 8px 0", color: "#1e293b" }}>Acompanhe Seu Atendimento</h1>
        <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>Orçamento #{orcamento.numero_formatado}</p>
      </div>

      <div style={styles.card}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: "#888", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>
            Cliente
          </div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{orcamento.clientes?.nome || "—"}</div>
        </div>

        {/* STATUS DO EQUIPAMENTO */}
        {os && (
          <div style={{
            background: "#f0f9ff",
            border: `2px solid ${statusColor}`,
            borderRadius: 8,
            padding: 16,
            marginBottom: 24
          }}>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12, fontWeight: 600 }}>
              STATUS DO EQUIPAMENTO
            </div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12
            }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: statusColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 20
              }}>
                {statusOs === "concluida" ? "✓" : statusOs === "aberta" ? "🔧" : "⏳"}
              </div>
              <div>
                <div style={{ fontSize: 14, color: "#64748b" }}>Status Atual:</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: statusColor }}>
                  {statusLabel}
                </div>
              </div>
            </div>

            {os.tecnico && (
              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>
                👷 Técnico: <strong>{os.tecnico}</strong>
              </div>
            )}

            {os.data_inicio && (
              <div style={{ fontSize: 12, color: "#64748b" }}>
                📅 Iniciado em: <strong>{fmtDate(os.data_inicio)}</strong>
              </div>
            )}
          </div>
        )}

        <RelatorioPublico relatorio={relatorio} />

        {/* SEÇÃO DE AVALIAÇÃO */}
        {os && statusOs === "concluida" && (
          <AvaliacaoServico
            enviada={avaliacaoEnviada ? avaliacao : null}
            nota={rating}
            onNota={setRating}
            comentario={comentario}
            onComentario={setComentario}
            salvando={savingAvaliacao}
            onEnviar={handleEnviarAvaliacao}
          />
        )}

        {/* RESUMO DO ORÇAMENTO */}
        <div style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: 8,
          padding: 16,
          marginTop: 24
        }}>
          <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, marginBottom: 12, textTransform: "uppercase" }}>
            Resumo
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>
            Orçamento: <strong>{orcamento.numero_formatado}</strong>
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>
            Valor: <strong>{fmtBRL(orcamento.total || 0)}</strong>
          </div>
          <div style={{ fontSize: 12, color: "#64748b" }}>
            Criado em: <strong>{fmtDate(orcamento.data_criacao)}</strong>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 24, color: "#888", fontSize: 12 }}>
        <p>Dúvidas? Entre em contato conosco</p>
        <p>📧 suporte@vargasti.com.br</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0f9ff 0%, #f0fdfa 100%)",
    padding: 20,
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    color: "#1e293b",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: 32,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 600,
    margin: "16px 0 8px",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748b",
  },
  card: {
    maxWidth: 600,
    margin: "0 auto",
    background: "white",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
};
