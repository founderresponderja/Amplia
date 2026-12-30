import { assertSameOrigin } from './lib/origin.js';
import { checkRateLimit, checkTotalLimit, getClientIp, parseJsonBodyWithLimit } from './lib/request-security.js';
import { sendProductNotifyEmail } from './lib/resend-mail.js';

const NOTIFY_BODY_LIMIT_BYTES = 4 * 1024;
const NOTIFY_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const NOTIFY_RATE_LIMIT_MAX_REQUESTS = 5;
// Todos os visitantes juntos, por dia: a conta de email envia 100 e o formulário de contacto precisa deles.
const NOTIFY_TOTAL_WINDOW_MS = 24 * 60 * 60 * 1000;
const NOTIFY_TOTAL_MAX_REQUESTS = 25;
// O nome vem daqui e não do pedido: quem chama a rota não escolhe o que aparece no email da equipa.
const PRODUCTS: Record<string, string> = { homestudio: 'Home Studio', avrio: 'Avrio', relvo: 'Relvo', fuso: 'Fuso' };

function sanitizeText(value: string, max: number) {
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);
}

export default async function handler(req: { method?: string; body?: unknown; headers?: any }, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (!assertSameOrigin(req)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return;
  }

  // Cada pedido envia um email: sem limite, um programa enchia a caixa de correio e gastava os envios do dia.
  const rate = checkRateLimit({
    key: `notify:${getClientIp(req)}`,
    limit: NOTIFY_RATE_LIMIT_MAX_REQUESTS,
    windowMs: NOTIFY_RATE_LIMIT_WINDOW_MS,
  });
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    res.status(429).json({ error: 'rate_limited' });
    return;
  }

  const parsedBody = parseJsonBodyWithLimit(req.body, NOTIFY_BODY_LIMIT_BYTES);
  if (!parsedBody.ok) {
    res.status(parsedBody.code === 'body_too_large' ? 413 : 400).json({ error: 'Invalid payload' });
    return;
  }
  const body = parsedBody.body;
  const subscriberEmail = sanitizeText(String(body.email || ''), 160);
  const productKey = sanitizeText(String(body.productKey || body.product || ''), 64);
  const productName = Object.hasOwn(PRODUCTS, productKey) ? PRODUCTS[productKey] : undefined;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(subscriberEmail) || !productName) {
    res.status(400).json({ error: 'Invalid payload' });
    return;
  }

  // Só os pedidos que iam mesmo sair contam para o teto de todos: os inválidos não fecham a porta a ninguém.
  const total = checkTotalLimit('notify', NOTIFY_TOTAL_MAX_REQUESTS, NOTIFY_TOTAL_WINDOW_MS);
  if (!total.allowed) {
    res.setHeader('Retry-After', String(total.retryAfterSec));
    res.status(429).json({ error: 'rate_limited' });
    return;
  }

  const result = await sendProductNotifyEmail({
    subscriberEmail,
    productName,
    productKey,
  });
  if (!result.ok) {
    res.status(500).json({ error: result.error });
    return;
  }

  res.status(200).json({ success: true });
}

