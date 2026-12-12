import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PaginaSeo from '@/components/PaginaSeo'
import { PAGINAS } from '@/lib/paginas'

export const dynamicParams = false

export function generateStaticParams() {
  return PAGINAS.map(p => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = PAGINAS.find(x => x.slug === params.slug)
  if (!p) return {}
  return {
    title: p.titulo,
    description: p.descricao,
    keywords: undefined,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title: p.titulo, description: p.descricao, url: `/${p.slug}`, siteName: 'AMF Estopas', locale: 'pt_BR', type: 'website' },
  }
}

export default function Page({ params }: { params: { slug: string } }) {
  const p = PAGINAS.find(x => x.slug === params.slug)
  if (!p) notFound()
  return <PaginaSeo p={p} />
}
