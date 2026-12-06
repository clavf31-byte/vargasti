-- Histórico de envios: distingue o link de aprovação do link de avaliação.
-- Em vez de abrir o CHECK de `canal` (que continua só whatsapp/email/sms/qrcode),
-- ganha uma coluna `tipo`. Os registros antigos são todos de aprovação.

ALTER TABLE public.orcamento_compartilhamento
  ADD COLUMN IF NOT EXISTS tipo text NOT NULL DEFAULT 'aprovacao';

ALTER TABLE public.orcamento_compartilhamento
  DROP CONSTRAINT IF EXISTS orcamento_compartilhamento_tipo_check;
ALTER TABLE public.orcamento_compartilhamento
  ADD CONSTRAINT orcamento_compartilhamento_tipo_check
  CHECK (tipo IN ('aprovacao', 'avaliacao'));

CREATE INDEX IF NOT EXISTS idx_orc_compart_tipo
  ON public.orcamento_compartilhamento(tipo);
