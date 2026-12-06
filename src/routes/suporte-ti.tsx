import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SuporteTiPagina } from "@/components/site/SuporteTiPagina";

export const Route = createFileRoute("/suporte-ti")({
  head: () =>
    pageHead({
      path: "/suporte-ti",
      title: "Suporte de TI para empresas em Porto Alegre — VargasTI",
      description:
        "Suporte técnico, gestão de ativos, central de chamados, orçamentos online e agenda integrada para empresas em Porto Alegre e região.",
      crumb: "Suporte de TI",
    }),
  component: SuporteTiPagina,
});
