import { Receipt } from "lucide-react";
import { baixarPDFRecibo } from "@/lib/pdf-recibo";

interface PagamentoRecibo {
  id: string;
  status: string;
  valor: number;
  data_pagamento: string;
  metodo?: string | null;
  referencia?: string | null;
  cliente_nome?: string | null;
  cliente_documento?: string | null;
}

/** Só aparece em pagamento já recebido: pendente não tem recibo. */
export function BotaoRecibo({ pag }: { pag: PagamentoRecibo }) {
  if (pag.status !== "pago") return null;
  return (
    <button
      onClick={() =>
        baixarPDFRecibo({
          numero: `REC-${pag.id.slice(0, 8).toUpperCase()}`,
          clienteNome: pag.cliente_nome || "Cliente",
          clienteDocumento: pag.cliente_documento,
          valor: pag.valor,
          dataPagamento: pag.data_pagamento,
          metodo: pag.metodo,
          referencia: pag.referencia,
        })
      }
      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-border text-foreground rounded-lg hover:bg-surface-2 transition-colors"
      title="Gerar recibo em PDF"
    >
      <Receipt className="size-3.5" />
      Recibo
    </button>
  );
}
