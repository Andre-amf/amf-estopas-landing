// Páginas de busca local (modelo B aprovado pelo André em 12/12/2026).
// Preços: tabela oficial dos agentes (sala/contexto/catalogo_amf.md §4), sempre com a quantidade do fardo.
// Fotos: banco de fotos aprovadas (banco_fotos/produtos), reduzidas para web em /public/paginas.

export type Fardo = { kg: number; preco: number }

export type Produto = {
  nome: string
  foto: string
  resumo: string
  usos: string
  fardos: Fardo[]
}

const f = (...pares: [number, number][]): Fardo[] => pares.map(([kg, preco]) => ({ kg, preco }))

export const PRODUTOS: Record<string, Produto> = {
  superExtra: {
    nome: 'Estopa Branca Super Extra',
    foto: '/paginas/estopa-branca-super-extra.webp',
    resumo: '100% algodão, fios longos, não solta fiapo.',
    usos: 'Acabamento fino, pintura, lanternagem, marcenaria e chapa quente.',
    fardos: f([10, 160], [30, 450], [60, 720], [100, 1200]),
  },
  brancaExtra: {
    nome: 'Estopa Branca Extra',
    foto: '/paginas/estopa-branca-extra.webp',
    resumo: '85% algodão, ótima absorção de óleo e graxa.',
    usos: 'Oficina, marcenaria, construção e uso geral. Boa para revenda.',
    fardos: f([10, 150], [30, 420], [60, 660], [100, 1100]),
  },
  mista: {
    nome: 'Estopa Branca 1ª (Mista)',
    foto: '/paginas/estopa-branca-1a-mista.webp',
    resumo: 'Resistente e compatível com solvente.',
    usos: 'Lanternagem, pintura, fibra de vidro e limpeza pesada.',
    fardos: f([30, 390], [60, 600], [100, 1000]),
  },
  corExtra: {
    nome: 'Estopa de Cor Extra',
    foto: '/paginas/estopa-cor-extra.webp',
    resumo: 'Alta resistência, absorve óleo e graxa pesados.',
    usos: 'Oficina de trator e caminhão, troca de óleo, indústria. Não usar com solvente.',
    fardos: f([30, 330], [60, 480], [100, 800]),
  },
  semCostura: {
    nome: 'Trapo de Malha Sem Costura',
    foto: '/paginas/trapo-malha-sem-costura.webp',
    resumo: '100% algodão, não solta fiapo. 30x30 e 30x40 cm, 24 a 26 unidades por kg.',
    usos: 'Limpeza industrial geral, gráfica (tira tinta sem resíduo), posto. O campeão de vendas.',
    fardos: f([10, 160], [30, 450], [60, 720], [100, 1200]),
  },
  costurado1: {
    nome: 'Trapo de Malha Costurado de 1ª',
    foto: '/paginas/trapo-costurado-1a.webp',
    resumo: '100% algodão, cerca de 25x20 cm.',
    usos: 'Mãos, peças, ferramentas e serviços gerais.',
    fardos: f([10, 130], [30, 360], [60, 540], [100, 900]),
  },
  costurado2: {
    nome: 'Trapo de Malha Costurado (2ª)',
    foto: '/paginas/trapo-costurado-2a.webp',
    resumo: 'Algodão com sintético, absorção rápida. O mais em conta.',
    usos: 'Óleo, graxa e limpeza de emergência.',
    fardos: f([10, 120], [30, 330], [60, 480], [100, 800]),
  },
  costuradoBranco: {
    nome: 'Trapo de Malha Costurado Branco',
    foto: '/paginas/trapo-costurado-branco.webp',
    resumo: 'Costura reforçada, não deixa resíduo.',
    usos: 'Pintura, estrutura metálica e uso com solvente.',
    fardos: f([10, 180], [30, 510], [60, 840], [100, 1400]),
  },
  brancoLavado: {
    nome: 'Trapo Branco Lavado',
    foto: '/paginas/trapo-branco-lavado.webp',
    resumo: '100% algodão, lavado, não solta fiapo. 40x40 cm, 18 a 20 unidades por kg.',
    usos: 'Acabamento fino, motor elétrico, gerador e pintura eletrostática.',
    fardos: f([10, 210], [30, 600], [60, 1020], [100, 1700]),
  },
  brim: {
    nome: 'Trapo Colorido Brim',
    foto: '/paginas/trapo-colorido-brim.webp',
    resumo: 'Brim muito resistente, bom para atrito.',
    usos: 'Usinagem: limalha de ferro, rebarba e peças metálicas.',
    fardos: f([10, 140], [30, 390], [60, 432], [100, 720]),
  },
  toalhaAzul: {
    nome: 'Toalha Azul Recuperada',
    foto: '/paginas/toalha-azul-recuperada.webp',
    resumo: '100% algodão, com overloque, 27 a 33 unidades por kg.',
    usos: 'Óleo, graxa e sujeira industrial pesada.',
    fardos: f([10, 220], [30, 630], [60, 1080], [100, 1800]),
  },
  wiper: {
    nome: 'Toalha Industrial Branca (Wiper)',
    foto: '/paginas/toalha-industrial-branca.webp',
    resumo: 'Cortada em 30x30 e 30x40 cm, 100 a 120 unidades por kg.',
    usos: 'Vidro, equipamento sensível, cabeça de impressão e gráfica. Seca tira pó, úmida dá brilho.',
    fardos: f([10, 270], [30, 780], [60, 1380], [100, 2300]),
  },
  flanela: {
    nome: 'Flanela de Algodão',
    foto: '/paginas/flanela-algodao.webp',
    resumo: 'Não risca. Laranja ou branca, 30x30 cm com acabamento (cerca de 29 unidades por kg) ou retalho.',
    usos: 'Vidro, equipamento elétrico, acabamento e posto. Boa para revenda.',
    fardos: f([10, 310], [30, 900], [60, 1620], [100, 2700]),
  },
  servicosGerais: {
    nome: 'Toalha para Serviços Gerais',
    foto: '/paginas/toalha-servicos-gerais.webp',
    resumo: '30x30 cm (indústria) ou 1x0,90 m (chão), nova ou recuperada.',
    usos: 'Limpeza de chão e limpeza geral.',
    fardos: f([10, 310], [30, 900], [60, 1620], [100, 2700]),
  },
}

