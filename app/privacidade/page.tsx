import type { Metadata } from 'next'

// Politica de privacidade e exclusao de dados (exigida pela Meta no App Review do atendimento IA - 10/12/2026)
export const metadata: Metadata = {
  title: 'Política de Privacidade | AMF Estopas',
  description: 'Como a AMF Estopas usa os dados de quem fala com a gente pelo Messenger, Instagram, comentários e WhatsApp, e como pedir a exclusão.',
  alternates: { canonical: '/privacidade' },
}

const h2 = 'mt-10 mb-3 text-xl font-semibold text-[#E51E23]'
const p = 'mb-4 leading-relaxed'

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 text-[#2B2B2B]">
      <a href="/" className="text-sm text-[#2B7A3C] underline">← Voltar para o site</a>
      <h1 className="mt-6 text-3xl font-bold">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-gray-500">AMF Resíduos Têxteis LTDA (AMF Estopas) · Atualizada em 10/12/2026</p>

      <h2 className={h2}>Quais dados recebemos</h2>
      <p className={p}>
        Quando você fala com a AMF pelo Facebook Messenger, pelo Instagram Direct, pelos comentários das nossas
        publicações, pelo WhatsApp ou pelo formulário deste site, recebemos seu nome público, o texto das mensagens e
        os dados que você mesmo enviar, como telefone, e-mail, cidade e produto de interesse.
      </p>

      <h2 className={h2}>Para que usamos</h2>
      <p className={p}>
        Usamos esses dados só para responder, fazer orçamento, combinar entrega e acompanhar o seu pedido. Não vendemos
        nem repassamos seus dados a terceiros, exceto quando a lei exigir (por exemplo, emissão de nota fiscal).
      </p>
      <p className={p}>
        Parte das respostas no Messenger, no Instagram e no WhatsApp é escrita com ajuda de inteligência artificial,
        com as informações dos nossos produtos. Nossa equipe acompanha as conversas e pode assumir o atendimento a
        qualquer momento.
      </p>

      <h2 className={h2}>Por quanto tempo guardamos</h2>
      <p className={p}>
        Guardamos as conversas enquanto houver relação comercial e, para fins fiscais, os dados de pedidos por até 5
        anos.
      </p>

      <h2 id="exclusao" className={h2}>Exclusão de dados</h2>
      <p className={p}>
        Para apagar seus dados, mande <strong>APAGAR MEUS DADOS</strong> no Messenger ou no Direct da{' '}
        <a className="text-[#2B7A3C] underline" href="https://www.instagram.com/amfestopas">@amfestopas</a>, ou escreva
        para <a className="text-[#2B7A3C] underline" href="mailto:vendas@amfestopas.com.br">vendas@amfestopas.com.br</a>.
        Apagamos em até 30 dias e confirmamos por mensagem. Dados que a lei obriga a manter (como notas fiscais) ficam
        guardados só pelo prazo legal.
      </p>

      <h2 className={h2}>Seus direitos</h2>
      <p className={p}>
        Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir para ver, corrigir ou apagar seus dados a
        qualquer momento, pelos contatos abaixo.
      </p>

      <h2 className={h2}>Contato</h2>
      <p className={p}>
        AMF Resíduos Têxteis LTDA · Rua Rita Ferreira, 40, Jardim Montanhes, Belo Horizonte/MG, CEP 30750-190
        <br />
        E-mail: vendas@amfestopas.com.br · WhatsApp: (31) 3411-3509
      </p>
    </main>
  )
}
