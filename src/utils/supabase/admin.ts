import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseUrl = "https://byxldunnlepccwpzplbn.supabase.co"
// const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const supabaseServiceKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5eGxkdW5ubGVwY2N3cHpwbGJuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjcwNTYzMywiZXhwIjoyMDcyMjgxNjMzfQ.DXahf2gKvlceihg5P2gK0nm6ijzO2A9ziMrkyxcfEpk"

if (!supabaseUrl || !supabaseServiceKey) {
  // Prevent crash during build time or if envs are missing
  if (process.env.NODE_ENV === 'development') {
    console.error('Missing Supabase keys')
  }
}

// Fallback to avoid immediate crash on module load, but methods will fail
export const supabaseAdmin = createClient(
  supabaseUrl || '', 
  supabaseServiceKey || '', 
  {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})
