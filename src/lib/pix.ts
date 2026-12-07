import { EMPRESA } from "./pdf-generator";

/**
 * PIX "copia e cola" estático (BR Code, padrão do Banco Central).
 * Qualquer app de banco lê. Não depende de banco nem de API: o valor e a
 * identificação vão dentro do próprio código. O sistema NÃO é avisado do pagamento.
 */

function campo(id: string, valor: string) {
  return id + String(valor.length).padStart(2, "0") + valor;
}

export function crc16(texto: string) {
  let crc = 0xffff;
  for (let i = 0; i < texto.length; i++) {
    crc ^= texto.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/** Sem acento, maiúsculo, só o que o padrão aceita, cortado no limite do campo. */
export function textoPix(texto: string, limite: number) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9 ]/g, "")
    .replace(/ +/g, " ")
    .toUpperCase()
    .trim()
    .slice(0, limite);
}

export interface DadosPix {
  chave: string;
  valor: number;
  nome: string;
  cidade: string;
  /** Identificação da cobrança (letras e números, até 25). */
  txid?: string;
}

export function gerarPixCopiaECola({ chave, valor, nome, cidade, txid }: DadosPix) {
  const conta = campo("00", "br.gov.bcb.pix") + campo("01", chave);
  const identificacao = textoPix(txid ?? "", 25).replace(/ /g, "") || "***";
  const corpo =
    campo("00", "01") +
    campo("01", "11") +
    campo("26", conta) +
    campo("52", "0000") +
    campo("53", "986") +
    campo("54", valor.toFixed(2)) +
    campo("58", "BR") +
    campo("59", textoPix(nome, 25)) +
    campo("60", textoPix(cidade, 15)) +
    campo("62", campo("05", identificacao)) +
    "6304";
  return corpo + crc16(corpo);
}

/** Dados do recebedor: a chave é o CNPJ cadastrado da empresa (só números). */
export function pixDaEmpresa(valor: number, txid: string) {
  return gerarPixCopiaECola({
    chave: EMPRESA.cnpj.replace(/\D/g, ""),
    valor,
    nome: EMPRESA.nome,
    cidade: EMPRESA.cidade.split(" - ")[0],
    txid,
  });
}

/** Lê "1.250,50", "1250,5" ou "1250.50". Devolve 0 se não der para entender. */
export function lerValor(texto: string) {
  const limpo = texto.replace(/[^\d.,]/g, "");
  const normal = limpo.includes(",") ? limpo.replace(/\./g, "").replace(",", ".") : limpo;
  const n = Math.round(Number(normal) * 100) / 100;
  return Number.isFinite(n) ? n : 0;
}
