import { useState, useEffect } from "react";
import { Janela } from "@/components/ui/janela";
import { obterModelos } from "@/hooks/useOrcamentoModelos";

interface ModeloSelectorModalProps {
  userId: string;
  onSelect: (itens: any[]) => void;
  onClose: () => void;
}

export function ModeloSelectorModal({ userId, onSelect, onClose }: ModeloSelectorModalProps) {
  const [modelos, setModelos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarModelos();
  }, [userId]);

  async function carregarModelos() {
    setLoading(true);
    const data = await obterModelos(userId);
    setModelos(data);
    setLoading(false);
  }

  return (
    <Janela titulo="Usar Modelo de Orçamento" tamanho="media" onFechar={onClose}>
      {loading ? (
        <div className="text-center text-muted-foreground py-8">Carregando modelos...</div>
      ) : modelos.length === 0 ? (
        <div className="text-center text-muted-foreground py-8">
          <p>Nenhum modelo criado.</p>
          <p className="text-xs mt-2">
            Acesse <strong>Modelos de Orçamento</strong> para criar um.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {modelos.map((modelo) => (
            <button
              key={modelo.id}
              onClick={() => {
                onSelect(modelo.itens || []);
                onClose();
              }}
              className="w-full text-left p-3 border border-border rounded-lg hover:bg-surface/50 hover:border-select/30 transition-colors"
            >
              <div className="font-medium text-foreground">{modelo.nome}</div>
              {modelo.descricao && (
                <div className="text-xs text-muted-foreground mt-1">{modelo.descricao}</div>
              )}
              {modelo.itens && modelo.itens.length > 0 && (
                <div className="text-xs text-muted-foreground mt-2 space-y-0.5">
                  {modelo.itens.map((item: any, idx: number) => (
                    <div key={idx}>✓ {item.descricao}</div>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </Janela>
  );
}
