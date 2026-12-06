import { useState } from "react";
import { Janela } from "@/components/ui/janela";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useOrcamentoCompartilhamento } from "@/hooks/useOrcamentoCompartilhamento";
import { urlDoCanal, type Canal } from "@/lib/crm/canaisEnvio";
import { CompartilharAba } from "./CompartilharAba";

interface OrcamentoCompartilhamentoProps {
  orcamento: {
    id: string;
    numero_formatado: string;
    total: number;
  };
  cliente: {
    id: string;
    nome: string;
    email?: string;
    telefone?: string;
  };
  approvalUrl: string;
  onClose: () => void;
  onCompartilhado?: (canal: string) => void;
  showEvaluationLink?: boolean;
}

const classeAba =
  "rounded-none border-b-2 border-transparent px-4 py-3 text-sm data-[state=active]:border-brand data-[state=active]:bg-transparent data-[state=active]:text-brand data-[state=active]:shadow-none";

export function OrcamentoCompartilhamento({
  orcamento,
  cliente,
  approvalUrl,
  onClose,
  onCompartilhado,
  showEvaluationLink = true,
}: OrcamentoCompartilhamentoProps) {
  const [ocupado, setOcupado] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const { rastrearCompartilhamento, gerarMensagemProfissional } = useOrcamentoCompartilhamento();

  const baseUrl =
    (import.meta.env.VITE_APP_URL as string | undefined)?.replace(/\/$/, "") ||
    window.location.origin;
  const avaliacaoUrl = `${baseUrl}/orcamento/acompanhamento/${orcamento.id}`;

  const msgAprovacao = gerarMensagemProfissional(
    cliente.nome,
    orcamento.numero_formatado,
    orcamento.total,
    approvalUrl,
  );
  const msgAvaliacao = `Olá ${cliente.nome}!\n\nGostaríamos de saber sua opinião sobre nosso atendimento. Clique no link abaixo para avaliar:\n\n${avaliacaoUrl}\n\nSua avaliação é muito importante para nós!\n\nAtenciosamente,\nVargasTI`;

  async function enviarAprovacao(canal: Canal, telefone: string) {
    setOcupado(true);
    setAviso(null);
    try {
      // O registro é auxiliar: se falhar, avisa mas não impede o envio.
      const registro = await rastrearCompartilhamento(orcamento.id, cliente.id, canal);
      if (!registro.success)
        setAviso("Compartilhamento aberto, mas não foi possível registrar no histórico.");
      const mensagem =
        canal === "sms"
          ? `Olá ${cliente.nome}, seu orçamento #${orcamento.numero_formatado} está pronto. Clique: ${approvalUrl}`
          : msgAprovacao;
      const assunto = `Orçamento #${orcamento.numero_formatado} - VargasTI`;
      window.open(
        urlDoCanal(canal, { telefone, email: cliente.email, mensagem, assunto }),
        "_blank",
      );
      onCompartilhado?.(canal);
    } finally {
      setOcupado(false);
    }
  }

  async function enviarAvaliacao(canal: Canal, telefone: string) {
    const registro = await rastrearCompartilhamento(orcamento.id, cliente.id, canal, "avaliacao");
    if (!registro.success)
      setAviso("Compartilhamento aberto, mas não foi possível registrar no histórico.");
    const assunto = `Avalie nosso atendimento - Orçamento #${orcamento.numero_formatado}`;
    window.open(
      urlDoCanal(canal, { telefone, email: cliente.email, mensagem: msgAvaliacao, assunto }),
      "_blank",
    );
    onCompartilhado?.(canal);
  }

  const contato = { email: cliente.email, telefone: cliente.telefone, ocupado };

  return (
    <Janela
      titulo={`Compartilhar orçamento ${orcamento.numero_formatado}`}
      subtitulo={cliente.nome}
      onFechar={onClose}
      tamanho="cheia"
    >
      <Tabs defaultValue="aprovacao">
        {showEvaluationLink && (
          <TabsList className="mb-5 h-auto w-full justify-start gap-1 rounded-none border-b border-border bg-transparent p-0">
            <TabsTrigger value="aprovacao" className={classeAba}>
              Aprovação
            </TabsTrigger>
            <TabsTrigger value="avaliacao" className={classeAba}>
              Avaliação
            </TabsTrigger>
          </TabsList>
        )}

        {aviso && (
          <p className="mx-auto mb-4 max-w-5xl rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-warning">
            {aviso}
          </p>
        )}
        <TabsContent
          value="aprovacao"
          className="mt-0 animate-in fade-in slide-in-from-right-3 duration-200"
        >
          <CompartilharAba
            {...contato}
            url={approvalUrl}
            rotulo="Link para o cliente aprovar"
            arquivoQr={`orcamento-${orcamento.numero_formatado}-qrcode.png`}
            mensagem={msgAprovacao}
            canais={["whatsapp", "email", "sms"]}
            onEnviar={enviarAprovacao}
          />
        </TabsContent>
        {showEvaluationLink && (
          <TabsContent
            value="avaliacao"
            className="mt-0 animate-in fade-in slide-in-from-right-3 duration-200"
          >
            <CompartilharAba
              {...contato}
              url={avaliacaoUrl}
              rotulo="Link para o cliente avaliar o atendimento"
              arquivoQr={`orcamento-${orcamento.numero_formatado}-avaliacao-qrcode.png`}
              mensagem={msgAvaliacao}
              canais={["whatsapp", "email"]}
              onEnviar={enviarAvaliacao}
            />
          </TabsContent>
        )}
      </Tabs>
    </Janela>
  );
}
