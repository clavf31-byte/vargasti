-- Relatório do serviço: o dono escreve em 5 seções e decide se o cliente vê no
-- link de acompanhamento. Só o dono lê e escreve na tabela; quem está sem login
-- recebe o relatório apenas pela função de acompanhamento, e só se publicado.

CREATE TABLE IF NOT EXISTS public.relatorios_servico (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  orcamento_id   uuid NOT NULL UNIQUE REFERENCES public.orcamentos(id) ON DELETE CASCADE,
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  diagnostico    text NOT NULL DEFAULT '',
  correcoes      text NOT NULL DEFAULT '',
  configuracoes  text NOT NULL DEFAULT '',
  testes         text NOT NULL DEFAULT '',
  situacao_atual text NOT NULL DEFAULT '',
  publicado      boolean NOT NULL DEFAULT false,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.relatorios_servico ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "relatorios_servico_dono" ON public.relatorios_servico;
CREATE POLICY "relatorios_servico_dono"
  ON public.relatorios_servico FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.get_acompanhamento_by_orcamento_id(_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'id', o.id,
    'numero_formatado', o.numero_formatado,
    'total', o.total,
    'data_criacao', o.data_criacao,
    'cliente_nome', c.nome,
    'os', (
      SELECT jsonb_build_object(
        'status', s.status,
        'tecnico', s.tecnico,
        'data_inicio', s.data_inicio
      )
      FROM public.ordens_servico s
      WHERE s.orcamento_id = o.id
      ORDER BY s.created_at DESC
      LIMIT 1
    ),
    'avaliacao', (
      SELECT jsonb_build_object('rating', a.rating, 'comentario', a.comentario)
      FROM public.avaliacoes a
      WHERE a.orcamento_id = o.id
    ),
    'relatorio', (
      SELECT jsonb_build_object(
        'diagnostico', r.diagnostico,
        'correcoes', r.correcoes,
        'configuracoes', r.configuracoes,
        'testes', r.testes,
        'situacao_atual', r.situacao_atual,
        'atualizado_em', r.updated_at
      )
      FROM public.relatorios_servico r
      WHERE r.orcamento_id = o.id AND r.publicado
    )
  )
  FROM public.orcamentos o
  LEFT JOIN public.clientes c ON c.id = o.cliente_id
  WHERE o.id = _id;
$$;

GRANT EXECUTE ON FUNCTION public.get_acompanhamento_by_orcamento_id(uuid) TO anon, authenticated;
