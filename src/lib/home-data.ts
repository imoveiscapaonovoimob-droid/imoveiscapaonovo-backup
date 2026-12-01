import connectDB from '@/lib/mongodb';
import Property from '@/models/Property';
import { SEA_RANGES, seaDistance, seaRange } from '@/lib/distance';

export interface CardData {
  id: string;
  slug: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  category: string;
  image: string;
  distance?: string;
}

export interface TypeData {
  label: string;
  href: string;
  count: number;
  image: string;
}

const TYPES = [
  { label: 'Apartamentos e JKs', href: '/apartamentos-capao-novo', categories: ['apartamento', 'jk'] },
  { label: 'Casas', href: '/casas-capao-novo', categories: ['casa'] },
  { label: 'Sobrados', href: '/sobrados-capao-novo', categories: ['sobrado'] },
  { label: 'Vivendas', href: '/vivendas-capao-novo', categories: ['vivenda'] },
  { label: 'Terrenos', href: '/terrenos-capao-novo', categories: ['terreno'] },
  { label: 'Duplex', href: '/duplex-capao-novo', categories: ['duplex'] },
  { label: 'Studios', href: '/studios-capao-novo', categories: ['studio'] },
];

export async function getHomeData() {
  try {
    await connectDB();
    // só campos públicos: `broker` nunca sai daqui
    const docs: any[] = await Property.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .select('title slug price location category features images description advancedLocation createdAt')
      .lean();

    const all = docs.map((p) => {
      const distance = seaDistance(p);
      const card: CardData = {
        id: String(p._id),
        slug: p.slug,
        title: p.title,
        price: p.price,
        location: p.location,
        beds: p.features?.bedrooms || 0,
        category: p.category,
        image: p.images?.find((i: any) => i.isMain)?.url || p.images?.[0]?.url || '/images/prop1.jpg',
      };
      return { card, distance };
    });

    const sea = SEA_RANGES.map((label, range) => ({
      label,
      items: all
        .filter((p) => p.distance && seaRange(p.distance.meters) === range)
        .slice(0, 3)
        .map((p) => ({ ...p.card, distance: p.distance!.label })),
    })).filter((r) => r.items.length > 0);

    const types: TypeData[] = TYPES.map(({ label, href, categories }) => {
      const matches = all.filter((p) => categories.includes(p.card.category));
      return { label, href, count: matches.length, image: matches[0]?.card.image ?? '' };
    }).filter((t) => t.count > 0);

    return { total: all.length, latest: all.slice(0, 5).map((p) => p.card), sea, types };
  } catch (error) {
    console.error('home: falha ao carregar os imóveis', error);
    return { total: 0, latest: [] as CardData[], sea: [] as { label: string; items: CardData[] }[], types: [] as TypeData[] };
  }
}
