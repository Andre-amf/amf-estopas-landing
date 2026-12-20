import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { SITE_URL, localBusinessJsonLd } from '@/lib/negocio'

const GTM_ID = 'GTM-M6XXR76Q'

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '600', '700', '900'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: 'AMF Estopas | Fabricante de Estopas e Panos Industriais em BH',
  description:
    'AMF Resíduos Têxteis LTDA — fabricante direto de estopas, panos de limpeza, flanelas e tapetes industriais desde 1990. Belo Horizonte/MG. Entrega nacional. Solicite orçamento.',
  keywords: 'estopa industrial, panos de limpeza industrial, flanela industrial, tapete industrial, fabricante estopa BH, estopa algodão belo horizonte',
  openGraph: {
    title: 'AMF Estopas | Fabricante desde 1990',
    description: 'Fabricante direto de estopas e materiais de limpeza industrial. Mais de 10.000 clientes desde 1990. Entrega nacional.',
    url: SITE_URL,
    siteName: 'AMF Estopas',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: { index: true, follow: true },
  themeColor: '#0D0D0D',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {/* Google Tag Manager: mede clique no WhatsApp e formulário (conversão do Google Ads) */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
