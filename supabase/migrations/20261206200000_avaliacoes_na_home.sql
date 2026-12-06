-- Avaliações na home do site: só aparecem as que o dono libera, com o nome
-- que ele escolher (nunca o cadastro do cliente). Quem lê sem login só recebe
-- nota, comentário, nome público e data, e só das avaliações liberadas.

ALTER TABLE public.avaliacoes
  ADD COLUMN IF NOT EXISTS publicar_na_home boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS nome_publico text;

ALTER TABLE public.avaliacoes DROP CONSTRAINT IF EXISTS avaliacoes_home_exige_nome_e_comentario;
ALTER TABLE public.avaliacoes
  ADD CONSTRAINT avaliacoes_home_exige_nome_e_comentario
  CHECK (
    NOT publicar_na_home
    OR (
      nome_publico IS NOT NULL AND length(btrim(nome_publico)) > 0
      AND comentario IS NOT NULL AND length(btrim(comentario)) > 0
    )
  );

CREATE OR REPLACE FUNCTION public.listar_avaliacoes_home()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'rating', a.rating,
        'comentario', a.comentario,
        'nome_publico', a.nome_publico,
        'created_at', a.created_at
      )
      ORDER BY a.created_at DESC
    ),
    '[]'::jsonb
  )
  FROM (
    SELECT rating, comentario, nome_publico, created_at
    FROM public.avaliacoes
    WHERE publicar_na_home
    ORDER BY created_at DESC
    LIMIT 12
  ) a;
$$;

GRANT EXECUTE ON FUNCTION public.listar_avaliacoes_home() TO anon, authenticated;

-- Se o cliente avaliar de novo e mudar nota ou comentário, a avaliação sai da
-- home até o dono revisar e liberar outra vez.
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
        publicar_na_home = false,
        updated_at = now();

  RETURN true;
END;
$$;

GRANT EXECUTE ON FUNCTION public.salvar_avaliacao_by_orcamento_id(uuid, integer, text) TO anon, authenticated;
