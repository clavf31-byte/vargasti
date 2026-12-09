export const SITE = "https://www.vargasti.com.br";
/** Imagem que aparece ao compartilhar um link (WhatsApp, redes sociais). 1200×630. */
export const IMAGEM_PADRAO = `${SITE}/og/vargasti.jpg`;

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Início", path: "/" }, ...items].map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: `${SITE}${it.path === "/" ? "/" : it.path}`,
      })),
    }),
  };
}

export function pageHead(o: { path: string; title: string; description: string; type?: string; crumb?: string; image?: string }) {
  const url = `${SITE}${o.path}`;
  const imagem = o.image ? `${SITE}${o.image}` : IMAGEM_PADRAO;
  return {
    meta: [
      { title: o.title },
      { name: "description", content: o.description },
      { property: "og:title", content: o.title },
      { property: "og:description", content: o.description },
      { property: "og:type", content: o.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: imagem },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: imagem },
      { name: "twitter:title", content: o.title },
      { name: "twitter:description", content: o.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: o.crumb ? [breadcrumbLd([{ name: o.crumb, path: o.path }])] : [],
  };
}
