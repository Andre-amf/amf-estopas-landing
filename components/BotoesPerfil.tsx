import { Navigation, Star } from 'lucide-react'
import { ROTA_URL, AVALIAR_URL } from '@/lib/negocio'

// Botões abaixo do mapa: rota até a fábrica e avaliação no Perfil Google
export function BotoesAbaixo() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
      <a href={ROTA_URL} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 bg-amf-red hover:bg-red-700 text-white font-semibold rounded-xl px-6 py-3 transition-colors">
        <Navigation className="w-4 h-4" /> Como chegar
      </a>
      <a href={AVALIAR_URL} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 border-2 border-amf-navy text-amf-navy hover:bg-amf-navy hover:text-white font-semibold rounded-xl px-6 py-3 transition-colors">
        <Star className="w-4 h-4" /> Avaliar no Google
      </a>
    </div>
  )
}
