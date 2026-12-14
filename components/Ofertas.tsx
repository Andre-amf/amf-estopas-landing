import { MessageCircle, PackageCheck, CalendarClock } from 'lucide-react'

// Posicionamento CUR-11 (André, 14/12): frase A para cliente novo, frase B para quem já é cliente.
// Oferta 1: kit de amostra grátis, 1 por CNPJ. Oferta 2: reposição programada a preço de tabela.

export const WA_AMOSTRA =
  'https://wa.me/553134113509?text=' +
  encodeURIComponent('Olá! Vim pelo site da AMF Estopas e quero o kit de amostra grátis para a minha empresa.')
export const WA_REPOSICAO =
  'https://wa.me/553134113509?text=' +
  encodeURIComponent('Olá! Já sou cliente da AMF Estopas e quero programar a reposição dos panos de limpeza.')

const textoReposicao =
  'Você escolhe o produto, a quantidade e a frequência. A AMF entrega sozinha, a preço de tabela, sem você precisar lembrar de pedir.'
const textoAmostra = 'Teste nossos panos na sua empresa antes de comprar. Um kit por CNPJ, na Grande BH.'

/** Dois cartões lado a lado logo abaixo do topo (opção 1 do André, 14/12). */
export function OfertasCartoes() {
  return (
    <section className="bg-white py-14 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-gray-200 p-7 flex flex-col">
          <PackageCheck className="w-8 h-8 text-amf-red" aria-hidden />
          <p className="mt-4 text-sm font-semibold text-amf-red">Empresa nova</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-amf-navy text-balance">
            Kit de amostra grátis
          </h2>
          <p className="mt-3 text-gray-700 leading-relaxed">{textoAmostra}</p>
          <a href={WA_AMOSTRA} target="_blank" rel="noopener noreferrer"
            className="mt-6 self-start inline-flex items-center gap-2 bg-amf-green hover:bg-amf-green-dark text-white font-bold py-3 px-6 rounded-xl transition-colors">
            <MessageCircle className="w-5 h-5" aria-hidden /> Pedir meu kit
          </a>
        </div>
        <div className="rounded-2xl bg-amf-navy text-white p-7 flex flex-col">
          <CalendarClock className="w-8 h-8 text-white" aria-hidden />
          <p className="mt-4 text-sm font-semibold text-white/80">Já é cliente</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-balance">
            Seu estoque de panos de limpeza nunca zera
          </h2>
          <p className="mt-3 text-white/90 leading-relaxed">{textoReposicao}</p>
          <a href={WA_REPOSICAO} target="_blank" rel="noopener noreferrer"
            className="mt-6 self-start inline-flex items-center gap-2 bg-white text-amf-navy hover:bg-gray-100 font-bold py-3 px-6 rounded-xl transition-colors">
            <MessageCircle className="w-5 h-5" aria-hidden /> Programar reposição
          </a>
        </div>
      </div>
    </section>
  )
}

