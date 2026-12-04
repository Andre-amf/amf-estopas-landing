import { NextResponse } from 'next/server';

// Recebe o lead do formulário do lp e entrega ao CRM próprio da AMF.
//
// 03/12/2026: a Kommo foi cortada (402) e o projeto Supabase do lp sumiu do DNS,
// então desde 03/12 07:01 nenhum lead do formulário era salvo. Agora o destino é
// o webhook do n8n (o mesmo do site institucional). O PC lê o n8n a cada 5 min
// (AMF-DADOS/site_form_para_crm.py), cria o lead no FUNIL DE ATAQUE / ENTRADA
// RECEPTIVA com a tag site-form e avisa no Telegram. Contrato combinado com a
// frente CRM: POST JSON com header Origin do lp; 200 = recebido.
//
// Variável opcional na Vercel: N8N_SITE_FORM_URL (padrão abaixo).

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WEBHOOK =
  process.env.N8N_SITE_FORM_URL || 'https://n8n.amfestopas.com.br/webhook/amf-site-form';

type Body = {
  nome?: string;
  telefone?: string;
  email?: string;
  empresa?: string;
  prazo_compra?: string;
  mensagem?: string;
  origem?: Record<string, string>;
};

const clean = (v: unknown, max = 500) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido' }, { status: 400 });
  }

  const nome = clean(body.nome, 120);
  const digits = clean(body.telefone, 40).replace(/\D/g, '');
  if (!nome || digits.length < 10) {
    return NextResponse.json({ ok: false, error: 'Nome e telefone são obrigatórios' }, { status: 400 });
  }
  // Telefone sempre em E.164 (+55...), regra da casa para o CRM.
  const sem55 = digits.startsWith('55') && digits.length >= 12 ? digits.slice(2) : digits;
  const telefone = `+55${sem55}`;

  const o = body.origem && typeof body.origem === 'object' ? body.origem : {};
  const extra = [o.gclid && `gclid: ${clean(o.gclid, 200)}`, o.fbclid && `fbclid: ${clean(o.fbclid, 200)}`]
    .filter(Boolean)
    .join(' | ');
  const mensagem = [clean(body.mensagem, 2000), extra].filter(Boolean).join('\n');

  // Nunca enviar campo website/hp preenchido: é o filtro de robô do n8n.
  const payload = {
    _origem: 'lp',
    nome,
    telefone,
    email: clean(body.email, 120),
    empresa: clean(body.empresa, 120),
    prazo_compra: clean(body.prazo_compra, 80),
    mensagem,
    utm_source: clean(o.utm_source, 200),
    utm_medium: clean(o.utm_medium, 200),
    utm_campaign: clean(o.utm_campaign, 200),
    utm_term: clean(o.utm_term, 200),
    utm_content: clean(o.utm_content, 200),
    pagina: clean(o.pagina, 500),
  };

  try {
    const r = await fetch(WEBHOOK, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Obrigatório: sem ele o n8n descarta o envio como robô.
        Origin: 'https://lp.amfestopas.com.br',
      },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      const t = await r.text().catch(() => '');
      console.error('[AMF] n8n recusou o lead', r.status, t.slice(0, 200), telefone);
      return NextResponse.json({ ok: false, error: 'Falha ao registrar' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('[AMF] erro de conexão com o n8n', e, telefone);
    return NextResponse.json({ ok: false, error: 'Erro de conexão' }, { status: 502 });
  }
}
