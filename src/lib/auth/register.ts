import { getSupabaseClient } from '../../../lib/supabaseClient';

export async function signUp(email: string, password: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Supabase configuration is missing');

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data.user;
}


