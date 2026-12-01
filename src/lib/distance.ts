/**
 * Distância do imóvel até o mar. Usa o campo cadastrado quando existe;
 * senão, lê o que o próprio anúncio afirma no título ou na descrição.
 */
export interface SeaDistance {
  meters: number;
  label: string;
}

interface Source {
  title?: string;
  description?: string;
  advancedLocation?: { distanceToSea?: number };
}

const BEACHFRONT: [RegExp, string][] = [
  [/p[eé][\s-]+na[\s-]+areia/i, 'Pé na areia'],
  [/frente[\s-]+(?:(?:ao|para o)\s+)?mar(?![a-zà-ú])/i, 'Frente-mar'],
  [/beira[\s-]+mar(?![a-zà-ú])/i, 'Beira-mar'],
];

const TARGET = '(mar|calçadão|praia|orla)(?![a-zà-ú])';
const METERS = new RegExp(`(\\d{1,4})\\s*(?:m|mts?|metros)\\s+(?:de distância\\s+)?(?:do|da|ao|até o|até a)\\s+${TARGET}`, 'i');
const BLOCKS = new RegExp(`(\\d{1,2}|uma|duas|três)\\s+quadras?\\s+(?:do|da)\\s+${TARGET}`, 'i');
const WORDS: Record<string, number> = { uma: 1, duas: 2, 'três': 3 };

function fromMeasure(text: string): SeaDistance | null {
  const m = text.match(METERS);
  if (m) return { meters: Number(m[1]), label: `${m[1]} m do ${m[2].toLowerCase() === 'calçadão' ? 'calçadão' : 'mar'}` };

  const q = text.match(BLOCKS);
  if (q) {
    const n = WORDS[q[1].toLowerCase()] ?? Number(q[1]);
    if (n > 0) return { meters: n * 100, label: `${n} ${n === 1 ? 'quadra' : 'quadras'} do mar` };
  }
  return null;
}

export function seaDistance({ title = '', description = '', advancedLocation }: Source): SeaDistance | null {
  const registered = Number(advancedLocation?.distanceToSea);
  if (registered > 0) return { meters: registered, label: `${registered.toLocaleString('pt-BR')} m do mar` };

  const measured = fromMeasure(title);
  if (measured) return measured;

  // "beira mar" costuma ser nome de avenida na descrição, por isso só vale no título
  const front = BEACHFRONT.find(([re]) => re.test(title));
  if (front) return { meters: 0, label: front[1] };

  return fromMeasure(description);
}

export const SEA_RANGES = ['Na areia', 'Até 100 m', 'Até 300 m', 'Mais longe'] as const;

export function seaRange(meters: number) {
  if (meters === 0) return 0;
  if (meters <= 100) return 1;
  if (meters <= 300) return 2;
  return 3;
}
