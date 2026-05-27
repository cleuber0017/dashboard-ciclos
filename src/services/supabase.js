import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'SUA_URL'
const supabaseKey = 'SUA_CHAVE'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)