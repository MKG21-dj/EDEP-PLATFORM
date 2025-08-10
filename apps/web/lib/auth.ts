import { createClient } from '@supabase/supabase-js'

export function getSupabaseServer() {
  const url = process.env.SUPABASE_URL as string
  const anon = process.env.SUPABASE_ANON_KEY as string
  if (!url || !anon) throw new Error('Supabase env missing')
  return createClient(url, anon, { auth: { persistSession: false } })
}

export async function getSessionUserId(cookies: Record<string, string> = {}) {
  const supabase = getSupabaseServer()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user) return null
  return data.user.id
}


