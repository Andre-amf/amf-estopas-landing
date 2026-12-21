import Footer from '@/components/Footer'
import BotaoFlutuante from '@/components/BotaoFlutuante'
import { MessageCircle, MapPin, Truck } from 'lucide-react'
import { PAGINAS, PRODUTOS, brl, type Pagina } from '@/lib/paginas'
import { SITE_URL, ROTA_URL } from '@/lib/negocio'

const KGS = [10, 30, 60, 100]

function waLink(msg: string) {
  return `https://wa.me/553134113509?text=${encodeURIComponent(msg)}`
}

function jsonLd(p: Pagina) {
  const url = `${SITE_URL}/${p.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map(({ q, r }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: r },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: p.h1,
      url,
      itemListElement: p.produtos.map((k, i) => {
        const pr = PRODUTOS[k]
        const precos = pr.fardos.map(x => x.preco)
        return {
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: pr.nome,
            image: `${SITE_URL}${pr.foto}`,
            description: `${pr.resumo} ${pr.usos}`,
            brand: { '@type': 'Brand', name: 'AMF Estopas' },
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'BRL',
              lowPrice: Math.min(...precos),
              highPrice: Math.max(...precos),
              offerCount: pr.fardos.length,
              availability: 'https://schema.org/InStock',
              seller: { '@id': 'https://www.amfestopas.com.br/#negocio' },
            },
          },
        }
      }),
    },
  ]
}

export default function PaginaSeo({ p }: { p: Pagina }) {
  const wa = waLink(p.mensagemWa)
  const outras = PAGINAS.filter(x => x.slug !== p.slug)
  return (
    <main className="bg-white min-h-screen text-amf-navy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />

      <header className="border-b border-amf-border">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="/" aria-label="AMF Estopas, página inicial" className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-amf-160.webp" width={56} height={56} alt="" className="h-14 w-14 -my-2" />
            <span className="font-bold text-lg tracking-tight">AMF Estopas</span>
          </a>
          <a href={wa} className="inline-flex items-center gap-2 bg-amf-green hover:bg-amf-green-dark text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
            <MessageCircle className="w-4 h-4" aria-hidden /> (31) 3411-3509
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-5 pt-10 md:pt-14 pb-8">
        <h1 className="text-[2rem] leading-tight md:text-5xl font-extrabold tracking-tight [text-wrap:balance] max-w-3xl">{p.h1}</h1>
        <p className="mt-4 text-lg text-amf-text max-w-[60ch]">{p.sub}</p>
        <a href={wa} className="mt-6 inline-flex items-center gap-2 bg-amf-green hover:bg-amf-green-dark text-white font-bold px-6 py-4 rounded-xl transition-colors">
          <MessageCircle className="w-5 h-5" aria-hidden /> Pedir orçamento no WhatsApp
        </a>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{p.pergunta}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.produtos.map((k, i) => {
            const pr = PRODUTOS[k]
            const menor = pr.fardos[0]
            const maior = pr.fardos[pr.fardos.length - 1]
            return (
              <article key={k} className="rounded-2xl overflow-hidden border border-amf-border bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pr.foto} alt={pr.nome} width={640} height={640} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="w-full aspect-square object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-lg leading-snug">{pr.nome}</h3>
                  <p className="text-amf-red-dark font-semibold text-sm mt-1">
                    {menor.kg} kg {brl(menor.preco)} · {maior.kg} kg {brl(maior.preco)}
                  </p>
                  <p className="text-sm text-amf-text mt-2">{pr.resumo}</p>
                  <p className="text-sm text-amf-muted mt-1">{pr.usos}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-amf-navy text-white">
        <div className="max-w-6xl mx-auto px-5 py-6 flex flex-col md:flex-row gap-3 md:gap-8 md:items-center">
          <p className="flex items-center gap-2"><Truck className="w-5 h-5 shrink-0" aria-hidden /> Frete grátis de 10 a 100 kg em BH, Contagem e Betim.</p>
          <p>À vista: 3% de desconto. Nota fiscal em todo pedido.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-5">Tabela de fardos</h2>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead>
              <tr className="text-amf-muted text-sm border-b border-amf-border">
                <th className="py-2 pr-3 font-semibold">Produto</th>
                {KGS.map(kg => <th key={kg} className="py-2 px-3 font-semibold whitespace-nowrap">Fardo {kg} kg</th>)}
              </tr>
            </thead>
            <tbody>
              {p.produtos.map((k, i) => {
                const pr = PRODUTOS[k]
                return (
                  <tr key={k} className="border-b border-amf-border">
                    <td className="py-3 pr-3 font-medium">{pr.nome}</td>
                    {KGS.map(kg => {
                      const fd = pr.fardos.find(x => x.kg === kg)
                      return <td key={kg} className="py-3 px-3 whitespace-nowrap">{fd ? brl(fd.preco) : '—'}</td>
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-amf-muted mt-3">Preços da tabela da fábrica, por fardo. Cartão em 1x; à vista, 3% de desconto.</p>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-12 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Perguntas frequentes</h2>
          <dl>
            {p.faq.map(({ q, r }) => (
              <div key={q} className="py-4 border-b border-amf-border">
                <dt className="font-bold">{q}</dt>
                <dd className="mt-1 text-amf-text max-w-[65ch]">{r}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="bg-amf-light rounded-2xl p-6 self-start">
          <h2 className="text-xl font-bold">Fábrica em BH</h2>
          <p className="mt-2 text-amf-text">Rua Rita Ferreira, 40, Jardim Montanhês, Belo Horizonte/MG.</p>
          <p className="mt-1 text-amf-text">Seg a qui 8h–16h30, sex 8h–16h.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={wa} className="inline-flex items-center gap-2 bg-amf-green hover:bg-amf-green-dark text-white font-semibold px-4 py-3 rounded-lg transition-colors">
              <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp
            </a>
            <a href={ROTA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-amf-navy/30 hover:border-amf-navy font-semibold px-4 py-3 rounded-lg transition-colors">
              <MapPin className="w-4 h-4" aria-hidden /> Como chegar
            </a>
          </div>
        </aside>
      </section>

      <nav aria-label="Outros produtos" className="max-w-6xl mx-auto px-5 pb-14">
        <h2 className="text-lg font-bold mb-3">Veja também</h2>
        <ul className="flex flex-wrap gap-3">
          {outras.map(o => (
            <li key={o.slug}>
              <a href={`/${o.slug}`} className="inline-block border border-amf-border hover:border-amf-red px-4 py-2 rounded-full text-sm font-medium transition-colors">{o.h1}</a>
            </li>
          ))}
          <li><a href="/" className="inline-block border border-amf-border hover:border-amf-red px-4 py-2 rounded-full text-sm font-medium transition-colors">Todos os produtos AMF</a></li>
        </ul>
      </nav>

      <Footer />
      <BotaoFlutuante />
    </main>
  )
}
