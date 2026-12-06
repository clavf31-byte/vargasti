-- Página pública de acompanhamento/avaliação: o cliente não está logado, então
-- a leitura e a gravação passam por funções com SECURITY DEFINER que devolvem
-- só o necessário (o link usa o id do orçamento, como já acontece hoje).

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
    )
  )
  FROM public.orcamentos o
  LEFT JOIN public.clientes c ON c.id = o.cliente_id
  WHERE o.id = _id;
$$;

CREATE OR REPLACE FUNCTION public.salvar_avaliacao_by_orcamento_id(
  _id uuid,
  _rating integer,
  _comentario text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  orc record;
BEGIN
  IF _rating IS NULL OR _rating < 1 OR _rating > 5 THEN
    RETURN false;
  END IF;

  SELECT id, cliente_id, user_id INTO orc FROM public.orcamentos WHERE id = _id;
  IF NOT FOUND OR orc.cliente_id IS NULL OR orc.user_id IS NULL THEN
    RETURN false;
  END IF;

  -- Só dá para avaliar depois que o serviço foi concluído.
  IF NOT EXISTS (
    SELECT 1 FROM public.ordens_servico s
    WHERE s.orcamento_id = _id AND s.status = 'concluida'
  ) THEN
    RETURN false;
  END IF;

  INSERT INTO public.avaliacoes (orcamento_id, cliente_id, user_id, rating, comentario)
  VALUES (orc.id, orc.cliente_id, orc.user_id, _rating, left(coalesce(_comentario, ''), 1000))
  ON CONFLICT (orcamento_id) DO UPDATE
    SET rating = EXCLUDED.rating,
        comentario = EXCLUDED.comentario,
        updated_at = now();

  RETURN true;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_acompanhamento_by_orcamento_id(uuid) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.salvar_avaliacao_by_orcamento_id(uuid, integer, text) TO anon, authenticated;
