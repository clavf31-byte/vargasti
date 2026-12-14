import { Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Etiqueta } from "@/components/licencas/Etiqueta";
import { validadeDoCliente } from "@/components/licencas/validade";
import { Btn } from "@/components/shared";
import { Janela } from "@/components/ui/janela";
import {
  bloquearCliente,
  criarAcessoPainel,
  desativarAcessoPainel,
  type AcessoPainel,
  type Agente,
  type ClienteLicenciado,
  type Licenca,
  type Painel,
} from "@/lib/api/licencas.functions";

type Executar = (acao: () => Promise<unknown>, sucesso: string) => Promise<void>;
type Aberta =
  { tipo: "bloquear"; cliente: ClienteLicenciado } | { tipo: "acesso"; cliente: ClienteLicenciado };

const PAINEL = "https://vargasti.com.br/painel.html";

function situacaoDosAgentes(agentes: Agente[]): [string, string] {
  if (!agentes.length) return ["Sem agente", "text-muted-foreground"];
  const parados = agentes.filter((a) => !a.online);
  if (parados.length)
    return [
      parados.length > 1 ? `${parados.length} agentes parados` : "Agente parado",
      "text-destructive",
    ];
  const fora = agentes.reduce((soma, a) => soma + a.down, 0);
  if (fora) return [`Agente ativo · ${fora} câmera(s) fora`, "text-warning"];
  return ["Agente ativo", "text-brand"];
}

function Linha({
  cliente,
  licencas,
  agentes,
  acessos,
  ocupado,
  executar,
  onAbrir,
}: {
  cliente: ClienteLicenciado;
  licencas: Licenca[];
  agentes: Agente[];
  acessos: AcessoPainel[];
  ocupado: boolean;
  executar: Executar;
  onAbrir: (a: Aberta) => void;
}) {
  const [texto, cor] = situacaoDosAgentes(agentes);
  const [vence, corDaValidade] = validadeDoCliente(licencas);
  const desbloquear = () =>
    void executar(
      () => bloquearCliente({ data: { client_id: cliente.id, bloquear: false } }),
      "Cliente reativado.",
    );
  return (
    <tr className="border-b border-border last:border-0 [&>td]:px-3 [&>td]:py-2.5">
      <td>
        {cliente.name}
        {cliente.blocked && <span className="ml-2 text-xs text-destructive">bloqueado</span>}
      </td>
      <td className={`whitespace-nowrap ${corDaValidade}`}>{vence}</td>
      <td>
        <Etiqueta texto={texto} cor={cor} />
      </td>
      <td className="text-muted-foreground">
        {acessos.map((a) => a.email).join(", ") || "sem acesso"}
      </td>
      <td>
        <div className="flex justify-end gap-2 whitespace-nowrap">
          <Btn size="sm" variant="secondary" onClick={() => onAbrir({ tipo: "acesso", cliente })}>
            Acesso ao painel
          </Btn>
          {cliente.blocked ? (
            <Btn size="sm" variant="secondary" disabled={ocupado} onClick={desbloquear}>
              Desbloquear cliente
            </Btn>
          ) : (
            <Btn
              size="sm"
              variant="ghost"
              className="text-destructive"
              onClick={() => onAbrir({ tipo: "bloquear", cliente })}
            >
              Bloquear cliente
            </Btn>
          )}
        </div>
      </td>
    </tr>
  );
}

function JanelaBloquear({
  cliente,
  ocupado,
  executar,
  onFechar,
}: {
  cliente: ClienteLicenciado;
  ocupado: boolean;
  executar: Executar;
  onFechar: () => void;
}) {
  const bloquear = async () => {
    await executar(
      () => bloquearCliente({ data: { client_id: cliente.id, bloquear: true } }),
      "Cliente bloqueado.",
    );
    onFechar();
  };
  return (
    <Janela
      titulo="Bloquear este cliente?"
      subtitulo={cliente.name}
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
            onClick={() => void bloquear()}
          >
            Bloquear
          </Btn>
        </>
      }
    >
      <p className="text-sm text-muted-foreground">
        Todos os programas e agentes deste cliente param, o painel dele mostra “Serviço desativado”
        e as miniaturas guardadas são apagadas. Desbloqueando, tudo volta sem reinstalar.
      </p>
    </Janela>
  );
}

