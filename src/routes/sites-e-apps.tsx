import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SitesAppsPagina } from "@/components/site/SitesAppsPagina";

export const Route = createFileRoute("/sites-e-apps")({
  head: () =>
    pageHead({
      path: "/sites-e-apps",
      title: "Criação de sites e aplicativos em Porto Alegre — VargasTI",
      description:
        "Criamos sites institucionais, sistemas web e aplicativos sob medida em Porto Alegre, e cuidamos da manutenção e evolução depois de no ar.",
      crumb: "Sites e apps",
    }),
  component: SitesAppsPagina,
});
