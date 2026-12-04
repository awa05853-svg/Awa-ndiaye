import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"
import { DEFAULT_PORTFOLIO_DATA, PortfolioData } from "../data/portfolio"
import {
  fetchCloudPortfolio,
  isSupabaseConfigured,
  saveCloudPortfolio,
  supabase,
  uploadPortfolioMedia,
} from "../lib/supabase"

const LOCAL_PREVIEW_KEY = "awa_portfolio_preview_v1"

function mergePortfolioData(
  incoming: Partial<PortfolioData> | null | undefined
): PortfolioData {
  if (!incoming) return DEFAULT_PORTFOLIO_DATA
  return {
    profile: {
      ...DEFAULT_PORTFOLIO_DATA.profile,
      ...incoming.profile,
      heroHeadline: {
        ...DEFAULT_PORTFOLIO_DATA.profile.heroHeadline,
        ...(incoming.profile?.heroHeadline || {}),
      },
      portrait: {
        ...DEFAULT_PORTFOLIO_DATA.profile.portrait,
        ...(incoming.profile?.portrait || {}),
      },
      cv: {
        ...DEFAULT_PORTFOLIO_DATA.profile.cv,
        ...(incoming.profile?.cv || {}),
      },
    },
    about: {
      ...DEFAULT_PORTFOLIO_DATA.about,
      ...incoming.about,
      distinction: {
        ...DEFAULT_PORTFOLIO_DATA.about.distinction,
        ...(incoming.about?.distinction || {}),
      },
    },
    skills:
      Array.isArray(incoming.skills) && incoming.skills.length > 0
        ? incoming.skills
        : DEFAULT_PORTFOLIO_DATA.skills,
    projects:
      Array.isArray(incoming.projects) && incoming.projects.length > 0
        ? incoming.projects
        : DEFAULT_PORTFOLIO_DATA.projects,
    experiences:
      Array.isArray(incoming.experiences) && incoming.experiences.length > 0
        ? incoming.experiences
        : DEFAULT_PORTFOLIO_DATA.experiences,
    contact: {
      ...DEFAULT_PORTFOLIO_DATA.contact,
      ...incoming.contact,
    },
  }
}

interface PortfolioContextValue {
  data: PortfolioData
  isCloudConfigured: boolean
  isLoadingCloud: boolean
  lastSyncedAt: string | null
  syncError: string | null
  savePortfolio: (
    next: PortfolioData
  ) => Promise<{ ok: boolean; error?: string; mode: "cloud" | "local" }>
  resetToDefaults: () => Promise<{ ok: boolean; error?: string }>
  uploadMedia: (
    file: File,
    folder: "portrait" | "projects" | "documents"
  ) => Promise<{ url: string | null; error: string | null }>
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null)

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(() => {
    if (!isSupabaseConfigured && typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem(LOCAL_PREVIEW_KEY)
        if (saved) {
          return mergePortfolioData(JSON.parse(saved) as Partial<PortfolioData>)
        }
      } catch {
        // Ignore invalid local storage state
      }
    }
    return DEFAULT_PORTFOLIO_DATA
  })

  const [isLoadingCloud, setIsLoadingCloud] = useState(isSupabaseConfigured)
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null)
  const [syncError, setSyncError] = useState<string | null>(null)

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true

    const load = async () => {
      setIsLoadingCloud(true)
      const res = await fetchCloudPortfolio()
      if (!active) return
      if (res.error) {
        setSyncError(res.error)
      } else if (res.data) {
        setData(mergePortfolioData(res.data))
        setLastSyncedAt(res.updatedAt)
        setSyncError(null)
      }
      setIsLoadingCloud(false)
    }

    load()

    // Écoute temps réel des mises à jour Supabase si Realtime est activé
    const channel = supabase
      ?.channel("portfolio-content-live")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "portfolio_content",
          filter: "id=eq.main",
        },
        (payload) => {
          const row = payload.new as {
            data?: Partial<PortfolioData>
            updated_at?: string
          } | null
          if (row?.data) {
            setData(mergePortfolioData(row.data))
            if (row.updated_at) setLastSyncedAt(row.updated_at)
          }
        }
      )
      .subscribe()

    return () => {
      active = false
      if (channel && supabase) {
        supabase.removeChannel(channel)
      }
    }
  }, [])

  const savePortfolio = useCallback(
    async (
      next: PortfolioData
    ): Promise<{ ok: boolean; error?: string; mode: "cloud" | "local" }> => {
      if (isSupabaseConfigured) {
        const res = await saveCloudPortfolio(next)
        if (res.error) {
          return { ok: false, error: res.error, mode: "cloud" }
        }
        setData(next)
        setLastSyncedAt(res.updatedAt)
        setSyncError(null)
        return { ok: true, mode: "cloud" }
      }

      // Mode aperçu local tant que `.env` Supabase n'est pas encore renseigné
      try {
        window.localStorage.setItem(LOCAL_PREVIEW_KEY, JSON.stringify(next))
      } catch {
        return {
          ok: false,
          error:
            "Stockage local saturé (image trop lourde en aperçu local). Connectez Supabase Storage pour héberger vos médias.",
          mode: "local",
        }
      }
      const now = new Date().toISOString()
      setData(next)
      setLastSyncedAt(now)
      return { ok: true, mode: "local" }
    },
    []
  )

  const resetToDefaults = useCallback(async () => {
    if (isSupabaseConfigured) {
      const res = await saveCloudPortfolio(DEFAULT_PORTFOLIO_DATA)
      if (res.error) return { ok: false, error: res.error }
      setData(DEFAULT_PORTFOLIO_DATA)
      setLastSyncedAt(res.updatedAt)
      return { ok: true }
    }

    try {
      window.localStorage.removeItem(LOCAL_PREVIEW_KEY)
    } catch {
      // ignore
    }
    setData(DEFAULT_PORTFOLIO_DATA)
    setLastSyncedAt(null)
    return { ok: true }
  }, [])

  const uploadMedia = useCallback(
    async (file: File, folder: "portrait" | "projects" | "documents") => {
      return uploadPortfolioMedia(file, folder)
    },
    []
  )

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isCloudConfigured: isSupabaseConfigured,
        isLoadingCloud,
        lastSyncedAt,
        syncError,
        savePortfolio,
        resetToDefaults,
        uploadMedia,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error("usePortfolio doit être utilisé dans un PortfolioProvider")
  }
  return ctx
}
