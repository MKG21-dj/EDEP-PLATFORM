import { ZodError, ZodTypeAny } from 'zod'

export function json(data: any, init: number | ResponseInit = 200) {
  const status = typeof init === 'number' ? init : init.status ?? 200
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
    ...(typeof init === 'number' ? undefined : init),
  })
}

export function badRequest(message: string, details?: any) {
  return json({ error: message, details }, 400)
}

export function rateLimitKey(ip: string | null, userId: string | null) {
  return `rl:${userId || 'anon'}:${ip || '0.0.0.0'}`
}

export async function validate<T extends ZodTypeAny>(schema: T, body: unknown) {
  try {
    return { ok: true as const, data: await schema.parseAsync(body) }
  } catch (e) {
    if (e instanceof ZodError) return { ok: false as const, error: e.flatten() }
    return { ok: false as const, error: { message: 'invalid' } }
  }
}

export function redact(obj: any): any {
  const SENS = ['password', 'token', 'email', 'name', 'ip', 'answers']
  if (obj == null || typeof obj !== 'object') return obj
  const out: any = Array.isArray(obj) ? [] : {}
  for (const [k, v] of Object.entries(obj)) {
    if (SENS.includes(k)) out[k] = '[REDACTED]'
    else if (typeof v === 'object') out[k] = redact(v)
    else out[k] = v
  }
  return out
}


