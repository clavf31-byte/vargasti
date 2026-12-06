import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ComputadoresPagina } from "@/components/site/ComputadoresPagina";

export const Route = createFileRoute("/computadores")({
  head: () =>
    pageHead({
      path: "/computadores",
      title: "Conserto de computadores e notebooks em Porto Alegre — VargasTI",
      description:
        "Manutenção preventiva, limpeza, troca de pasta térmica, upgrade de SSD e conserto de notebooks e computadores em Porto Alegre. Com coleta e entrega e acompanhamento de cada etapa.",
      crumb: "Computadores e notebooks",
    }),
  component: ComputadoresPagina,
});
