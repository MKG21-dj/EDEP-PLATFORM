const required = [
  'NEXT_PUBLIC_APP_URL',
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'OPENAI_API_KEY',
  'DATABASE_URL',
  'REDIS_URL',
  'S3_ENDPOINT',
  'S3_BUCKET',
  'S3_ACCESS_KEY',
  'S3_SECRET_KEY',
  'EMAIL_SMTP_HOST',
  'EMAIL_SMTP_PORT',
  'EMAIL_FROM'
] as const;

type RequiredKey = typeof required[number];

export function getEnv() {
  const missing: string[] = [];
  for (const key of required) {
    if (process.env[key] == null || `${process.env[key]}`.length === 0) {
      missing.push(key);
    }
  }
  if (missing.length) {
    // Throwing at import-time will surface during boot in dev/build
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
  return Object.fromEntries(
    required.map((k) => [k, process.env[k] as string])
  ) as Record<RequiredKey, string>;
}


