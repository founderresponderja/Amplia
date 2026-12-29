import { assertSameOrigin } from './lib/origin.js';
import { checkRateLimit, getClientIp, parseJsonBodyWithLimit } from './lib/request-security.js';
import { sendProductNotifyEmail } from './lib/resend-mail.js';

const NOTIFY_BODY_LIMIT_BYTES = 4 * 1024;
const NOTIFY_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const NOTIFY_RATE_LIMIT_MAX_REQUESTS = 5;
const ALLOWED_KEYS = new Set(['homestudio', 'avrio', 'relvo', 'fuso']);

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
  const productName = sanitizeText(String(body.productName || ''), 160);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(subscriberEmail) || !productName || !ALLOWED_KEYS.has(productKey)) {
    res.status(400).json({ error: 'Invalid payload' });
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

