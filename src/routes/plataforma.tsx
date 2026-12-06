import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SuporteTiPagina } from "@/components/site/SuporteTiPagina";

export const Route = createFileRoute("/plataforma")({
  head: () => {
    const base = pageHead({ path: "/suporte-ti", title: "Plataforma de gestão de TI — VargasTI", description: "Plataforma VargasTI: sistema integrado de helpdesk, gestão de ativos, agendamento e muito mais.", crumb: "Plataforma" });
    return { ...base };
  },
  component: SuporteTiPagina,
});
