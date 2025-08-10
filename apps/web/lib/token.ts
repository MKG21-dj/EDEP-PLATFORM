import crypto from 'crypto';

export function signReportToken(responseId: string, ttlHours: number) {
  const exp = Date.now() + ttlHours * 3600_000;
  const payload = JSON.stringify({ r: responseId, e: exp });
  const b64 = Buffer.from(payload).toString('base64url');
  const secret = process.env.REPORT_TOKEN_SECRET || 'change-me';
  const sig = crypto.createHmac('sha256', secret).update(b64).digest('base64url');
  return `${b64}.${sig}`;
}

export function verifyReportToken(token: string): { responseId: string; exp: number } | null {
  const [b64, sig] = token.split('.');
  if (!b64 || !sig) return null;
  const secret = process.env.REPORT_TOKEN_SECRET || 'change-me';
  const expected = crypto.createHmac('sha256', secret).update(b64).digest('base64url');
  if (expected !== sig) return null;
  try {
    const payload = JSON.parse(Buffer.from(b64, 'base64url').toString());
    if (Date.now() > payload.e) return null;
    return { responseId: payload.r, exp: payload.e };
  } catch {
    return null;
  }
}