function SenhaProvisoria({ email, senha }: { email: string; senha: string }) {
  const texto = `Painel: ${PAINEL}\nE-mail: ${email}\nSenha provisória: ${senha}`;
  const copiar = () =>
    void navigator.clipboard.writeText(texto).then(() => toast.success("Dados copiados."));
  return (
    <div className="mt-4 space-y-3">
      <pre className="whitespace-pre-wrap rounded-lg border border-border p-3 text-sm">{texto}</pre>
      <Btn type="button" size="sm" variant="secondary" onClick={copiar}>
        <Copy className="size-4" /> Copiar para enviar
      </Btn>
      <p className="text-xs text-muted-foreground">
        A senha aparece só agora. O cliente cria a dele no primeiro acesso.
      </p>
    </div>
  );
}

function JanelaAcesso({
  cliente,
  acessos,
  ocupado,
  executar,
  onFechar,
}: {
  cliente: ClienteLicenciado;
  acessos: AcessoPainel[];
  ocupado: boolean;
  executar: Executar;
  onFechar: () => void;
}) {
  const [email, setEmail] = useState("");
  const [criado, setCriado] = useState<{ email: string; password: string } | null>(null);
  const criar = (para: string) =>
    void executar(async () => {
      setCriado(await criarAcessoPainel({ data: { client_id: cliente.id, email: para } }));
    }, "Senha provisória gerada.");
  return (
    <Janela titulo="Acesso ao painel" subtitulo={cliente.name} onFechar={onFechar}>
      {acessos.map((a) => (
        <div key={a.id} className="mb-2 flex items-center justify-between gap-2 text-sm">
          <span>{a.email}</span>
          <span className="flex gap-2">
            <Btn size="sm" variant="secondary" disabled={ocupado} onClick={() => criar(a.email)}>
              Nova senha
            </Btn>
            <Btn
              size="sm"
              variant="ghost"
              className="text-destructive"
              disabled={ocupado}
              onClick={() =>
                void executar(
                  () => desativarAcessoPainel({ data: { user_id: a.id } }),
                  "Acesso removido.",
                )
              }
            >
              Remover
            </Btn>
          </span>
        </div>
      ))}
      <label className="mt-3 block text-xs text-muted-foreground">
        E-mail de quem vai acompanhar
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
        />
      </label>
      <Btn
        type="button"
        size="sm"
        className="mt-3"
        disabled={ocupado || !email.includes("@")}
        onClick={() => criar(email.trim())}
      >
        Criar acesso
      </Btn>
      {criado && <SenhaProvisoria email={criado.email} senha={criado.password} />}
    </Janela>
  );
}

type Geral = { ocupado: boolean; executar: Executar };

export function ClientesDoPainel({ painel, ...geral }: Geral & { painel: Painel | null }) {
  // o servidor antigo já manda os clientes, mas não os agentes: sem eles os botões falhariam
  if (!painel?.agents || !painel.clients?.length) return null;
  return (
    <TabelaClientes
      clientes={[...painel.clients].sort((a, b) => a.name.localeCompare(b.name))}
      licencas={painel.licenses}
      agentes={painel.agents}
      acessos={painel.panel_users ?? []}
      {...geral}
    />
  );
}

function TabelaClientes({
  clientes,
  licencas,
  agentes,
  acessos,
  ocupado,
  executar,
}: Geral & {
  clientes: ClienteLicenciado[];
  licencas: Licenca[];
  agentes: Agente[];
  acessos: AcessoPainel[];
}) {
  const [aberta, setAberta] = useState<Aberta | null>(null);
  const ativosDe = (id: string) => acessos.filter((a) => a.client_id === id && a.active);
  return (
    <div className="card-graphite overflow-x-auto p-2">
      <h2 className="px-3 py-2 text-sm font-semibold">Clientes</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground">
            {["Cliente", "Validade", "Agente", "Acesso ao painel", ""].map((t) => (
              <th key={t} className="px-3 py-2 font-semibold">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <Linha
              key={c.id}
              cliente={c}
              licencas={licencas.filter((l) => l.client_id === c.id)}
              agentes={agentes.filter((a) => a.client_id === c.id)}
              acessos={ativosDe(c.id)}
              ocupado={ocupado}
              executar={executar}
              onAbrir={setAberta}
            />
          ))}
        </tbody>
      </table>
      {aberta?.tipo === "bloquear" && (
        <JanelaBloquear
          cliente={aberta.cliente}
          ocupado={ocupado}
          executar={executar}
          onFechar={() => setAberta(null)}
        />
      )}
      {aberta?.tipo === "acesso" && (
        <JanelaAcesso
          cliente={aberta.cliente}
          acessos={ativosDe(aberta.cliente.id)}
          ocupado={ocupado}
          executar={executar}
          onFechar={() => setAberta(null)}
        />
      )}
    </div>
  );
}