export type Pergunta = { q: string; r: string }

export type Pagina = {
  slug: string
  titulo: string // <title>
  descricao: string // meta description
  h1: string
  sub: string
  pergunta: string // título da seção de escolha
  produtos: (keyof typeof PRODUTOS)[]
  faq: Pergunta[]
  mensagemWa: string
}

const ENTREGA =
  'Sim. Frete grátis de 10 a 100 kg em BH, Contagem e Betim, geralmente em 3 a 4 dias (confirmado no pedido). Para outras cidades, enviamos pela loja virtual ou pela transportadora que você indicar.'
const AMOSTRA = 'Tem amostra grátis. Peça pelo WhatsApp (31) 3411-3509 ou retire na fábrica, na Rua Rita Ferreira, 40, Jardim Montanhês.'
const PAGAMENTO =
  'À vista tem 3% de desconto. Cartão em 1x. Para empresa, boleto após o cadastro aprovado. Emitimos nota fiscal.'

export const PAGINAS: Pagina[] = [
  {
    slug: 'estopa-bh',
    titulo: 'Estopa em BH direto da fábrica | Preço por fardo | AMF Estopas',
    descricao:
      'Estopa branca e de cor em Belo Horizonte, direto da fábrica desde 1990. Fardos de 10 a 100 kg, frete grátis em BH, Contagem e Betim. Peça pelo WhatsApp.',
    h1: 'Estopa em BH direto da fábrica',
    sub: 'Fábrica da AMF no Jardim Montanhês desde 1990. Fardos de 10 a 100 kg para oficina, indústria e revenda.',
    pergunta: 'Qual estopa para o seu serviço?',
    produtos: ['superExtra', 'brancaExtra', 'mista', 'corExtra'],
    faq: [
      { q: 'Onde comprar estopa em BH?', r: 'Na fábrica da AMF: Rua Rita Ferreira, 40, Jardim Montanhês. Segunda a quinta das 8h às 16h30, sexta das 8h às 16h (almoço das 12h às 13h). Ou pelo WhatsApp (31) 3411-3509.' },
      { q: 'Quanto custa o kg da estopa?', r: 'Depende do tipo e do fardo. Exemplo: a Estopa Branca Super Extra no fardo de 100 kg sai R$ 1.200,00 (R$ 12,00 o kg); no fardo de 10 kg, R$ 160,00. ' + PAGAMENTO },
      { q: 'Qual estopa não solta fiapo?', r: 'A Estopa Branca Super Extra, que é 100% algodão. A Estopa Branca Extra (85% algodão) pode soltar alguns fiapos e é ótima para óleo e graxa.' },
      { q: 'Vocês entregam?', r: ENTREGA },
      { q: 'Tem amostra?', r: AMOSTRA },
    ],
    mensagemWa: 'Olá! Vim pela página Estopa em BH e quero um orçamento.',
  },
  {
    slug: 'pano-de-limpeza-industrial-bh',
    titulo: 'Pano e Trapo para Limpeza Industrial em BH | Fábrica | AMF Estopas',
    descricao:
      'Trapo e pano para limpeza industrial em BH: malha sem costura, costurado, brim e toalha. Fardos de 10 a 100 kg, frete grátis em BH, Contagem e Betim.',
    h1: 'Pano e trapo para limpeza industrial em BH',
    sub: 'Produção própria desde 1990. Trapo de malha, brim e toalha em fardos de 10 a 100 kg, com nota fiscal.',
    pergunta: 'Qual pano para o seu serviço?',
    produtos: ['semCostura', 'brancoLavado', 'costurado1', 'costurado2', 'costuradoBranco', 'brim', 'toalhaAzul'],
    faq: [
      { q: 'Qual o melhor trapo para limpeza industrial?', r: 'O Trapo de Malha Sem Costura: 100% algodão, não solta fiapo e dura mais. Para óleo e graxa com custo menor, o Trapo de Malha Costurado (2ª). Para solvente, o Costurado Branco.' },
      { q: 'Quanto custa o kg do trapo?', r: 'O Trapo de Malha Sem Costura sai R$ 160,00 no fardo de 10 kg e R$ 1.200,00 no fardo de 100 kg (R$ 12,00 o kg). O Costurado (2ª) sai R$ 120,00 no fardo de 10 kg. ' + PAGAMENTO },
      { q: 'Vocês entregam?', r: ENTREGA },
      { q: 'Tem amostra?', r: AMOSTRA },
    ],
    mensagemWa: 'Olá! Vim pela página de pano para limpeza industrial e quero um orçamento.',
  },
  {
    slug: 'trapo-de-malha-por-kg',
    titulo: 'Trapo de Malha por kg | Sem Costura e Costurado | AMF Estopas BH',
    descricao:
      'Trapo de malha por kg direto da fábrica em BH: sem costura 100% algodão (24 a 26 un/kg) e costurado. Fardos de 10 a 100 kg com frete grátis em BH, Contagem e Betim.',
    h1: 'Trapo de malha por kg',
    sub: 'Malha 100% algodão e malha costurada, vendida por kg em fardos de 10 a 100 kg. Fábrica em BH desde 1990.',
    pergunta: 'Qual trapo de malha para o seu serviço?',
    produtos: ['semCostura', 'brancoLavado', 'costurado1', 'costurado2', 'costuradoBranco'],
    faq: [
      { q: 'Quantas peças vêm em 1 kg de trapo de malha?', r: 'O Trapo de Malha Sem Costura vem em 30x30 e 30x40 cm, de 24 a 26 unidades por kg.' },
      { q: 'Qual a diferença entre sem costura e costurado?', r: 'O sem costura é 100% algodão, não solta fiapo e dura mais. O costurado é feito de retalhos unidos: o de 1ª é 100% algodão, o de 2ª mistura sintético e é o mais em conta, e o branco aguenta solvente.' },
      { q: 'Quanto custa o fardo?', r: 'Trapo de Malha Sem Costura: 10 kg R$ 160,00, 30 kg R$ 450,00, 60 kg R$ 720,00, 100 kg R$ 1.200,00. ' + PAGAMENTO },
      { q: 'Vocês entregam?', r: ENTREGA },
    ],
    mensagemWa: 'Olá! Vim pela página de trapo de malha por kg e quero um orçamento.',
  },
  {
    slug: 'toalha-industrial-bh',
    titulo: 'Toalha Industrial em BH para Comprar | Fardo por kg | AMF Estopas',
    descricao:
      'Toalha industrial para comprar em BH, sem aluguel: Wiper branca, toalha azul, flanela e toalha de serviços gerais. Fardos de 10 a 100 kg, frete grátis em BH, Contagem e Betim.',
    h1: 'Toalha industrial em BH para comprar',
    sub: 'Sem contrato de aluguel: a toalha é sua. Venda por kg, em fardos de 10 a 100 kg, direto da fábrica.',
    pergunta: 'Qual toalha para o seu serviço?',
    produtos: ['wiper', 'toalhaAzul', 'flanela', 'servicosGerais'],
    faq: [
      { q: 'Vocês alugam toalha industrial?', r: 'Não. A AMF vende a toalha por kg: você compra o fardo e usa como quiser, sem contrato e sem coleta.' },
      { q: 'Qual toalha não solta fiapo?', r: 'A Toalha Industrial Branca (Wiper), cortada em 30x30 e 30x40 cm. É indicada para vidro, equipamento sensível e gráfica.' },
      { q: 'Quanto custa?', r: 'A Toalha Azul Recuperada sai R$ 220,00 no fardo de 10 kg e R$ 1.800,00 no fardo de 100 kg. A Wiper sai R$ 270,00 no fardo de 10 kg. ' + PAGAMENTO },
      { q: 'Vocês entregam?', r: ENTREGA },
    ],
    mensagemWa: 'Olá! Vim pela página de toalha industrial e quero um orçamento.',
  },
  {
    slug: 'estopa-para-oficina-mecanica',
    titulo: 'Estopa para Oficina Mecânica | Fardo direto da fábrica | AMF Estopas',
    descricao:
      'Estopa e trapo para oficina mecânica: óleo, graxa, pintura e lanternagem. Fardos de 10 a 100 kg direto da fábrica em BH, frete grátis em BH, Contagem e Betim.',
    h1: 'Estopa para oficina mecânica',
    sub: 'Para óleo, graxa, pintura e acabamento. Fardos de 10 a 100 kg direto da fábrica em BH, desde 1990.',
    pergunta: 'Qual estopa para cada serviço da oficina?',
    produtos: ['brancaExtra', 'corExtra', 'superExtra', 'semCostura', 'toalhaAzul'],
    faq: [
      { q: 'Qual estopa usar na oficina?', r: 'Para uso geral, óleo e graxa: Estopa Branca Extra. Para serviço pesado de caminhão e trator: Estopa de Cor Extra (não usar com solvente). Para pintura e acabamento: Estopa Branca Super Extra, que não solta fiapo.' },
      { q: 'Quanto custa o fardo?', r: 'Estopa Branca Extra: 10 kg R$ 150,00, 30 kg R$ 420,00, 60 kg R$ 660,00, 100 kg R$ 1.100,00. Estopa de Cor Extra: 30 kg R$ 330,00. ' + PAGAMENTO },
      { q: 'Vocês entregam na oficina?', r: ENTREGA },
      { q: 'Tem amostra?', r: AMOSTRA },
    ],
    mensagemWa: 'Olá! Vim pela página de estopa para oficina e quero um orçamento.',
  },
]

export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
