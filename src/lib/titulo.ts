// Títulos do site com Iniciais Maiúsculas. Artigos, preposições e conjunções curtas ficam
// em minúsculo, menos quando abrem o título. Só sobe a primeira letra: siglas (TI, SSD)
// continuam como estão.
const MIUDAS = new Set(
  "a o as os um uma de da do das dos em no na nos nas e ou que se com sem por para pra ao aos à às".split(" "),
);

export function tituloSite(texto: string): string {
  let primeira = true;
  return texto.replace(/\p{L}[\p{L}\p{M}-]*/gu, (palavra) => {
    const abre = primeira;
    primeira = false;
    if (!abre && MIUDAS.has(palavra.toLocaleLowerCase("pt-BR"))) return palavra;
    return palavra.charAt(0).toLocaleUpperCase("pt-BR") + palavra.slice(1);
  });
}
