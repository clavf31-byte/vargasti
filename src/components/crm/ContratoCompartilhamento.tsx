import { useState } from "react";
import { Copy, Mail, MessageCircle, Download, FileText } from "lucide-react";
import QRCode from "qrcode.react";
import { sendContractAccessEmail } from "@/lib/api/sendContractAccessEmail";
import { Janela } from "@/components/ui/janela";

interface ContratoCompartilhamentoProps {
  contrato: {
    id: string;
    titulo: string;
    conteudo?: string;
  };
  cliente: {
    nome: string;
    email?: string;
    telefone?: string;
  };
  shareUrl: string;
  onClose: () => void;
}

export function ContratoCompartilhamento({
  contrato,
  cliente,
  shareUrl,
  onClose,
}: ContratoCompartilhamentoProps) {
  const [copying, setCopying] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [emailEnvio, setEmailEnvio] = useState(cliente.email || "");
  const [enviado, setEnviado] = useState(false);

  const handleCopiar = async () => {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setTimeout(() => setCopying(false), 2000);
    } catch {
      setCopying(false);
    }
  };

  const handleCompartilhar = (canal: "whatsapp" | "email") => {
    setActionLoading(true);
    try {
      const mensagem = `Olá ${cliente.nome}!\n\nSeu contrato "${contrato.titulo}" está pronto para revisão.\n\nClique no link abaixo para visualizar:\n\n${shareUrl}\n\nAtenciosamente,\nVargasTI`;

      if (canal === "whatsapp" && cliente.telefone) {
        const urlWA = `https://wa.me/${cliente.telefone.replace(/\D/g, "")}?text=${encodeURIComponent(mensagem)}`;
        window.open(urlWA, "_blank");
      } else if (canal === "email" && cliente.email) {
        const assunto = `Seu Contrato: ${contrato.titulo}`;
        const corpo = encodeURIComponent(mensagem);
        const urlEmail = `mailto:${cliente.email}?subject=${encodeURIComponent(assunto)}&body=${corpo}`;
        window.open(urlEmail, "_blank");
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handleEnviarSeguro = async () => {
    if (!emailEnvio.trim()) {
      alert("Preencha o email");
      return;
    }

    setActionLoading(true);
    try {
      const result = await sendContractAccessEmail({
        data: {
          contractId: contrato.id,
          contractTitle: contrato.titulo,
          clientEmail: emailEnvio,
          clientName: cliente.nome,
          senderName: "VargasTI",
        },
      });

      if (result.success) {
        setEnviado(true);
        alert("Email enviado com sucesso!");
      }
    } catch (err) {
      console.error("Erro ao enviar email:", err);
      alert("Erro ao enviar email: " + (err instanceof Error ? err.message : ""));
    } finally {
      setActionLoading(false);
    }
  };

  const downloadQRCode = () => {
    const qrElement = document.getElementById("qrcode-contrato");
    if (qrElement) {
      const canvas = qrElement.querySelector("canvas");
      if (canvas) {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = `contrato-${contrato.titulo}-qrcode.png`;
        link.click();
      }
    }
  };

  const downloadPDF = () => {
    setActionLoading(true);
    try {
      const printWindow = window.open("", "", "height=400,width=800");
      if (!printWindow) {
        alert("Por favor, desabilite o bloqueador de pop-ups para gerar PDF");
        setActionLoading(false);
        return;
      }

      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>${contrato.titulo}</title>
            <style>
              body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; margin: 40px; }
              h1 { text-align: center; margin-bottom: 10px; font-size: 24px; }
              .meta { text-align: center; color: #666; margin-bottom: 30px; border-bottom: 1px solid #ddd; padding-bottom: 20px; }
              .content { white-space: pre-wrap; margin-top: 30px; font-family: 'Courier New', monospace; font-size: 11px; line-height: 1.5; }
              p { margin: 5px 0; }
            </style>
          </head>
          <body>
            <h1>${contrato.titulo}</h1>
            <div class="meta">
              <p><strong>Cliente:</strong> ${cliente.nome}</p>
              <p><strong>Gerado em:</strong> ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}</p>
            </div>
            <div class="content">${(contrato.conteudo || "Conteúdo não disponível").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
          </body>
        </html>
      `;

      printWindow.document.write(html);
      printWindow.document.close();

      setTimeout(() => {
        printWindow.print();
        setActionLoading(false);
      }, 250);
    } catch (e) {
      console.error("Erro ao gerar PDF:", e);
      alert("Erro ao gerar PDF. Verifique o console.");
      setActionLoading(false);
    }
  };

  const botaoSecundario =
    "inline-flex flex-1 min-w-32 items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <Janela
      titulo="Compartilhar contrato"
      subtitulo={`${contrato.titulo} · ${cliente.nome}`}
      onFechar={onClose}
      tamanho="cheia"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row">
        <div className="w-full max-w-[260px] shrink-0 space-y-2">
          <div
            id="qrcode-contrato"
            className="rounded-lg bg-white p-3 [&_canvas]:h-auto! [&_canvas]:w-full!"
          >
            <QRCode value={shareUrl} size={400} level="H" />
          </div>
          <button
            type="button"
            onClick={downloadQRCode}
            className={`${botaoSecundario} w-full py-2 text-xs`}
          >
            <Download className="size-3.5" /> Baixar QR code
          </button>
        </div>

        <div className="min-w-0 flex-1 space-y-6">
          <section className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Link do contrato
            </p>
            <div className="flex gap-2">
              <code
                className="min-w-0 flex-1 truncate rounded-lg bg-black/25 px-3 py-3 text-xs text-brand"
                title={shareUrl}
              >
                {shareUrl}
              </code>
              <button
                type="button"
                onClick={handleCopiar}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground hover:bg-brand/90"
              >
                <Copy className="size-3.5" /> {copying ? "Copiado!" : "Copiar"}
              </button>
            </div>
          </section>

          {enviado ? (
            <section className="rounded-lg border border-success/40 bg-success/10 p-4 text-sm text-success">
              E-mail enviado com sucesso para {emailEnvio}.
              <p className="mt-1 text-xs text-muted-foreground">
                O cliente receberá um link seguro, válido por 7 dias.
              </p>
            </section>
          ) : (
            <section className="space-y-2 rounded-lg border border-border bg-surface/60 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                Envio seguro por e-mail
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={emailEnvio}
                  onChange={(e) => setEmailEnvio(e.target.value)}
                  placeholder="E-mail do cliente"
                  className="input-base min-w-0 flex-1 text-sm"
                />
                <button
                  type="button"
                  onClick={handleEnviarSeguro}
                  disabled={actionLoading || !emailEnvio.trim()}
                  className="shrink-0 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground hover:bg-brand/90 disabled:opacity-50"
                >
                  {actionLoading ? "Enviando..." : "Enviar link seguro"}
                </button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Link válido por 7 dias. Enviado apenas para este e-mail.
              </p>
            </section>
          )}

          <section className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Outras formas
            </p>
            <div className="flex flex-wrap gap-2">
              {cliente.telefone && (
                <button
                  type="button"
                  onClick={() => handleCompartilhar("whatsapp")}
                  disabled={actionLoading}
                  className="inline-flex flex-1 min-w-32 items-center justify-center gap-2 rounded-lg bg-[#25d366] px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"
                >
                  <MessageCircle className="size-4" /> WhatsApp
                </button>
              )}
              {cliente.email && (
                <button
                  type="button"
                  onClick={() => handleCompartilhar("email")}
                  disabled={actionLoading}
                  className={botaoSecundario}
                >
                  <Mail className="size-4" /> E-mail comum
                </button>
              )}
              <button
                type="button"
                onClick={downloadPDF}
                disabled={actionLoading}
                className={botaoSecundario}
              >
                <FileText className="size-4" /> {actionLoading ? "Gerando PDF..." : "Baixar PDF"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </Janela>
  );
}
