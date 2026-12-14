import { createFileRoute } from "@tanstack/react-router";
import { Copy, KeyRound, Plus, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { ClienteFormInline } from "@/components/crm/ClienteFormInline";
import { ClientesDoPainel } from "@/components/licencas/ClientesDoPainel";
import { Btn, EmptyState, LoadingState, PageHeader } from "@/components/shared";
import { Janela } from "@/components/ui/janela";
import client from "@/config/client";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  bloquearLicenca,
  gerarCodigo,
  liberarLicenca,
  listarLicencas,
  type Licenca,
  type Painel,
  type Plano,
} from "@/lib/api/licencas.functions";

export const Route = createFileRoute("/admin/licencas")({
  head: () => ({ meta: [{ title: `Licenças · ${client.name}` }] }),
  component: LicencasPage,
});

const PLANOS: Record<Plano, string> = {
  trial: "Teste 15 dias",
  monthly: "Mensal",
  yearly: "Anual",
  custom: "Data",
  internal: "Interna",
};

const diasRestantes = (l: Licenca) =>
  l.valid_until ? Math.floor((new Date(l.valid_until).getTime() - Date.now()) / 86_400_000) : null;
const venceLogo = (l: Licenca) => {
  const dias = diasRestantes(l);
  return l.status === "active" && !l.expired && dias !== null && dias <= 7;
};

const FILTROS = {
  aguardando: { rotulo: "Aguardando", testa: (l: Licenca) => l.status === "pending" },
  ativas: { rotulo: "Ativas", testa: (l: Licenca) => l.status === "active" && !l.expired },
  vencendo: {
    rotulo: "Vencem em 7 dias ou vencidas",
    testa: (l: Licenca) => venceLogo(l) || (l.status === "active" && l.expired),
  },
  bloqueadas: { rotulo: "Bloqueadas", testa: (l: Licenca) => l.status === "blocked" },
};
type Filtro = keyof typeof FILTROS;

type Aberta =
  | { tipo: "liberar"; licenca: Licenca }
  | { tipo: "bloquear"; licenca: Licenca }
  | { tipo: "codigo"; licenca: Licenca; codigo: string };

const mensagem = (e: unknown) => (e instanceof Error ? e.message : "Não consegui concluir.");

function situacao(l: Licenca): [string, string] {
  if (l.status === "pending") return ["aguardando", "text-warning"];
  if (l.status === "blocked") return ["bloqueada", "text-destructive"];
  if (l.expired) return ["vencida", "text-destructive"];
  if (!venceLogo(l)) return ["ativa", "text-brand"];
  const dias = diasRestantes(l);
  return [dias === 0 ? "vence hoje" : `vence em ${dias} dia(s)`, "text-warning"];
}

function Situacao({ l }: { l: Licenca }) {
  const [texto, cor] = situacao(l);
  return (
    <span className={`rounded-full border border-current px-2.5 py-0.5 text-xs ${cor}`}>
      {texto}
    </span>
  );
}

function validade(l: Licenca) {
  if (l.valid_until) return new Date(l.valid_until).toLocaleDateString("pt-BR");
  return l.plan === "internal" ? "não vence" : "—";
}

