import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { MapaProcessosPagina } from "@/components/site/MapaProcessosPagina";

export const Route = createFileRoute("/mapa-de-processos")({
  head: () =>
    pageHead({
      path: "/mapa-de-processos",
      image: "/og/mapa-de-processos.jpg",
      title: "Mapa de Processos para empresas e escolas — VargasTI",
      description:
        "Registre as rotinas da sua empresa passo a passo, com revisão e aprovação, num lugar que toda a equipe consulta. Teste grátis por 15 dias.",
      crumb: "Mapa de Processos",
    }),
  component: MapaProcessosPagina,
});
