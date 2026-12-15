'use client'
import { useState } from 'react'
import { MessageCircle } from 'lucide-react'

// Preços oficiais da AMF por embalagem (tabela que os agentes usam:
// sala/contexto/catalogo_amf.md §4, igual à loja virtual). Não há desconto
// por volume: o único desconto é 3% à vista (§8). Cartão sempre em 1x.
// Acima de 100 kg no total vale o preço por kg da faixa de 100 kg, também
// quando o pedido é montado com fardos menores. Estopa de fardo e cadilho
// não têm embalagem de 1 kg.
type Produto = { nome: string; precos: Record<number, number> }

const produtos: Produto[] = [
  { nome: 'Estopa Branca Super Extra',        precos: { 10: 160, 30: 450, 60: 720, 100: 1200 } },
  { nome: 'Estopa Branca Extra',              precos: { 10: 150, 30: 420, 60: 660, 100: 1100 } },
  { nome: 'Estopa Branca 1ª (Mista)',         precos: { 30: 390, 60: 600, 100: 1000 } },
  { nome: 'Estopa de Cor Extra',              precos: { 30: 330, 60: 480, 100: 800 } },
  { nome: 'Trapo de Malha Sem Costura',       precos: { 1: 45, 10: 160, 30: 450, 60: 720, 100: 1200 } },
  { nome: 'Trapo Branco Lavado',              precos: { 1: 45, 10: 210, 30: 600, 60: 1020, 100: 1700 } },
  { nome: 'Trapo Colorido Brim',              precos: { 1: 45, 10: 140, 30: 390, 60: 432, 100: 720 } },
  { nome: 'Toalha Azul Recuperada',           precos: { 1: 45, 10: 220, 30: 630, 60: 1080, 100: 1800 } },
  { nome: 'Toalha Industrial Branca (Wiper)', precos: { 1: 45, 10: 270, 30: 780, 60: 1380, 100: 2300 } },
  { nome: 'Flanelas Laranja e Branca',        precos: { 1: 45, 10: 310, 30: 900, 60: 1620, 100: 2700 } },
  { nome: 'Cadilho Azul',                     precos: { 10: 170, 30: 450, 60: 720, 100: 1200 } },
  { nome: 'Tecido Americano Cru',             precos: { 25: 400, 100: 1400 } },
]

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function SimuladorOrcamento() {
  const [pi, setPi]   = useState(0)
  const produto       = produtos[pi]
  const embalagens    = Object.keys(produto.precos).map(Number)
  const [emb, setEmb] = useState(10)
  const [qtd, setQtd] = useState(1)

  const kgEmb  = produto.precos[emb] ? emb : embalagens[0]
  const preco  = produto.precos[kgEmb]
  const kg     = kgEmb * qtd
  const kgFaixa100 = produto.precos[100] ? produto.precos[100] / 100 : null
  const acima100 = kg > 100 && kgFaixa100 !== null
  const total  = acima100 && kgFaixa100 !== null ? Math.round(kg * kgFaixa100 * 100) / 100 : preco * qtd
  const avista = total * 0.97
  const freteGratis = kg >= 10 && kg <= 100

  const escolherProduto = (i: number) => {
    setPi(i)
    const e = Object.keys(produtos[i].precos).map(Number)
    if (!produtos[i].precos[emb]) setEmb(e.includes(10) ? 10 : e[0])
  }

  const msg = encodeURIComponent(
    `Olá! Fiz uma simulação no site da AMF Estopas:\n\nProduto: ${produto.nome}\nEmbalagem: ${kgEmb} kg\nQuantidade: ${qtd} (${kg} kg)\nTotal pela tabela: ${brl(total)}\nÀ vista (3% de desconto): ${brl(avista)}\n\nGostaria de confirmar o orçamento.`
  )

  return (
    <section id="simulador" className="py-20 bg-white px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 bg-amf-red" />
            <span className="text-amf-red text-xs tracking-widest uppercase font-semibold">Calcule agora</span>
            <div className="h-px w-8 bg-amf-red" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-amf-navy">Simulador de Orçamento</h2>
          <p className="text-amf-muted text-sm mt-3">Preços da tabela AMF, por embalagem.</p>
        </div>

        <div className="bg-white border border-amf-border rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div>
                <label htmlFor="sim-produto" className="block text-amf-muted text-xs font-medium uppercase tracking-wider mb-2">Produto</label>
                <select id="sim-produto" value={pi} onChange={e => escolherProduto(Number(e.target.value))}
                  className="w-full bg-amf-light border border-amf-border text-amf-text rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amf-green transition-colors">
                  {produtos.map((p, i) => <option key={p.nome} value={i}>{p.nome}</option>)}
                </select>
              </div>

              <div>
                <span className="block text-amf-muted text-xs font-medium uppercase tracking-wider mb-2">Embalagem</span>
                <div className="flex flex-wrap gap-2">
                  {embalagens.map(e => (
                    <button key={e} type="button" onClick={() => setEmb(e)} aria-pressed={kgEmb === e}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                        kgEmb === e ? 'bg-amf-green border-amf-green text-white' : 'bg-white border-amf-border text-amf-navy hover:border-amf-green'
                      }`}>
                      {e} kg
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-amf-muted text-xs font-medium uppercase tracking-wider mb-2">Quantidade de embalagens</span>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setQtd(q => Math.max(1, q - 1))} aria-label="Diminuir"
                    className="w-10 h-10 rounded-xl border border-amf-border text-lg font-bold text-amf-navy hover:border-amf-green">−</button>
                  <span className="min-w-[3ch] text-center text-lg font-bold text-amf-navy">{qtd}</span>
                  <button type="button" onClick={() => setQtd(q => Math.min(50, q + 1))} aria-label="Aumentar"
                    className="w-10 h-10 rounded-xl border border-amf-border text-lg font-bold text-amf-navy hover:border-amf-green">+</button>
                  <span className="text-amf-muted text-sm">= {kg} kg</span>
                </div>
              </div>
            </div>

            <div className="bg-amf-light border border-amf-border rounded-2xl p-5 space-y-3">
              {[
                { label: `Embalagem ${kgEmb} kg`, valor: brl(preco) },
                { label: 'Quantidade',            valor: `${qtd} × ${kgEmb} kg` },
                ...(acima100 && kgFaixa100 !== null
                  ? [{ label: 'Acima de 100 kg', valor: `${brl(kgFaixa100)} o kg` }]
                  : []),
                { label: 'Total pela tabela',     valor: brl(total) },
              ].map(row => (
                <div key={row.label} className="flex justify-between text-sm border-b border-amf-border pb-2">
                  <span className="text-amf-muted">{row.label}</span>
                  <span className="text-amf-navy">{row.valor}</span>
                </div>
              ))}
              <div className="pt-2 text-center">
                <p className="text-amf-muted text-xs mb-1">À vista, com 3% de desconto</p>
                <p className="font-display text-3xl font-bold text-amf-navy">{brl(avista)}</p>
                <p className={`text-xs mt-2 font-semibold ${freteGratis ? 'text-amf-green' : 'text-amf-muted'}`}>
                  {freteGratis
                    ? 'Frete grátis em BH, Contagem e Betim'
                    : 'Frete grátis em BH, Contagem e Betim de 10 a 100 kg'}
                </p>
              </div>
            </div>
          </div>

          <a href={`https://wa.me/553134113509?text=${msg}`} target="_blank" rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 w-full bg-amf-green hover:bg-amf-green-dark text-white font-semibold py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-green-200">
            <MessageCircle className="w-5 h-5" /> Confirmar orçamento no WhatsApp
          </a>
          <p className="text-amf-muted text-xs text-center mt-3">
            Preço da tabela por embalagem. À vista tem 3% de desconto; cartão em 1x; boleto faturado após cadastro.
            Fora de BH, Contagem e Betim o frete é calculado à parte.
          </p>
        </div>
      </div>
    </section>
  )
}
