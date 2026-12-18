import { MetadataRoute } from 'next'
import connectDB from '@/lib/mongodb'
import Property from '@/models/Property'
import Condominium from '@/models/Condominium'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.imoveiscapaonovo.com.br'

  const publishedAt: Record<string, string> = {
    '/blog/investir-capao-da-canoa': '2026-04-17',
    '/blog/melhores-imoveis-frente-mar-2026': '2026-08-28',
    '/blog/barra-norte-capao-da-canoa': '2026-12-11',
    '/core-capao-da-canoa': '2026-12-18',
    '/blog/exame-demello-barra-norte': '2026-12-12',
    '/blog/investir-lote-barra-norte': '2026-12-11',
    '/blog/condominio-dentro-de-bairro-planejado-capao-da-canoa': '2026-12-11',
  }

  const staticRoutes = [
    '',
    '/sobre',
    '/imoveis',
    '/blog',
    '/blog/investir-capao-da-canoa',
    '/blog/melhores-imoveis-frente-mar-2026',
    '/blog/barra-norte-capao-da-canoa',
    '/core-capao-da-canoa',
    '/blog/exame-demello-barra-norte',
    '/blog/investir-lote-barra-norte',
    '/blog/condominio-dentro-de-bairro-planejado-capao-da-canoa',
    '/barra-norte',
    '/casas-capao-novo',
    '/apartamentos-capao-novo',
    '/sobrados-capao-novo',
    '/duplex-capao-novo',
    '/studios-capao-novo',
    '/vivendas-capao-novo',
    '/jks-capao-novo',
    '/terrenos-capao-novo',
    '/imoveis-capao-novo',
    '/imoveis-capao-novo-posto-4',
    '/imoveis-capao-novo-posto-5',
    '/imoveis-capao-novo-village',
    '/imoveis-condominios',
    '/condominios',
    '/imoveis-costa-serena',
    '/imoveis-velas-da-marina',
    '/imoveis-terrasul',
    '/guia',
    '/politica-privacidade',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    // Data só onde é conhecida: informar "agora" em tudo faz o Google ignorar o campo
    ...(publishedAt[route] && { lastModified: new Date(publishedAt[route]) }),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  try {
    await connectDB()
    const properties = await Property.find({ isPublished: true })
      .select('slug updatedAt')
      .lean()

    const propertyRoutes: MetadataRoute.Sitemap = properties.map((property: any) => ({
      url: `${baseUrl}/imoveis/${property.slug}`,
      lastModified: property.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }))

    const condominiums = await Condominium.find({ isPublished: true })
      .select('slug updatedAt')
      .lean()

    const condominiumRoutes: MetadataRoute.Sitemap = condominiums.map((condominium: any) => ({
      url: `${baseUrl}/condominios/${condominium.slug}`,
      lastModified: condominium.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    return [...staticRoutes, ...propertyRoutes, ...condominiumRoutes]
  } catch (error) {
    console.error('sitemap: failed to load properties, returning static routes only', error)
    return staticRoutes
  }
}
