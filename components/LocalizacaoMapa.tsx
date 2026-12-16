import { MapPin, Phone, Globe, Clock, Truck, Gift } from 'lucide-react'
import { MAPA_EMBED_URL } from '@/lib/negocio'
import { BotoesAbaixo } from './BotoesPerfil'

const infos = [
  { icon: MapPin, titulo: 'Fábrica',           texto: 'Rua Rita Ferreira, 40 – Jardim Montanhês\nBelo Horizonte – MG · CEP 30.750-190' },
  { icon: Phone,  titulo: 'Comercial',         texto: '(31) 3411-3509\nWhatsApp e telefone' },
  { icon: Globe,  titulo: 'Loja Online',       texto: 'loja.amfestopas.com.br\nwww.amfestopas.com.br' },
  { icon: Clock,  titulo: 'Atendimento',       texto: 'Seg a Qui: 8h – 16h30\nSex: 8h – 16h · almoço 12h – 13h' },
  { icon: Truck,  titulo: 'Prazo de entrega',  texto: 'Geralmente 3 a 4 dias\nconfirmado no fechamento do pedido' },
  { icon: Gift,   titulo: 'Frete Grátis',      texto: 'Pedidos de 10 a 100 kg\nem BH, Contagem e Betim' },
]

export default function LocalizacaoMapa() {
  return (
    <section id="localizacao" className="py-20 bg-white px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-amf-red text-xs tracking-widest uppercase font-medium mb-3">Onde estamos</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-amf-navy">Localização</h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {infos.map(({ icon: Icon, titulo, texto }) => (
            <div key={titulo} className="bg-amf-light border border-amf-border hover:border-amf-red/40 rounded-2xl p-5 transition-all duration-300 group">
              <div className="w-9 h-9 bg-red-50 group-hover:bg-red-100 rounded-xl flex items-center justify-center mb-3 transition-colors">
                <Icon className="w-4 h-4 text-amf-red" />
              </div>
              <p className="text-amf-red text-xs font-semibold uppercase tracking-wider mb-1">{titulo}</p>
              <p className="text-amf-muted text-sm leading-relaxed whitespace-pre-line">{texto}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-amf-border shadow-sm">
          <iframe
            title="AMF Estopas no Google Maps"
            src={MAPA_EMBED_URL}
            width="100%" height="400" loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0, display: 'block' }}
          />
        </div>
        <BotoesAbaixo />
      </div>
    </section>
  )
}
