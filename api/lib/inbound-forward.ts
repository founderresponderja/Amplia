import crypto from 'node:crypto';

/**
 * Endereços de email da Amplia (@ampliasolutions.pt).
 * O Resend recebe o email (registo MX do domínio), avisa /api/inbound-email
 * e este endpoint reencaminha para a caixa da equipa (CONTACT_EMAIL).
 * Emails para outros endereços do domínio são ignorados.
 */
export const INBOUND_DOMAIN = 'ampliasolutions.pt';
export const INBOUND_ADDRESSES = ['geral', 'seguranca', 'privacidade'] as const;
export const MAX_FORWARD_ATTACHMENTS = 10;

const addressOf = (v: unknown) => {
  const s = String(v ?? '').trim().toLowerCase();
  const m = s.match(/<([^>]+)>/);
  return (m ? m[1] : s).trim();
};

/** O primeiro endereço da Amplia a que o email foi enviado, ou null. */
export function ampliaRecipient(recipients: unknown): string | null {
  const list = Array.isArray(recipients) ? recipients : [recipients];
  for (const r of list) {
    const a = addressOf(r);
    const [local, domain] = a.split('@');
    if (domain === INBOUND_DOMAIN && (INBOUND_ADDRESSES as readonly string[]).includes(local)) return a;
  }
  return null;
}

/** Verificação da assinatura do aviso do Resend (formato Svix). */
export function verifySvixSignature(
  rawBody: string,
  headers: { id?: string; timestamp?: string; signature?: string },
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  if (!rawBody || !headers.id || !headers.timestamp || !headers.signature || !secret) return false;
  const ts = Number(headers.timestamp);
  if (!Number.isFinite(ts) || Math.abs(nowSeconds - ts) > 5 * 60) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const expected = crypto.createHmac('sha256', key).update(`${headers.id}.${headers.timestamp}.${rawBody}`).digest('base64');
  return headers.signature.split(' ').some((part) => {
    const sig = part.includes(',') ? part.split(',')[1] : part;
    const a = Buffer.from(sig || '');
    const b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

export interface ForwardInput {
  recipient: string;
  from: string;
  subject: string;
  text: string;
  html: string;
  attachments: Array<{ filename?: string | null; download_url?: string | null }>;
}

/** O pedido ao Resend para reencaminhar (sem enviar). */
export function buildForward(input: ForwardInput, sender: string, to: string) {
  const fromLabel = input.from || 'remetente desconhecido';
  const header = `Email recebido em ${input.recipient}, enviado por ${fromLabel}. Responda a este email para responder ao remetente.`;
  const attachments = input.attachments
    .filter((a) => a?.download_url)
    .slice(0, MAX_FORWARD_ATTACHMENTS)
    .map((a) => ({ path: String(a.download_url), filename: String(a.filename || 'anexo') }));
  return {
    from: sender,
    to: [to],
    reply_to: input.from ? [input.from] : undefined,
    subject: `[${input.recipient}] ${input.subject || '(sem assunto)'}`.slice(0, 250),
    text: `${header}\n\n${input.text || '(email sem texto)'}`,
    html: input.html
      ? `<p style="font-family:Arial,sans-serif;font-size:13px;color:#555">${header.replace(/[<>&]/g, '')}</p><hr>${input.html}`
      : undefined,
    ...(attachments.length ? { attachments } : {}),
  };
}
