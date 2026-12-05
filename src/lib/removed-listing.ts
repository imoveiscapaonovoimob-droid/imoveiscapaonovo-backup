/** Palavra do endereço do imóvel → página de categoria */
const PAGE_BY_WORD: Record<string, string> = {
  casa: '/casas-capao-novo',
  sobrado: '/sobrados-capao-novo',
  vivenda: '/vivendas-capao-novo',
  apartamento: '/apartamentos-capao-novo',
  apto: '/apartamentos-capao-novo',
  cobertura: '/apartamentos-capao-novo',
  duplex: '/duplex-capao-novo',
  studio: '/studios-capao-novo',
  jk: '/jks-capao-novo',
  kitnet: '/jks-capao-novo',
  terreno: '/terrenos-capao-novo',
  lote: '/terrenos-capao-novo',
};

/**
 * Para onde mandar quem abre o link de um imóvel que não existe mais.
 * Devolve null quando o endereço não tem o formato de um imóvel
 * (título-em-minúsculas-xxxxx), para que continue sendo um erro 404.
 */
export function removedListingPath(slug: string): string | null {
  if (!/^[a-z0-9_]+(-+[a-z0-9_]+)+-[a-z0-9]{5}$/.test(slug)) return null;
  // vale a primeira palavra de tipo: "apartamento-duplex-..." é apartamento
  const word = slug.split('-').find((w) => Object.hasOwn(PAGE_BY_WORD, w));
  return word ? PAGE_BY_WORD[word] : '/imoveis-capao-novo';
}
