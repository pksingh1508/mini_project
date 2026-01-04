import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
// const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseUrl = "https://byxldunnlepccwpzplbn.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5eGxkdW5ubGVwY2N3cHpwbGJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3MDU2MzMsImV4cCI6MjA3MjI4MTYzM30.GvFEMOnUMqI-zCQgJuzk5mYeiIM8FLe5BRkMemDMRAY"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
