import { useRef, useState } from "react";
import QRCode from "qrcode.react";
import { Copy, Download, Mail, MessageCircle, Smartphone } from "lucide-react";
import type { Canal } from "@/lib/crm/canaisEnvio";

interface Props {
  url: string;
  rotulo: string;
  arquivoQr: string;
  mensagem: string;
  canais: Canal[];
  email?: string | null;
  telefone?: string | null;
  ocupado: boolean;
  onEnviar: (canal: Canal, telefone: string) => void;
}

const CANAIS = {
  whatsapp: { nome: "WhatsApp", Icone: MessageCircle, cor: "bg-[#25d366] text-white" },
  email: {
    nome: "E-mail",
    Icone: Mail,
    cor: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  },
  sms: {
    nome: "SMS",
    Icone: Smartphone,
    cor: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  },
} as const;

function QrCodigo({ url, arquivo }: { url: string; arquivo: string }) {
  const caixa = useRef<HTMLDivElement>(null);

  function baixar() {
    const canvas = caixa.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = arquivo;
    link.click();
  }

  return (
    <div className="w-full max-w-[260px] shrink-0 space-y-2">
      <div ref={caixa} className="rounded-lg bg-white p-3 [&_canvas]:h-auto! [&_canvas]:w-full!">
        <QRCode value={url} size={400} level="H" />
      </div>
      <button
        type="button"
        onClick={baixar}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-2"
      >
        <Download className="size-3.5" /> Baixar QR code
      </button>
    </div>
  );
}

function LinkCopiavel({ url }: { url: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="flex gap-2">
      <code
        className="min-w-0 flex-1 truncate rounded-lg bg-black/25 px-3 py-3 text-xs text-brand"
        title={url}
      >
        {url}
      </code>
      <button
        type="button"
        onClick={copiar}
        className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground hover:bg-brand/90"
      >
        <Copy className="size-3.5" /> {copiado ? "Copiado!" : "Copiar"}
      </button>
    </div>
  );
}

function BotoesCanais({ props, telefone }: { props: Props; telefone: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {props.canais.map((canal) => {
        const { nome, Icone, cor } = CANAIS[canal];
        const falta = canal === "email" ? !props.email : !telefone;
        return (
          <button
            key={canal}
            type="button"
            disabled={props.ocupado || falta}
            onClick={() => props.onEnviar(canal, telefone)}
            title={
              falta ? `Sem ${canal === "email" ? "e-mail" : "telefone"} para enviar` : undefined
            }
            className={`inline-flex min-w-32 flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${cor}`}
          >
            <Icone className="size-4" /> {nome}
          </button>
        );
      })}
    </div>
  );
}

export function CompartilharAba(props: Props) {
  const [digitado, setDigitado] = useState("");
  const precisaTelefone = !props.telefone && props.canais.some((c) => c !== "email");
  const telefone = props.telefone || digitado;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row">
      <QrCodigo url={props.url} arquivo={props.arquivoQr} />
      <div className="min-w-0 flex-1 space-y-6">
        <section className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {props.rotulo}
          </p>
          <LinkCopiavel url={props.url} />
        </section>

        <section className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Enviar por
          </p>
          <BotoesCanais props={props} telefone={telefone} />
          {precisaTelefone && (
            <div className="rounded-lg border border-warning/40 bg-warning/10 p-3 text-xs text-warning">
              Este cliente não tem telefone cadastrado. Digite o número para enviar agora:
              <input
                value={digitado}
                onChange={(e) => setDigitado(e.target.value)}
                inputMode="tel"
                placeholder="(11) 99999-9999"
                className="input-base mt-2 w-full text-sm"
              />
            </div>
          )}
        </section>

        <details className="rounded-lg bg-surface/60 p-3">
          <summary className="cursor-pointer text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Ver prévia da mensagem
          </summary>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {props.mensagem}
          </p>
        </details>
      </div>
    </div>
  );
}
