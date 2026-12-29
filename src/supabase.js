import { createClient } from '@supabase/supabase-js'
import { defaultContent } from './data'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
export const supabase = supabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null

export async function loadPortfolioContent() {
  if (!supabase) return defaultContent
  try {
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('id', 1)
      .maybeSingle()
    if (error) throw error
    return data?.content ? { ...defaultContent, ...data.content } : defaultContent
  } catch (error) {
    console.error('Could not load published portfolio content:', error)
    return defaultContent
  }
}

export async function uploadPublicAsset(file, folder = 'uploads') {
  if (!supabase) throw new Error('Supabase is not configured.')
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
  const path = `${folder}/${Date.now()}-${safeName}`
  const { error } = await supabase.storage
    .from('portfolio-assets')
    .upload(path, file, { upsert: false, contentType: file.type || 'application/octet-stream' })
  if (error) throw error
  const { data } = supabase.storage.from('portfolio-assets').getPublicUrl(path)
  return data.publicUrl
}
