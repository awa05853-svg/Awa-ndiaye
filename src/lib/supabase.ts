import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import type { PortfolioData } from "../data/portfolio"

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || ""
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || ""

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null

const CONTENT_ROW_ID = "main"
const MEDIA_BUCKET = "portfolio-media"

export async function fetchCloudPortfolio(): Promise<{
  data: Partial<PortfolioData> | null
  updatedAt: string | null
  error: string | null
}> {
  if (!supabase) {
    return { data: null, updatedAt: null, error: null }
  }

  const { data, error } = await supabase
    .from("portfolio_content")
    .select("data, updated_at")
    .eq("id", CONTENT_ROW_ID)
    .maybeSingle()

  if (error) {
    return { data: null, updatedAt: null, error: error.message }
  }

  if (!data) {
    return { data: null, updatedAt: null, error: null }
  }

  return {
    data: data.data as Partial<PortfolioData>,
    updatedAt: (data.updated_at as string) || null,
    error: null,
  }
}

export async function saveCloudPortfolio(
  payload: PortfolioData
): Promise<{ updatedAt: string | null; error: string | null }> {
  if (!supabase) {
    return { updatedAt: null, error: "Supabase n'est pas configuré." }
  }

  const now = new Date().toISOString()
  const { error } = await supabase.from("portfolio_content").upsert(
    {
      id: CONTENT_ROW_ID,
      data: payload,
      updated_at: now,
    },
    { onConflict: "id" }
  )

  if (error) {
    return { updatedAt: null, error: error.message }
  }

  return { updatedAt: now, error: null }
}

/**
 * Téléverse une image ou un PDF vers Supabase Storage (`portfolio-media`)
 * et retourne son URL publique permanente.
 */
export async function uploadPortfolioMedia(
  file: File,
  folder: "portrait" | "projects" | "documents"
): Promise<{ url: string | null; error: string | null }> {
  if (!supabase) {
    // Mode aperçu local sans Supabase : encodage DataURL pour tester immédiatement
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = () =>
        resolve({ url: String(reader.result || ""), error: null })
      reader.onerror = () =>
        resolve({ url: null, error: "Impossible de lire le fichier." })
      reader.readAsDataURL(file)
    })
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "bin"
  const safeBase = file.name
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .slice(0, 40)
  const filePath = `${folder}/${Date.now()}-${safeBase}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
    })

  if (uploadError) {
    return { url: null, error: uploadError.message }
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath)
  return { url: data.publicUrl, error: null }
}
