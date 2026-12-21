import { MessageCircle } from 'lucide-react'

// Topo da lp, opção B escolhida pelo André em 10/12: fundo vermelho da marca,
// título entrando palavra por palavra e faixa com os 5 produtos passando.
// Fotos reais do catálogo AMF (public/home). Sem animação para quem pede menos movimento.

const WA = 'https://wa.me/553134113509?text=Olá!%20Vim%20pelo%20site%20da%20AMF%20Estopas%20e%20gostaria%20de%20um%20orçamento.'

const produtos = [
  { foto: '/home/estopa-branca-super-extra.webp', nome: 'Estopa Branca Super Extra', uso: 'Limpeza sem fiapo' },
  { foto: '/home/trapo-de-malha-sem-costura.webp', nome: 'Trapo de Malha Sem Costura', uso: 'Indústria e gráfica' },
  { foto: '/home/trapo-branco-lavado.webp', nome: 'Trapo Branco Lavado', uso: 'Manutenção' },
  { foto: '/home/toalha-azul-recuperada.webp', nome: 'Toalha Azul Recuperada', uso: 'Oficina mecânica' },
  { foto: '/home/tecido-americano-cru.webp', nome: 'Tecido Americano Cru', uso: 'Artesanato e estofado' },
]

const titulo = 'Estopas e panos de limpeza direto da fábrica, desde 1990'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-amf-red text-white overflow-hidden pt-24 md:pt-24">
      <div className="max-w-6xl w-full mx-auto px-6">
        <div className="inline-block bg-white rounded-xl px-5 py-3 mb-6 shadow-lg shadow-black/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-amf-160.webp" width={48} height={48} alt="AMF Estopas e Panos para Limpeza" className="h-12 w-auto" />
        </div>

        <h1 className="font-extrabold leading-[1.03] text-[clamp(2.3rem,4.6vw,4.2rem)] max-w-[20ch] text-balance">
          {titulo.split(' ').map((p, i) => (
            <span key={i} className="hero-b-palavra inline-block" style={{ animationDelay: `${i * 0.07}s` }}>
              {p}&nbsp;
            </span>
          ))}
        </h1>

        <p className="hero-b-entra text-lg md:text-xl mt-5 max-w-[40ch] leading-relaxed text-white/95" style={{ animationDelay: '0.7s' }}>
          Fabricamos, cortamos e entregamos. Mais de 10.000 empresas atendidas.
        </p>

        <div className="hero-b-entra flex flex-col sm:flex-row gap-3 mt-7" style={{ animationDelay: '0.85s' }}>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-amf-green hover:bg-amf-green-dark text-white font-bold py-4 px-7 rounded-xl transition-colors shadow-lg shadow-black/20">
            <MessageCircle className="w-5 h-5" /> WhatsApp (31) 3411-3509
          </a>
          <a href="#produtos"
            className="inline-flex items-center justify-center border-2 border-white/80 hover:bg-white hover:text-amf-red text-white font-bold py-[14px] px-7 rounded-xl transition-colors">
            Ver produtos
          </a>
        </div>

      </div>

      <div className="hero-b-faixa bg-amf-red-dark py-5 mt-8">
        <div className="hero-b-trilho flex gap-5 w-max">
          {[0, 1].map(volta => produtos.map((p, i) => (
            <a key={`${volta}-${p.nome}`} href="#produtos"
              aria-hidden={volta === 1 ? true : undefined} tabIndex={volta === 1 ? -1 : undefined}
              className="hero-b-card block w-[260px] md:w-[300px] flex-none bg-white text-amf-navy rounded-xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.foto} alt={volta === 1 ? '' : p.nome} width={640} height={520}
                srcSet={`${p.foto.replace('.webp', '-480.webp')} 480w, ${p.foto} 640w`}
                sizes="(min-width: 768px) 300px, 260px"
                loading={volta === 0 && i < 2 ? 'eager' : 'lazy'} decoding="async"
                className="w-full h-[150px] md:h-[150px] object-cover" />
              <b className="block px-4 pt-3 text-base md:text-lg">{p.nome}</b>
              <small className="block px-4 pb-4 pt-0.5 text-amf-red font-semibold text-sm">{p.uso}</small>
            </a>
          )))}
        </div>
      </div>
    </section>
  )
}
