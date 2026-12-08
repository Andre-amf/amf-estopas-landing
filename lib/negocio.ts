// Dados oficiais da AMF Estopas usados no JSON-LD, no mapa e nos botões do Perfil Google.
// Fonte: Perfil da Empresa no Google (conferido em 08/12/2026).
export const SITE_URL = 'https://lp.amfestopas.com.br'

// CID do Perfil da Empresa no Google
export const PERFIL_CID = '9159040918799327172'
export const PERFIL_URL = `https://www.google.com/maps?cid=${PERFIL_CID}`
export const ROTA_URL =
  'https://www.google.com/maps/dir/?api=1&destination=AMF+Estopas,+Rua+Rita+Ferreira,+40,+Belo+Horizonte+-+MG'
export const AVALIAR_URL = 'https://g.page/r/CcQfTWAwcxt_EAI/review'
export const MAPA_EMBED_URL = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s${PERFIL_CID}!3m1!1spt-BR!5m1!1spt-BR`

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.amfestopas.com.br/#negocio',
  name: 'AMF Estopas',
  legalName: 'AMF Resíduos Têxteis LTDA',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-amf.png`,
  image: `${SITE_URL}/logo-amf.png`,
  description:
    'Fábrica de estopas e panos de limpeza industrial em Belo Horizonte desde 1990. Atacado e varejo, entrega para todo o Brasil.',
  telephone: '+55-31-3411-3509',
  foundingDate: '1990',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Rita Ferreira, 40',
    addressLocality: 'Belo Horizonte',
    addressRegion: 'MG',
    postalCode: '30750-190',
    addressCountry: 'BR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -19.9001, longitude: -43.98144 },
  hasMap: PERFIL_URL,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '12:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '13:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '08:00', closes: '12:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '13:00', closes: '16:00' },
  ],
  areaServed: [
    { '@type': 'City', name: 'Belo Horizonte' },
    { '@type': 'Country', name: 'Brasil' },
  ],
  sameAs: [
    'https://www.amfestopas.com.br',
    'https://www.instagram.com/amfestopas',
    'https://www.facebook.com/amfestopasmg',
    PERFIL_URL,
  ],
}
