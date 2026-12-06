import { useEffect, useState } from "react";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { Janela } from "@/components/ui/janela";
import {
  obterTarefasServico,
  adicionarTarefa,
  atualizarTarefa,
  deletarTarefa,
  reordenarTarefas,
} from "@/hooks/useServicoTarefas";

interface ServicoTarefasModalProps {
  servicoId: string;
  servicoNome: string;
  onClose: () => void;
}

export function ServicoTarefasModal({ servicoId, servicoNome, onClose }: ServicoTarefasModalProps) {
  const [tarefas, setTarefas] = useState<any[]>([]);
  const [novaDescricao, setNovaDescricao] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    carregarTarefas();
  }, [servicoId]);

  async function carregarTarefas() {
    setLoading(true);
    const data = await obterTarefasServico(servicoId);
    setTarefas(data);
    setLoading(false);
  }

  async function handleAdicionarTarefa() {
    if (!novaDescricao.trim()) return;

    setSaving(true);
    const ordem = Math.max(...tarefas.map((t) => t.ordem), -1) + 1;
    const result = await adicionarTarefa(servicoId, novaDescricao.trim(), ordem);

    if (result.success && result.data) {
      setTarefas([...tarefas, result.data]);
      setNovaDescricao("");
    } else {
      alert("Erro ao adicionar tarefa: " + result.error);
    }
    setSaving(false);
  }

  async function handleAtualizarTarefa(id: string, descricao: string) {
    setSaving(true);
    const result = await atualizarTarefa(id, descricao);

    if (result.success) {
      setTarefas(tarefas.map((t) => (t.id === id ? { ...t, descricao } : t)));
    } else {
      alert("Erro ao atualizar tarefa: " + result.error);
    }
    setSaving(false);
  }

  async function handleDeletarTarefa(id: string) {
    if (!confirm("Remover esta tarefa?")) return;

    setSaving(true);
    const result = await deletarTarefa(id);

    if (result.success) {
      setTarefas(tarefas.filter((t) => t.id !== id));
    } else {
      alert("Erro ao deletar tarefa: " + result.error);
    }
    setSaving(false);
  }

  async function handleReordenar(fromIndex: number, toIndex: number) {
    const newTarefas = [...tarefas];
    const [moved] = newTarefas.splice(fromIndex, 1);
    newTarefas.splice(toIndex, 0, moved);

    const reordered = newTarefas.map((t, idx) => ({ ...t, ordem: idx }));
    setTarefas(reordered);

    setSaving(true);
    const result = await reordenarTarefas(reordered.map((t) => ({ id: t.id, ordem: t.ordem })));
    if (!result.success) {
      alert("Erro ao reordenar: " + result.error);
      await carregarTarefas();
    }
    setSaving(false);
  }

  return (
    <Janela
      titulo="Tarefas do Serviço"
      subtitulo={servicoNome}
      tamanho="media"
      onFechar={onClose}
      rodape={
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-border text-foreground text-sm font-semibold hover:bg-surface-2"
        >
          Fechar
        </button>
      }
    >
      {loading ? (
        <p className="py-5 text-center text-sm text-muted-foreground">Carregando tarefas...</p>
      ) : (
        <div className="space-y-5">
          <ListaTarefas
            tarefas={tarefas}
            desabilitado={saving}
            onAtualizar={handleAtualizarTarefa}
            onDeletar={handleDeletarTarefa}
          />
          <div className="space-y-2 border-t border-border pt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Adicionar Nova Tarefa
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={novaDescricao}
                onChange={(e) => setNovaDescricao(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdicionarTarefa()}
                placeholder="Digite a descrição da tarefa..."
                className="input-base flex-1 text-sm"
                disabled={saving}
              />
              <button
                onClick={handleAdicionarTarefa}
                disabled={!novaDescricao.trim() || saving}
                aria-label="Adicionar tarefa"
                className="inline-flex items-center justify-center rounded-lg bg-brand px-3 text-brand-foreground hover:bg-brand/90 disabled:opacity-50"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Janela>
  );
}

interface TarefaItem {
  id: string;
  descricao: string;
}

function ListaTarefas({
  tarefas,
  desabilitado,
  onAtualizar,
  onDeletar,
}: {
  tarefas: TarefaItem[];
  desabilitado: boolean;
  onAtualizar: (id: string, texto: string) => void;
  onDeletar: (id: string) => void;
}) {
  if (tarefas.length === 0) {
    return (
      <p className="py-5 text-center text-sm text-muted-foreground">
        Nenhuma tarefa adicionada ainda
      </p>
    );
  }
  return (
    <div className="space-y-2">
      {tarefas.map((tarefa) => (
        <div
          key={tarefa.id}
          className="flex items-center gap-3 rounded-lg border border-border bg-surface/60 p-3"
        >
          <GripVertical className="size-4 shrink-0 text-muted-foreground/60" />
          <input
            type="text"
            value={tarefa.descricao}
            onChange={(e) => onAtualizar(tarefa.id, e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none"
            disabled={desabilitado}
          />
          <button
            onClick={() => onDeletar(tarefa.id)}
            disabled={desabilitado}
            aria-label="Remover tarefa"
            className="rounded p-1.5 text-destructive hover:bg-destructive/10 disabled:opacity-50"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
