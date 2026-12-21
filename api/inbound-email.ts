// Webhook do Resend (email.received) para os endereços @ampliasolutions.pt.
// O aviso traz só os metadados: o corpo e os anexos vão-se buscar à API do Resend.
// Ler emails recebidos exige uma chave com "Full access" (RESEND_INBOUND_API_KEY);
// sem ela usa-se RESEND_API_KEY.
import { ampliaRecipient, buildForward, verifySvixSignature } from './lib/inbound-forward.js';

const MAX_BODY_BYTES = 256 * 1024;

async function readRawBody(req: any): Promise<string | null> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  await new Promise<void>((resolve, reject) => {
    req.on('data', (chunk: Uint8Array) => {
      size += chunk.length;
      if (size <= MAX_BODY_BYTES) chunks.push(chunk);
    });
    req.on('end', () => resolve());
    req.on('error', reject);
  });
  if (size > MAX_BODY_BYTES) return null;
  return Buffer.concat(chunks).toString('utf8');
}

function apiKey(): string {
  return (process.env.RESEND_INBOUND_API_KEY || process.env.RESEND_API_KEY || '').trim();
}

async function resendGet(path: string) {
  const res = await fetch(`https://api.resend.com${path}`, {
    headers: { Authorization: `Bearer ${apiKey()}` },
    signal: AbortSignal.timeout(15_000),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Resend ${res.status}: ${data?.message || 'erro'}`);
  return data;
}

const stripHtml = (html: string) =>
  html.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawBody = await readRawBody(req);
  if (rawBody === null) {
    res.status(413).json({ error: 'Payload too large' });
    return;
  }

  const ok = verifySvixSignature(
    rawBody,
    {
      id: String(req.headers?.['svix-id'] || ''),
      timestamp: String(req.headers?.['svix-timestamp'] || ''),
      signature: String(req.headers?.['svix-signature'] || ''),
    },
    (process.env.RESEND_WEBHOOK_SECRET || '').trim(),
  );
  if (!ok) {
    res.status(400).json({ error: 'invalid_signature' });
    return;
  }

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    res.status(400).json({ error: 'invalid_json' });
    return;
  }
  if (event?.type !== 'email.received') {
    res.status(200).json({ ignored: true });
    return;
  }

  const emailId = String(event.data?.email_id || '');
  const recipient = ampliaRecipient(event.data?.to);
  if (!emailId || !recipient) {
    // Outro domínio ou endereço não definido: não se reencaminha.
    res.status(200).json({ ignored: true });
    return;
  }

  try {
    const email = await resendGet(`/emails/receiving/${encodeURIComponent(emailId)}`);
    const list = await resendGet(`/emails/receiving/${encodeURIComponent(emailId)}/attachments`).catch(() => ({ data: [] }));
    const body = buildForward(
      {
        recipient,
        from: String(email?.from || event.data?.from || ''),
        subject: String(event.data?.subject || email?.subject || ''),
        text: String(email?.text || '').trim() || stripHtml(String(email?.html || '')),
        html: String(email?.html || ''),
        attachments: (list?.data || []) as any[],
      },
      process.env.INBOUND_FORWARD_FROM?.trim() || 'Amplia Solutions <noreply@ampliasolutions.pt>',
      process.env.CONTACT_EMAIL?.trim() || 'ampliasolutions.pt@gmail.com',
    );
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(15_000),
      headers: {
        Authorization: `Bearer ${apiKey()}`,
        'Content-Type': 'application/json',
        // O Resend pode repetir o aviso: cada email só é reencaminhado uma vez.
        'Idempotency-Key': `amplia-forward-${emailId}`,
      },
      body: JSON.stringify(body),
    });
    const data: any = await sent.json().catch(() => ({}));
    if (!sent.ok) throw new Error(`Resend ${sent.status}: ${data?.message || 'erro'}`);
    res.status(200).json({ forwarded: true });
  } catch (error: any) {
    console.error('[inbound-email] forward failed:', error?.message);
    // 500: o Resend volta a tentar mais tarde.
    res.status(500).json({ error: 'forward_failed' });
  }
}
