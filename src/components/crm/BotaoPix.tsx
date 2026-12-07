import { useState } from "react";
import QRCode from "qrcode.react";
import { QrCode } from "lucide-react";
import { Janela } from "@/components/ui/janela";
import { EMPRESA } from "@/lib/pdf-generator";
import { lerValor, pixDaEmpresa } from "@/lib/pix";

interface PagamentoPix {
  id: string;
  status: string;
  valor: number;
  referencia?: string | null;
  cliente_nome?: string | null;
}

const moeda = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function mensagemWhatsApp(pag: PagamentoPix, valor: number, codigo: string) {
  const ref = pag.referencia ? ` (${pag.referencia})` : "";
  return [
    `Olá! Segue o PIX${ref}.`,
    "",
    `Valor: ${moeda(valor)}`,
    `Favorecido: ${EMPRESA.nome}`,
    "",
    "PIX copia e cola:",
    codigo,
    "",
    "Assim que cair eu confirmo por aqui e envio o recibo. Obrigado!",
  ].join("\n");
}

function BotaoCopiar({ texto, rotulo, destaque }: { texto: string; rotulo: string; destaque?: boolean }) {
  const [copiado, setCopiado] = useState(false);
  async function copiar() {
    await navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }
  const cor = destaque ? "bg-brand text-black hover:bg-brand/90" : "border border-border text-foreground hover:bg-surface-2";
  return (
    <button onClick={copiar} className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${cor}`}>
      {copiado ? "Copiado!" : rotulo}
    </button>
  );
}

function JanelaPix({ pag, onFechar }: { pag: PagamentoPix; onFechar: () => void }) {
  const [texto, setTexto] = useState(pag.valor.toFixed(2).replace(".", ","));
  const valor = lerValor(texto);
  const valido = valor > 0;
  const codigo = valido ? pixDaEmpresa(valor, `VTI${pag.id.replace(/-/g, "").slice(0, 8)}`) : "";
  const diferente = valido && Math.abs(valor - pag.valor) > 0.009;

  return (
    <Janela
      titulo="Cobrar via PIX"
      subtitulo={[pag.cliente_nome, pag.referencia].filter(Boolean).join(" · ")}
      tamanho="pequena"
      onFechar={onFechar}
      rodape={
        <div className="flex w-full gap-2">
          <BotaoCopiar texto={codigo} rotulo="Copiar código" destaque />
          <BotaoCopiar texto={mensagemWhatsApp(pag, valor, codigo)} rotulo="Copiar mensagem" />
        </div>
      }
    >
      <label className="mb-1 block text-xs text-muted-foreground">Valor a cobrar</label>
      <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2">
        <span className="text-muted-foreground">R$</span>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          inputMode="decimal"
          className="w-full bg-transparent text-xl font-bold text-brand outline-none"
        />
      </div>
      {diferente && (
        <p className="mt-2 text-xs text-warning">
          Diferente do pagamento pendente ({moeda(pag.valor)}). Ao registrar o pagamento com o valor recebido, o saldo
          vira um novo pendente.
        </p>
      )}
      {valido ? (
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="rounded-xl bg-white p-3">
            <QRCode value={codigo} size={190} level="M" />
          </div>
          <p className="break-all rounded-lg bg-surface-2 p-2 font-mono text-[11px] text-muted-foreground">{codigo}</p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">Digite um valor maior que zero.</p>
      )}
    </Janela>
  );
}

/** Só em pagamento pendente: gera o PIX com o valor (editável) para o cliente pagar. */
export function BotaoPix({ pag }: { pag: PagamentoPix }) {
  const [aberta, setAberta] = useState(false);
  if (pag.status !== "pendente") return null;
  return (
    <>
      <button
        onClick={() => setAberta(true)}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-brand/40 text-brand bg-brand/10 rounded-lg hover:bg-brand/20 transition-colors"
        title="Gerar PIX copia e cola com QR code"
      >
        <QrCode className="size-3.5" />
        PIX
      </button>
      {aberta && <JanelaPix pag={pag} onFechar={() => setAberta(false)} />}
    </>
  );
}
