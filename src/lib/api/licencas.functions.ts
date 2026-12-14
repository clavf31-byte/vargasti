import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Licenças do VargasTI Utility: o banco fica num Supabase próprio. A chave do painel só existe aqui no servidor.
const URL_PADRAO = "https://dajeqgabrwtkmguykuli.supabase.co/functions/v1";

export type Plano = "trial" | "monthly" | "yearly" | "internal" | "custom";

export type Licenca = {
  id: string;
  client_id: string | null;
  client_name: string;
  hostname: string;
  machine_id: string;
  status: "pending" | "active" | "blocked";
  plan: Plano | "pending";
  valid_until: string | null;
  expired: boolean;
  trial_used: boolean;
  app_version: string | null;
  seen_at: string | null;
  created_at: string;
};

export type ClienteLicenciado = { id: string; name: string; blocked?: boolean };
export type Agente = {
  license_id: string;
  client_id: string;
  unit: string;
  seen_at: string;
  cameras: number;
  down: number;
  online: boolean;
};
export type AcessoPainel = { id: string; client_id: string; email: string; active: boolean };
export type Painel = {
  licenses: Licenca[];
  clients?: ClienteLicenciado[];
  agents?: Agente[];
  panel_users?: AcessoPainel[];
};

async function assertAdmin(userId: string) {
  const { data, error } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .order("role", { ascending: true })
    .limit(1);
  if (error || !data?.length || data[0].role !== "admin") {
    throw new Error("Acesso negado: somente administradores.");
  }
}

async function painel<T>(userId: string, corpo: Record<string, unknown>): Promise<T> {
  await assertAdmin(userId);
  const chave = process.env.LICENCAS_API_KEY;
  if (!chave)
    throw new Error("A chave do painel de licenças (LICENCAS_API_KEY) não foi cadastrada.");

  const { data } = await supabaseAdmin.auth.admin.getUserById(userId);
  const resposta = await fetch(`${process.env.LICENCAS_URL || URL_PADRAO}/admin`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-key": chave },
    body: JSON.stringify({ ...corpo, actor: data.user?.email ?? userId }),
  });
  const json = (await resposta.json().catch(() => ({}))) as { error?: string };
  if (resposta.status === 401) throw new Error("O servidor de licenças recusou a chave do painel.");
  if (!resposta.ok) throw new Error(json.error ?? `Servidor de licenças: erro ${resposta.status}.`);
  return json as T;
}

export const listarLicencas = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(({ context }) => painel<Painel>(context.userId, { action: "list" }));

export const liberarLicenca = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      license_id: z.string().uuid(),
      plan: z.enum(["trial", "monthly", "yearly", "internal", "custom"]),
      valid_until: z.string().optional(),
      client: z.object({ name: z.string().min(2), crm_id: z.string() }).optional(),
    }),
  )
  .handler(({ context, data }) =>
    painel<{ ok: true }>(context.userId, { action: "activate", ...data }),
  );

const porId = z.object({ license_id: z.string().uuid() });

export const bloquearLicenca = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(porId.extend({ bloquear: z.boolean() }))
  .handler(({ context, data }) =>
    painel<{ ok: true }>(context.userId, {
      action: data.bloquear ? "block" : "unblock",
      license_id: data.license_id,
    }),
  );

export const gerarCodigo = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(porId)
  .handler(({ context, data }) =>
    painel<{ code: string; expires_at: string }>(context.userId, { action: "gen_code", ...data }),
  );

export const bloquearCliente = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ client_id: z.string().uuid(), bloquear: z.boolean() }))
  .handler(({ context, data }) =>
    painel<{ ok: true }>(context.userId, {
      action: data.bloquear ? "block_client" : "unblock_client",
      client_id: data.client_id,
    }),
  );

export const criarAcessoPainel = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ client_id: z.string().uuid(), email: z.string().email() }))
  .handler(({ context, data }) =>
    painel<{ email: string; password: string }>(context.userId, { action: "panel_user", ...data }),
  );

export const desativarAcessoPainel = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ user_id: z.string().uuid() }))
  .handler(({ context, data }) =>
    painel<{ ok: true }>(context.userId, { action: "panel_user_off", ...data }),
  );