const ultimoAcesso = (l: Licenca) =>
  l.seen_at
    ? new Date(l.seen_at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
    : "—";

type Acoes = {
  ocupado: boolean;
  onAbrir: (a: Aberta) => void;
  onCodigo: (l: Licenca) => void;
  onDesbloquear: (l: Licenca) => void;
};

function AcoesDaLicenca({ l, ocupado, onAbrir, onCodigo, onDesbloquear }: Acoes & { l: Licenca }) {
  if (l.status === "pending") {
    return (
      <Btn size="sm" onClick={() => onAbrir({ tipo: "liberar", licenca: l })}>
        Liberar
      </Btn>
    );
  }
  if (l.status === "blocked") {
    return (
      <Btn size="sm" variant="secondary" disabled={ocupado} onClick={() => onDesbloquear(l)}>
        Desbloquear
      </Btn>
    );
  }
  return (
    <>
      {!l.expired && (
        <Btn size="sm" variant="secondary" disabled={ocupado} onClick={() => onCodigo(l)}>
          Gerar código
        </Btn>
      )}
      <Btn size="sm" variant="secondary" onClick={() => onAbrir({ tipo: "liberar", licenca: l })}>
        Renovar
      </Btn>
      <Btn
        size="sm"
        variant="ghost"
        className="text-destructive"
        onClick={() => onAbrir({ tipo: "bloquear", licenca: l })}
      >
        Bloquear
      </Btn>
    </>
  );
}

const COLUNAS = [
  "Cliente",
  "Computador",
  "Plano",
  "Validade",
  "Último acesso",
  "Versão",
  "Situação",
  "",
];

function LinhaLicenca({ l, ...acoes }: Acoes & { l: Licenca }) {
  return (
    <tr className="border-b border-border last:border-0 [&>td]:whitespace-nowrap [&>td]:px-3 [&>td]:py-2.5">
      <td>{l.client_name || <span className="text-muted-foreground">sem cliente</span>}</td>
      <td title={l.machine_id}>{l.hostname || "—"}</td>
      <td>{l.plan === "pending" ? "—" : PLANOS[l.plan]}</td>
      <td>{validade(l)}</td>
      <td className="text-muted-foreground">{ultimoAcesso(l)}</td>
      <td className="text-muted-foreground">{l.app_version || "—"}</td>
      <td>
        <Situacao l={l} />
      </td>
      <td>
        <div className="flex justify-end gap-2">
          <AcoesDaLicenca l={l} {...acoes} />
        </div>
      </td>
    </tr>
  );
}

function TabelaLicencas({
  licencas,
  filtrando,
  ...acoes
}: Acoes & { licencas: Licenca[] | null; filtrando: boolean }) {
  if (licencas === null) return <LoadingState />;
  if (!licencas.length) {
    return (
      <EmptyState
        icon={KeyRound}
        title={filtrando ? "Nada neste filtro" : "Nenhuma licença ainda"}
        subtitle="O pedido aparece aqui quando o programa é aberto pela primeira vez num computador."
      />
    );
  }
  return (
    <div className="card-graphite overflow-x-auto p-2">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground">
            {COLUNAS.map((t) => (
              <th key={t} className="whitespace-nowrap px-3 py-2 font-semibold">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {licencas.map((l) => (
            <LinhaLicenca key={l.id} l={l} {...acoes} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Executar = (acao: () => Promise<unknown>, sucesso: string) => Promise<void>;

function JanelaAberta({
  aberta,
  ocupado,
  executar,
  onFechar,
}: {
  aberta: Aberta;
  ocupado: boolean;
  executar: Executar;
  onFechar: () => void;
}) {
  const { licenca } = aberta;
  if (aberta.tipo === "liberar") {
    return (
      <LiberarJanela
        licenca={licenca}
        ocupado={ocupado}
        onFechar={onFechar}
        onConfirmar={(dados) =>
          void executar(() => liberarLicenca({ data: dados }), "Licença liberada.")
        }
      />
    );
  }
  if (aberta.tipo === "bloquear") {
    const bloquear = () =>
      void executar(
        () => bloquearLicenca({ data: { license_id: licenca.id, bloquear: true } }),
        "Licença bloqueada.",
      );
    return (
      <Janela
        titulo="Bloquear esta licença?"
        subtitulo={`${licenca.client_name} · ${licenca.hostname}`}
        tamanho="pequena"
        onFechar={onFechar}
        rodape={
          <>
            <Btn variant="secondary" onClick={onFechar}>
              Cancelar
            </Btn>
            <Btn
              variant="secondary"
              className="text-destructive"
              disabled={ocupado}
              onClick={bloquear}
            >
              Bloquear
            </Btn>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          O programa passa a permitir só consulta e não abre de novo. Os dados continuam no
          computador.
        </p>
      </Janela>
    );
  }
  const copiar = () =>
    void navigator.clipboard.writeText(aberta.codigo).then(() => toast.success("Código copiado."));
  return (
    <Janela
      titulo="Código de liberação"
      subtitulo={`${licenca.client_name} · ${licenca.hostname}`}
      tamanho="pequena"
      onFechar={onFechar}
      rodape={
        <Btn variant="secondary" onClick={copiar}>
          <Copy className="size-4" /> Copiar
        </Btn>
      }
    >
      <p className="text-center font-mono text-4xl font-bold tracking-[0.2em] text-brand">
        {aberta.codigo}
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        Cria o primeiro administrador ou recupera a senha. Vale por 30 minutos e uma única vez.
      </p>
    </Janela>
  );
}

function LicencasPage() {
  const [licencas, setLicencas] = useState<Licenca[] | null>(null);
  const [painel, setPainel] = useState<Painel | null>(null);
  const [erro, setErro] = useState("");
  const [filtro, setFiltro] = useState<Filtro | null>(null);
  const [aberta, setAberta] = useState<Aberta | null>(null);
  const [ocupado, setOcupado] = useState(false);

  const carregar = useCallback(async () => {
    try {
      const resposta = await listarLicencas();
      const { licenses } = resposta;
      setPainel(resposta);
      // quem está esperando liberação vem primeiro
      setLicencas(
        [...licenses].sort(
          (a, b) =>
            Number(b.status === "pending") - Number(a.status === "pending") ||
            (a.client_name || "").localeCompare(b.client_name || ""),
        ),
      );
      setErro("");
    } catch (e) {
      setErro(mensagem(e));
      setLicencas([]);
    }
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  async function executar(acao: () => Promise<unknown>, sucesso: string) {
    setOcupado(true);
    try {
      await acao();
      toast.success(sucesso);
      setAberta(null);
      await carregar();
    } catch (e) {
      toast.error(mensagem(e));
    } finally {
      setOcupado(false);
    }
  }

  async function codigo(licenca: Licenca) {
    setOcupado(true);
    try {
      const r = await gerarCodigo({ data: { license_id: licenca.id } });
      setAberta({ tipo: "codigo", licenca, codigo: r.code });
    } catch (e) {
      toast.error(mensagem(e));
    } finally {
      setOcupado(false);
    }
  }

  const visiveis = (licencas ?? []).filter((l) => !filtro || FILTROS[filtro].testa(l));

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          category="Admin"
          title="Licenças"
          icon={KeyRound}
          subtitle="VargasTI Utility · uma licença por computador"
          actions={
            <Btn variant="secondary" onClick={() => void carregar()}>
              <RefreshCw className="size-4" /> Atualizar
            </Btn>
          }
        />

        {erro && (
          <div className="card-graphite border-destructive/50 p-4 text-sm text-destructive">
            {erro}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {(Object.keys(FILTROS) as Filtro[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filtro === f}
              onClick={() => setFiltro(filtro === f ? null : f)}
              className={`card-graphite p-4 text-left ${filtro === f ? "ring-2 ring-select" : ""}`}
            >
              <b className="block text-2xl text-foreground">
                {(licencas ?? []).filter(FILTROS[f].testa).length}
              </b>
              <span className="text-xs text-muted-foreground">{FILTROS[f].rotulo}</span>
            </button>
          ))}
        </div>

        <TabelaLicencas
          licencas={licencas === null ? null : visiveis}
          filtrando={filtro !== null}
          ocupado={ocupado}
          onAbrir={setAberta}
          onCodigo={(l) => void codigo(l)}
          onDesbloquear={(l) =>
            void executar(
              () => bloquearLicenca({ data: { license_id: l.id, bloquear: false } }),
              "Licença desbloqueada.",
            )
          }
        />
        <ClientesDoPainel painel={painel} ocupado={ocupado} executar={executar} />
      </div>

      {aberta && (
        <JanelaAberta
          aberta={aberta}
          ocupado={ocupado}
          executar={executar}
          onFechar={() => setAberta(null)}
        />
      )}
    </AppShell>
  );
}

type Liberacao = {
  license_id: string;
  plan: Plano;
  valid_until?: string;
  client?: { name: string; crm_id: string };
};

function LiberarJanela({
  licenca,
  ocupado,
  onFechar,
  onConfirmar,
}: {
  licenca: Licenca;
  ocupado: boolean;
  onFechar: () => void;
  onConfirmar: (dados: Liberacao) => void;
}) {
  const { user } = useAuth();
  const [clientes, setClientes] = useState<{ id: string; nome: string }[]>([]);
  const [clienteId, setClienteId] = useState("");
  const [plano, setPlano] = useState<Plano>("monthly");
  const [data, setData] = useState("");
  const [cadastrando, setCadastrando] = useState(false);
  const renovando = licenca.status === "active";

  useEffect(() => {
    if (!user) return;
    void supabase
      .from("clientes")
      .select("id, nome")
      .order("nome")
      .then(({ data: linhas, error }) => {
        if (error) toast.error("Não consegui carregar os clientes.");
        setClientes(linhas ?? []);
      });
  }, [user]);

  const escolhido = clientes.find((c) => c.id === clienteId);
  const pronto = (!!escolhido || !!licenca.client_id) && (plano !== "custom" || !!data);

  if (cadastrando && user) {
    return (
      <Janela titulo="Novo cliente" subtitulo={licenca.hostname} alterado onFechar={onFechar}>
        <ClienteFormInline
          userId={user.id}
          isOpen
          onClose={() => setCadastrando(false)}
          onSuccess={(novo) => {
            setClientes((lista) => [...lista, novo].sort((a, b) => a.nome.localeCompare(b.nome)));
            setClienteId(novo.id);
          }}
        />
      </Janela>
    );
  }

  return (
    <Janela
      titulo={renovando ? "Renovar licença" : "Liberar licença"}
      subtitulo={licenca.hostname}
      onFechar={onFechar}
      alterado={!!clienteId}
      rodape={
        <>
          <Btn variant="secondary" onClick={onFechar}>
            Cancelar
          </Btn>
          <Btn
            disabled={!pronto || ocupado}
            onClick={() =>
              onConfirmar({
                license_id: licenca.id,
                plan: plano,
                valid_until: plano === "custom" ? data : undefined,
                client: escolhido ? { name: escolhido.nome, crm_id: escolhido.id } : undefined,
              })
            }
          >
            Confirmar
          </Btn>
        </>
      }
    >
      <label className="block text-xs text-muted-foreground">
        Cliente (do cadastro do CRM)
        <select
          value={clienteId}
          onChange={(e) => setClienteId(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
        >
          <option value="">
            {licenca.client_id ? `Manter: ${licenca.client_name}` : "Escolha…"}
          </option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </label>

      <Btn
        type="button"
        size="sm"
        variant="ghost"
        className="mt-2"
        onClick={() => setCadastrando(true)}
      >
        <Plus className="size-4" /> Novo cliente
      </Btn>

      <p className="mt-4 text-xs text-muted-foreground">Plano</p>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {(Object.keys(PLANOS) as Plano[]).map((p) => (
          <Btn
            key={p}
            type="button"
            size="sm"
            variant="secondary"
            aria-pressed={plano === p}
            disabled={p === "trial" && licenca.trial_used}
            title={
              p === "trial" && licenca.trial_used ? "Este computador já usou o teste" : undefined
            }
            className={plano === p ? "ring-2 ring-select" : ""}
            onClick={() => setPlano(p)}
          >
            {PLANOS[p]}
          </Btn>
        ))}
      </div>

      {plano === "custom" && (
        <label className="mt-4 block text-xs text-muted-foreground">
          Válida até
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>
      )}
    </Janela>
  );
}
