import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SuporteTiPagina } from "@/components/site/SuporteTiPagina";

const SERVICES = ["Suporte técnico em TI", "Gestão de ativos de TI", "Central de serviços (helpdesk)", "Orçamentos e ordens de serviço", "Agenda integrada", "Segurança de rede", "Conserto de notebooks e computadores", "Criação de sites e aplicativos"];

export const Route = createFileRoute("/solucoes")({
  head: () => {
    const base = pageHead({ path: "/suporte-ti", title: "Soluções em TI para empresas — VargasTI", description: "Conheça as soluções VargasTI: suporte técnico, gestão de ativos, central de serviços, orçamentos, agenda integrada e segurança.", crumb: "Soluções" });
    return { ...base,
    scripts: [
      ...base.scripts,
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: SERVICES.map((name, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Service", name, serviceType: name, provider: { "@type": "LocalBusiness", name: "VargasTI", url: "https://www.vargasti.com.br" }, areaServed: { "@type": "City", name: "Porto Alegre" } },
          })),
        }),
      },
    ] };
  },
  component: SuporteTiPagina,
});
