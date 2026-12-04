import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import type { Session } from "@supabase/supabase-js"
import {
  Briefcase,
  Check,
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  FolderKanban,
  Layers,
  Lock,
  LogOut,
  Mail,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  User,
  Sparkles,
  X,
} from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import type {
  ExperienceItem,
  PortfolioData,
  PortfolioProject,
  SkillGroup,
} from "../data/portfolio"
import { supabase } from "../lib/supabase"
import { EDITORIAL_EASE } from "./MotionPrimitives"

interface AdminPanelProps {
  isOpen: boolean
  onClose: () => void
}

type AdminTab =
  | "profile"
  | "about"
  | "skills"
  | "projects"
  | "experiences"
  | "contact"

const TABS: { id: AdminTab; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Identité & Hero", icon: User },
  { id: "about", label: "À propos", icon: Sparkles },
  { id: "skills", label: "Compétences", icon: Layers },
  { id: "projects", label: "Projets", icon: FolderKanban },
  { id: "experiences", label: "Expérience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
]

function FieldLabel({ children }: { children: string }) {
  return (
    <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/55 mb-1.5">
      {children}
    </label>
  )
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[#171717]/15 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#FA8F83] focus:outline-none focus:ring-2 focus:ring-[#FA8F83]/25 transition-colors"

const TEXTAREA_CLASS = `${INPUT_CLASS} min-h-[88px] resize-y`

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const {
    data,
    isCloudConfigured,
    lastSyncedAt,
    savePortfolio,
    resetToDefaults,
    uploadMedia,
  } = usePortfolio()

  const [session, setSession] = useState<Session | null>(null)
  const [authChecked, setAuthChecked] = useState(!isCloudConfigured)
  const [localPreviewEntered, setLocalPreviewEntered] = useState(false)

  // Auth form state
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState<string | null>(null)
  const [authLoading, setAuthLoading] = useState(false)

  // Editor state
  const [activeTab, setActiveTab] = useState<AdminTab>("profile")
  const [draft, setDraft] = useState<PortfolioData>(data)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingKey, setUploadingKey] = useState<string | null>(null)
  const [toast, setToast] = useState<{
    type: "ok" | "error"
    message: string
  } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  // Sync draft when data updates externally and not dirty
  useEffect(() => {
    if (!dirty) setDraft(data)
  }, [data, dirty])

  // Track Supabase Auth session
  useEffect(() => {
    if (!supabase) {
      setAuthChecked(true)
      return
    }
    let mounted = true
    supabase.auth.getSession().then(({ data: res }) => {
      if (!mounted) return
      setSession(res.session)
      setAuthChecked(true)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // Lock page scroll while Admin Studio is open
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  const showToast = (type: "ok" | "error", message: string) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 4000)
  }

  const updateDraft = (updater: (prev: PortfolioData) => PortfolioData) => {
    setDraft((prev) => updater(prev))
    setDirty(true)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setAuthLoading(true)
    setAuthError(null)
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    setAuthLoading(false)
    if (error) {
      setAuthError("Identifiants incorrects ou compte non autorisé.")
    } else {
      setPassword("")
    }
  }

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
    setLocalPreviewEntered(false)
    onClose()
  }

  const handleSave = async () => {
    setSaving(true)
    const res = await savePortfolio(draft)
    setSaving(false)
    if (res.ok) {
      setDirty(false)
      showToast(
        "ok",
        res.mode === "cloud"
          ? "Publié sur Supabase Cloud — visible en temps réel."
          : "Enregistré en aperçu local (configurez Supabase pour publier en ligne)."
      )
    } else {
      showToast("error", res.error || "Erreur lors de l'enregistrement.")
    }
  }

  const handleReset = async () => {
    if (!confirmReset) {
      setConfirmReset(true)
      setTimeout(() => setConfirmReset(false), 3500)
      return
    }
    setConfirmReset(false)
    const res = await resetToDefaults()
    if (res.ok) {
      setDirty(false)
      showToast("ok", "Contenu réinitialisé aux valeurs d'origine.")
    } else {
      showToast("error", res.error || "Impossible de réinitialiser.")
    }
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "portfolio-backup.json"
    a.click()
    URL.revokeObjectURL(url)
    showToast("ok", "Sauvegarde JSON téléchargée.")
  }

  const handleUpload = async (
    file: File | undefined,
    folder: "portrait" | "projects" | "documents",
    key: string,
    onDone: (url: string) => void
  ) => {
    if (!file) return
    setUploadingKey(key)
    const res = await uploadMedia(file, folder)
    setUploadingKey(null)
    if (res.error || !res.url) {
      showToast("error", res.error || "Échec du téléversement.")
      return
    }
    onDone(res.url)
    showToast("ok", "Média importé. Pensez à cliquer sur Enregistrer.")
  }

  const isAuthorized = isCloudConfigured
    ? Boolean(session)
    : localPreviewEntered

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="admin-studio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] bg-[#FFFFFF] text-[#171717] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Espace Administrateur du Portfolio"
        >
          {/* ─── AUTH / SETUP GATE ─── */}
          {!isAuthorized ? (
            <div className="min-h-full bg-[#171717] text-[#FFFFFF] editorial-grid-dark flex flex-col justify-between p-6 sm:p-10 overflow-y-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl font-extrabold tracking-[-0.04em]">
                    {data.profile.monogram}
                    <span className="text-[#FA8F83]">.</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFFFFF]/50">
                    / Admin Studio
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFFFFF]/20 text-xs font-mono uppercase tracking-[0.16em] text-[#FFFFFF]/80 hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Retour au site
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                className="w-full max-w-lg mx-auto my-10 rounded-[28px] bg-[#FFFFFF] text-[#171717] p-7 sm:p-10 shadow-2xl space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#171717] text-[#FA8F83] flex items-center justify-center">
                    <Lock className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#171717]/15 font-mono text-[10px] uppercase tracking-[0.18em]">
                    {isCloudConfigured ? (
                      <>
                        <Cloud className="w-3 h-3 text-[#FA8F83]" />
                        Supabase Connecté
                      </>
                    ) : (
                      <>
                        <CloudOff className="w-3 h-3 text-[#FA8F83]" />
                        Configuration requise
                      </>
                    )}
                  </span>
                </div>

                {!authChecked ? (
                  <p className="text-sm text-[#171717]/60">
                    Vérification de la session...
                  </p>
                ) : isCloudConfigured ? (
                  <>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
                        Connexion{" "}
                        <span className="font-editorial italic font-normal text-[#FA8F83]">
                          Admin
                        </span>
                      </h1>
                      <p className="text-sm text-[#171717]/60 mt-1">
                        Connectez-vous avec votre compte administrateur Supabase
                        pour éditer votre portfolio en temps réel.
                      </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <FieldLabel>Adresse email</FieldLabel>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="awa05853@gmail.com"
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <FieldLabel>Mot de passe</FieldLabel>
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className={INPUT_CLASS}
                        />
                      </div>

                      {authError && (
                        <p className="text-xs font-medium text-[#171717] bg-[#FA8F83]/20 border border-[#FA8F83] rounded-xl px-4 py-2.5">
                          {authError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full py-3.5 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#FA8F83] hover:text-[#171717] transition-colors disabled:opacity-50"
                      >
                        {authLoading ? "Connexion..." : "Accéder au Studio"}
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]">
                        Connecter{" "}
                        <span className="font-editorial italic font-normal text-[#FA8F83]">
                          Supabase Cloud
                        </span>
                      </h1>
                      <p className="text-sm text-[#171717]/65 mt-1.5 leading-relaxed">
                        Pour que vos modifications soient publiées en temps réel
                        pour tous vos visiteurs, activez votre projet Supabase
                        gratuit en 3 étapes :
                      </p>
                    </div>

                    <ol className="space-y-3 text-xs sm:text-sm text-[#171717]/75 border-y border-[#171717]/10 py-5">
                      <li className="flex gap-3">
                        <span className="font-mono text-[#FA8F83] font-bold">
                          01
                        </span>
                        <span>
                          Créez un projet gratuit sur{" "}
                          <strong className="text-[#171717]">supabase.com</strong>{" "}
                          puis créez votre compte admin dans{" "}
                          <em>Authentication → Users</em>.
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-mono text-[#FA8F83] font-bold">
                          02
                        </span>
                        <span>
                          Exécutez le fichier{" "}
                          <code className="px-1.5 py-0.5 rounded bg-[#171717]/5 font-mono text-[11px]">
                            supabase/schema.sql
                          </code>{" "}
                          dans <em>SQL Editor</em>.
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-mono text-[#FA8F83] font-bold">
                          03
                        </span>
                        <span>
                          Copiez{" "}
                          <code className="px-1.5 py-0.5 rounded bg-[#171717]/5 font-mono text-[11px]">
                            .env.example
                          </code>{" "}
                          en{" "}
                          <code className="px-1.5 py-0.5 rounded bg-[#171717]/5 font-mono text-[11px]">
                            .env
                          </code>{" "}
                          avec votre URL et votre clé <em>anon</em>, puis
                          redémarrez le serveur.
                        </span>
                      </li>
                    </ol>

                    <div className="space-y-3">
                      <button
                        onClick={() => setLocalPreviewEntered(true)}
                        className="w-full py-3.5 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#FA8F83] hover:text-[#171717] transition-colors"
                      >
                        Tester le Studio Admin (aperçu local)
                      </button>
                      <p className="text-[11px] text-center text-[#171717]/50">
                        En mode aperçu local, vos essais sont visibles sur ce
                        navigateur uniquement jusqu&apos;à la connexion Supabase.
                      </p>
                    </div>
                  </>
                )}
              </motion.div>

              <p className="text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFFFFF]/35">
                Accès sécurisé · Row Level Security &amp; Supabase Auth
              </p>
            </div>
          ) : (
            /* ─── AUTHENTICATED ADMIN STUDIO ─── */
            <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
              {/* Left Editorial Sidebar */}
              <aside className="lg:w-72 bg-[#171717] text-[#FFFFFF] flex flex-col justify-between p-5 sm:p-6 shrink-0 border-b lg:border-b-0 lg:border-r border-[#FFFFFF]/10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-extrabold tracking-[-0.04em]">
                        {draft.profile.monogram}
                        <span className="text-[#FA8F83]">.</span>
                      </span>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFFFFF]/45">
                        Admin Studio
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="lg:hidden p-2 rounded-full border border-[#FFFFFF]/20 text-[#FFFFFF]"
                      aria-label="Fermer l'admin"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Cloud status pill */}
                  <div className="rounded-2xl bg-[#FFFFFF]/[0.05] border border-[#FFFFFF]/10 px-4 py-3 space-y-1">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FA8F83]">
                      <span className="w-2 h-2 rounded-full bg-[#FA8F83]" />
                      <span>
                        {isCloudConfigured ? "Supabase Cloud" : "Aperçu Local"}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#FFFFFF]/55 truncate">
                      {session?.user?.email ||
                        "Configurez .env pour publier en ligne"}
                    </p>
                  </div>

                  {/* Navigation Tabs */}
                  <nav
                    className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0"
                    aria-label="Sections administrables"
                  >
                    {TABS.map((t) => {
                      const Icon = t.icon
                      const active = activeTab === t.id
                      return (
                        <button
                          key={t.id}
                          onClick={() => setActiveTab(t.id)}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? "bg-[#FA8F83] text-[#171717] font-semibold"
                              : "text-[#FFFFFF]/70 hover:bg-[#FFFFFF]/8 hover:text-[#FFFFFF]"
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{t.label}</span>
                        </button>
                      )
                    })}
                  </nav>
                </div>

                {/* Bottom Sidebar Utilities */}
                <div className="hidden lg:flex flex-col gap-2 pt-6 border-t border-[#FFFFFF]/10">
                  <button
                    onClick={handleExportJson}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs text-[#FFFFFF]/70 hover:bg-[#FFFFFF]/8 hover:text-[#FFFFFF] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Exporter JSON (Backup)</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs text-[#FFFFFF]/70 hover:bg-[#FFFFFF]/8 hover:text-[#FFFFFF] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Voir le portfolio</span>
                  </button>

                  {isCloudConfigured && (
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs text-[#FA8F83] hover:bg-[#FA8F83]/15 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Se déconnecter</span>
                    </button>
                  )}
                </div>
              </aside>

              {/* Right Editor Workspace */}
              <div className="flex-1 flex flex-col min-h-0 bg-[#FFFFFF]">
                {/* Top Action Bar */}
                <div className="px-5 sm:px-8 py-4 border-b border-[#171717]/10 flex flex-wrap items-center justify-between gap-4 bg-[#FFFFFF] shrink-0">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold tracking-[-0.025em]">
                      {TABS.find((t) => t.id === activeTab)?.label}
                    </h2>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/45">
                      {dirty
                        ? "Modifications non enregistrées"
                        : lastSyncedAt
                          ? `Synchronisé à ${new Date(lastSyncedAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`
                          : "Prêt à éditer"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#171717]/15 text-xs font-medium text-[#171717]/75 hover:border-[#FA8F83] hover:text-[#171717] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>
                        {confirmReset ? "Confirmer ?" : "Réinitialiser"}
                      </span>
                    </button>

                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FA8F83] text-[#171717] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors disabled:opacity-50"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>
                        {saving
                          ? "Publication..."
                          : isCloudConfigured
                            ? "Enregistrer & Publier"
                            : "Enregistrer (Aperçu)"}
                      </span>
                    </button>

                    <button
                      onClick={onClose}
                      className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-medium hover:bg-[#171717]/85 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Fermer</span>
                    </button>
                  </div>
                </div>

                {/* Toast Notification */}
                <AnimatePresence>
                  {toast && (
                    <motion.div
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className={`mx-5 sm:mx-8 mt-4 px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2.5 ${
                        toast.type === "ok"
                          ? "bg-[#171717] text-[#FFFFFF]"
                          : "bg-[#FA8F83]/25 border border-[#FA8F83] text-[#171717]"
                      }`}
                    >
                      <Check className="w-4 h-4 text-[#FA8F83] shrink-0" />
                      <span>{toast.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Scrollable Tab Content */}
                <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8">
                  <div className="max-w-4xl space-y-8 pb-12">
                    {/* ─── TAB 1: PROFILE & HERO ─── */}
                    {activeTab === "profile" && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <FieldLabel>Prénom</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.profile.firstName}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    firstName: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Nom</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.profile.lastName}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    lastName: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Monogramme (Navbar)</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.profile.monogram}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    monogram: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Métier / Titre</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.profile.role}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    role: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Localisation</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.profile.location}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    location: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Statut de disponibilité</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.profile.availability}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    availability: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                        </div>

                        <div className="p-6 rounded-2xl border border-[#171717]/12 space-y-4">
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FA8F83]">
                            Grand Titre Hero (3 lignes)
                          </p>
                          <div className="grid sm:grid-cols-3 gap-4">
                            <div>
                              <FieldLabel>Ligne 1</FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={draft.profile.heroHeadline.line1}
                                onChange={(e) =>
                                  updateDraft((p) => ({
                                    ...p,
                                    profile: {
                                      ...p.profile,
                                      heroHeadline: {
                                        ...p.profile.heroHeadline,
                                        line1: e.target.value,
                                      },
                                    },
                                  }))
                                }
                              />
                            </div>
                            <div>
                              <FieldLabel>Mot accent (Saumon italique)</FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={draft.profile.heroHeadline.accentWord}
                                onChange={(e) =>
                                  updateDraft((p) => ({
                                    ...p,
                                    profile: {
                                      ...p.profile,
                                      heroHeadline: {
                                        ...p.profile.heroHeadline,
                                        accentWord: e.target.value,
                                      },
                                    },
                                  }))
                                }
                              />
                            </div>
                            <div>
                              <FieldLabel>Ligne 3</FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={draft.profile.heroHeadline.line2}
                                onChange={(e) =>
                                  updateDraft((p) => ({
                                    ...p,
                                    profile: {
                                      ...p.profile,
                                      heroHeadline: {
                                        ...p.profile.heroHeadline,
                                        line2: e.target.value,
                                      },
                                    },
                                  }))
                                }
                              />
                            </div>
                          </div>
                          <div>
                            <FieldLabel>Phrase courte d&apos;accroche</FieldLabel>
                            <textarea
                              className={TEXTAREA_CLASS}
                              value={draft.profile.heroTagline}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  profile: {
                                    ...p.profile,
                                    heroTagline: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                        </div>

                        {/* Portrait & CV Uploads */}
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="p-5 rounded-2xl border border-[#171717]/12 space-y-4">
                            <FieldLabel>Photo Portrait</FieldLabel>
                            <div className="flex items-center gap-4">
                              <img
                                src={draft.profile.portrait.src}
                                alt={draft.profile.portrait.alt}
                                className="w-16 h-20 rounded-xl object-cover border border-[#171717]/10"
                              />
                              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-medium hover:bg-[#FA8F83] hover:text-[#171717] transition-colors cursor-pointer">
                                <Upload className="w-3.5 h-3.5" />
                                <span>
                                  {uploadingKey === "portrait"
                                    ? "Envoi..."
                                    : "Changer la photo"}
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleUpload(
                                      e.target.files?.[0],
                                      "portrait",
                                      "portrait",
                                      (url) =>
                                        updateDraft((p) => ({
                                          ...p,
                                          profile: {
                                            ...p.profile,
                                            portrait: {
                                              ...p.profile.portrait,
                                              src: url,
                                            },
                                          },
                                        }))
                                    )
                                  }
                                />
                              </label>
                            </div>
                          </div>

                          <div className="p-5 rounded-2xl border border-[#171717]/12 space-y-4">
                            <FieldLabel>Curriculum Vitae (PDF)</FieldLabel>
                            <div className="flex items-center justify-between gap-3">
                              <a
                                href={draft.profile.cv.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-mono underline text-[#171717]/70 hover:text-[#FA8F83]"
                              >
                                Voir le PDF actuel ↗
                              </a>
                              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#171717]/20 text-xs font-medium hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors cursor-pointer">
                                <Upload className="w-3.5 h-3.5" />
                                <span>
                                  {uploadingKey === "cv"
                                    ? "Envoi..."
                                    : "Importer un CV"}
                                </span>
                                <input
                                  type="file"
                                  accept="application/pdf"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleUpload(
                                      e.target.files?.[0],
                                      "documents",
                                      "cv",
                                      (url) =>
                                        updateDraft((p) => ({
                                          ...p,
                                          profile: {
                                            ...p.profile,
                                            cv: { ...p.profile.cv, href: url },
                                          },
                                        }))
                                    )
                                  }
                                />
                              </label>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* ─── TAB 2: ABOUT ─── */}
                    {activeTab === "about" && (
                      <div className="space-y-6">
                        <div className="grid sm:grid-cols-3 gap-4">
                          <div>
                            <FieldLabel>Titre début</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.about.manifestoLead}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  about: {
                                    ...p.about,
                                    manifestoLead: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Mot accent saumon</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.about.manifestoAccent}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  about: {
                                    ...p.about,
                                    manifestoAccent: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Titre fin</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.about.manifestoEnd}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  about: {
                                    ...p.about,
                                    manifestoEnd: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          {draft.about.paragraphs.map((para, idx) => (
                            <div key={idx}>
                              <FieldLabel>{`Paragraphe ${idx + 1}`}</FieldLabel>
                              <textarea
                                className={TEXTAREA_CLASS}
                                value={para}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const paragraphs = [...p.about.paragraphs]
                                    paragraphs[idx] = e.target.value
                                    return {
                                      ...p,
                                      about: { ...p.about, paragraphs },
                                    }
                                  })
                                }
                              />
                            </div>
                          ))}
                        </div>

                        <div className="p-6 rounded-2xl border border-[#171717]/12 space-y-4">
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FA8F83]">
                            Distinction &amp; Témoignage
                          </p>
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <FieldLabel>Titre</FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={draft.about.distinction.title}
                                onChange={(e) =>
                                  updateDraft((p) => ({
                                    ...p,
                                    about: {
                                      ...p.about,
                                      distinction: {
                                        ...p.about.distinction,
                                        title: e.target.value,
                                      },
                                    },
                                  }))
                                }
                              />
                            </div>
                            <div>
                              <FieldLabel>Organisation</FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={draft.about.distinction.org}
                                onChange={(e) =>
                                  updateDraft((p) => ({
                                    ...p,
                                    about: {
                                      ...p.about,
                                      distinction: {
                                        ...p.about.distinction,
                                        org: e.target.value,
                                      },
                                    },
                                  }))
                                }
                              />
                            </div>
                          </div>
                          <div>
                            <FieldLabel>Citation</FieldLabel>
                            <textarea
                              className={TEXTAREA_CLASS}
                              value={draft.about.distinction.quote}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  about: {
                                    ...p.about,
                                    distinction: {
                                      ...p.about.distinction,
                                      quote: e.target.value,
                                    },
                                  },
                                }))
                              }
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ─── TAB 3: SKILLS ─── */}
                    {activeTab === "skills" && (
                      <div className="space-y-5">
                        {draft.skills.map((skill, idx) => (
                          <div
                            key={`${skill.index}-${idx}`}
                            className="p-6 rounded-2xl border border-[#171717]/12 space-y-4"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-[#FA8F83]">
                                Compétence {skill.index}
                              </span>
                              {draft.skills.length > 1 && (
                                <button
                                  onClick={() =>
                                    updateDraft((p) => ({
                                      ...p,
                                      skills: p.skills
                                        .filter((_, i) => i !== idx)
                                        .map((s, i) => ({
                                          ...s,
                                          index: String(i + 1).padStart(2, "0"),
                                        })),
                                    }))
                                  }
                                  className="inline-flex items-center gap-1 text-xs text-[#171717]/50 hover:text-[#FA8F83]"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  Supprimer
                                </button>
                              )}
                            </div>

                            <div className="grid sm:grid-cols-3 gap-4">
                              <div>
                                <FieldLabel>Titre</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={skill.title}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const skills = [...p.skills]
                                      skills[idx] = {
                                        ...skill,
                                        title: e.target.value,
                                      }
                                      return { ...p, skills }
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel>Accroche courte</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={skill.headline}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const skills = [...p.skills]
                                      skills[idx] = {
                                        ...skill,
                                        headline: e.target.value,
                                      }
                                      return { ...p, skills }
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel>Motif graphique</FieldLabel>
                                <select
                                  className={INPUT_CLASS}
                                  value={skill.motif}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const skills = [...p.skills]
                                      skills[idx] = {
                                        ...skill,
                                        motif: e.target
                                          .value as SkillGroup["motif"],
                                      }
                                      return { ...p, skills }
                                    })
                                  }
                                >
                                  <option value="grid">Grille UX</option>
                                  <option value="layers">Calques Design</option>
                                  <option value="orbit">Orbite Projet</option>
                                  <option value="nodes">Réseau Outils</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <FieldLabel>Description</FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={skill.summary}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const skills = [...p.skills]
                                    skills[idx] = {
                                      ...skill,
                                      summary: e.target.value,
                                    }
                                    return { ...p, skills }
                                  })
                                }
                              />
                            </div>

                            <div>
                              <FieldLabel>
                                Outils / mots-clés (séparés par des virgules)
                              </FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={skill.items.join(", ")}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const skills = [...p.skills]
                                    skills[idx] = {
                                      ...skill,
                                      items: e.target.value
                                        .split(",")
                                        .map((v) => v.trim())
                                        .filter(Boolean),
                                    }
                                    return { ...p, skills }
                                  })
                                }
                              />
                            </div>
                          </div>
                        ))}

                        <button
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              skills: [
                                ...p.skills,
                                {
                                  index: String(p.skills.length + 1).padStart(
                                    2,
                                    "0"
                                  ),
                                  title: "Nouvelle compétence",
                                  headline: "Accroche courte.",
                                  summary: "Description concise.",
                                  items: ["Outil 1", "Outil 2"],
                                  motif: "grid",
                                },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-dashed border-[#171717]/25 text-xs font-semibold hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Ajouter une compétence
                        </button>
                      </div>
                    )}

                    {/* ─── TAB 4: PROJECTS ─── */}
                    {activeTab === "projects" && (
                      <div className="space-y-6">
                        {draft.projects.map((proj, idx) => (
                          <div
                            key={proj.id}
                            className="p-6 rounded-2xl border border-[#171717]/12 space-y-5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-[#FA8F83] font-bold">
                                  {proj.index}
                                </span>
                                <h3 className="text-base font-bold">
                                  {proj.title}
                                </h3>
                                {proj.isPlaceholder && (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#FA8F83]/20 text-[10px] font-mono uppercase">
                                    Emplacement libre
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-3">
                                <label className="inline-flex items-center gap-2 text-xs text-[#171717]/65 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(proj.isPlaceholder)}
                                    onChange={(e) =>
                                      updateDraft((p) => {
                                        const projects = [...p.projects]
                                        projects[idx] = {
                                          ...proj,
                                          isPlaceholder: e.target.checked,
                                        }
                                        return { ...p, projects }
                                      })
                                    }
                                    className="accent-[#FA8F83]"
                                  />
                                  Mode emplacement libre
                                </label>

                                {draft.projects.length > 1 && (
                                  <button
                                    onClick={() =>
                                      updateDraft((p) => ({
                                        ...p,
                                        projects: p.projects
                                          .filter((_, i) => i !== idx)
                                          .map((pr, i) => ({
                                            ...pr,
                                            index: String(i + 1).padStart(
                                              2,
                                              "0"
                                            ),
                                          })),
                                      }))
                                    }
                                    className="inline-flex items-center gap-1 text-xs text-[#171717]/50 hover:text-[#FA8F83]"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Supprimer
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel>Titre du projet</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={proj.title}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const projects = [...p.projects]
                                      projects[idx] = {
                                        ...proj,
                                        title: e.target.value,
                                      }
                                      return { ...p, projects }
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel>Sous-titre</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={proj.subtitle}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const projects = [...p.projects]
                                      projects[idx] = {
                                        ...proj,
                                        subtitle: e.target.value,
                                      }
                                      return { ...p, projects }
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel>Catégorie</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={proj.category}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const projects = [...p.projects]
                                      projects[idx] = {
                                        ...proj,
                                        category: e.target.value,
                                      }
                                      return { ...p, projects }
                                    })
                                  }
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <FieldLabel>Rôle</FieldLabel>
                                  <input
                                    className={INPUT_CLASS}
                                    value={proj.role}
                                    onChange={(e) =>
                                      updateDraft((p) => {
                                        const projects = [...p.projects]
                                        projects[idx] = {
                                          ...proj,
                                          role: e.target.value,
                                        }
                                        return { ...p, projects }
                                      })
                                    }
                                  />
                                </div>
                                <div>
                                  <FieldLabel>Année</FieldLabel>
                                  <input
                                    className={INPUT_CLASS}
                                    value={proj.year}
                                    onChange={(e) =>
                                      updateDraft((p) => {
                                        const projects = [...p.projects]
                                        projects[idx] = {
                                          ...proj,
                                          year: e.target.value,
                                        }
                                        return { ...p, projects }
                                      })
                                    }
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <FieldLabel>Description courte</FieldLabel>
                              <textarea
                                className={TEXTAREA_CLASS}
                                value={proj.shortDescription}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const projects = [...p.projects]
                                    projects[idx] = {
                                      ...proj,
                                      shortDescription: e.target.value,
                                    }
                                    return { ...p, projects }
                                  })
                                }
                              />
                            </div>

                            <div>
                              <FieldLabel>
                                Tags (séparés par des virgules)
                              </FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={proj.tags.join(", ")}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const projects = [...p.projects]
                                    projects[idx] = {
                                      ...proj,
                                      tags: e.target.value
                                        .split(",")
                                        .map((t) => t.trim())
                                        .filter(Boolean),
                                    }
                                    return { ...p, projects }
                                  })
                                }
                              />
                            </div>

                            {/* Cover image upload */}
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#171717]/10">
                              <div className="flex items-center gap-3">
                                {proj.coverImage ? (
                                  <img
                                    src={proj.coverImage}
                                    alt={proj.title}
                                    className="w-16 h-12 rounded-lg object-cover border border-[#171717]/10"
                                  />
                                ) : (
                                  <div className="w-16 h-12 rounded-lg bg-[#171717] text-[#FA8F83] flex items-center justify-center font-mono text-[10px]">
                                    AUTO
                                  </div>
                                )}
                                <span className="text-xs text-[#171717]/60">
                                  Image de couverture
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-[#FFFFFF] text-xs font-medium hover:bg-[#FA8F83] hover:text-[#171717] transition-colors cursor-pointer">
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>
                                    {uploadingKey === `cover-${proj.id}`
                                      ? "Envoi..."
                                      : "Importer couverture"}
                                  </span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleUpload(
                                        e.target.files?.[0],
                                        "projects",
                                        `cover-${proj.id}`,
                                        (url) =>
                                          updateDraft((p) => {
                                            const projects = [...p.projects]
                                            projects[idx] = {
                                              ...proj,
                                              coverImage: url,
                                              isPlaceholder: false,
                                            }
                                            return { ...p, projects }
                                          })
                                      )
                                    }
                                  />
                                </label>

                                <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#171717]/20 text-xs font-medium hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors cursor-pointer">
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>
                                    {uploadingKey === `gal-${proj.id}`
                                      ? "Envoi..."
                                      : "Ajouter à la galerie"}
                                  </span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                      const f = e.target.files?.[0]
                                      handleUpload(
                                        f,
                                        "projects",
                                        `gal-${proj.id}`,
                                        (url) =>
                                          updateDraft((p) => {
                                            const projects = [...p.projects]
                                            const currentGallery =
                                              proj.gallery || []
                                            projects[idx] = {
                                              ...proj,
                                              gallery: [
                                                ...currentGallery,
                                                {
                                                  id: `img-${Date.now()}`,
                                                  src: url,
                                                  title:
                                                    f?.name.replace(
                                                      /\.[^/.]+$/,
                                                      ""
                                                    ) || "Visuel",
                                                  category: proj.category,
                                                  caption:
                                                    "Visuel ajouté depuis l'Admin Studio.",
                                                },
                                              ],
                                            }
                                            return { ...p, projects }
                                          })
                                      )
                                    }}
                                  />
                                </label>
                              </div>
                            </div>

                            {proj.gallery && proj.gallery.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-1">
                                {proj.gallery.map((g, gIdx) => (
                                  <div
                                    key={g.id}
                                    className="relative group w-16 h-16 rounded-lg overflow-hidden border border-[#171717]/12"
                                  >
                                    <img
                                      src={g.src}
                                      alt={g.title}
                                      className="w-full h-full object-cover"
                                    />
                                    <button
                                      onClick={() =>
                                        updateDraft((p) => {
                                          const projects = [...p.projects]
                                          projects[idx] = {
                                            ...proj,
                                            gallery: (
                                              proj.gallery || []
                                            ).filter((_, i) => i !== gIdx),
                                          }
                                          return { ...p, projects }
                                        })
                                      }
                                      aria-label={`Supprimer ${g.title}`}
                                      className="absolute inset-0 bg-[#171717]/75 text-[#FFFFFF] opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                                    >
                                      <Trash2 className="w-3.5 h-3.5 text-[#FA8F83]" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}

                        <button
                          onClick={() =>
                            updateDraft((p) => {
                              const nextIndex = String(
                                p.projects.length + 1
                              ).padStart(2, "0")
                              const newProject: PortfolioProject = {
                                id: `projet-${Date.now()}`,
                                index: nextIndex,
                                title: "Nouveau Projet",
                                subtitle: "Sous-titre du projet",
                                year: "2026",
                                role: "UX/UI & Design",
                                category: "Design Digital",
                                tags: ["UX/UI", "Figma"],
                                shortDescription:
                                  "Description courte et percutante de la réalisation.",
                                coverImage: null,
                                coverAlt: "Visuel du nouveau projet",
                                layout: "offset",
                                isPlaceholder: false,
                                gallery: [],
                              }
                              return {
                                ...p,
                                projects: [...p.projects, newProject],
                              }
                            })
                          }
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-dashed border-[#171717]/25 text-xs font-semibold hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Ajouter un projet
                        </button>
                      </div>
                    )}

                    {/* ─── TAB 5: EXPERIENCES ─── */}
                    {activeTab === "experiences" && (
                      <div className="space-y-5">
                        {draft.experiences.map((exp, idx) => (
                          <div
                            key={exp.id}
                            className="p-6 rounded-2xl border border-[#171717]/12 space-y-4"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-[#FA8F83]">
                                {exp.period} ·{" "}
                                {exp.type === "formation"
                                  ? "Formation"
                                  : "Expérience"}
                              </span>
                              {draft.experiences.length > 1 && (
                                <button
                                  onClick={() =>
                                    updateDraft((p) => ({
                                      ...p,
                                      experiences: p.experiences.filter(
                                        (_, i) => i !== idx
                                      ),
                                    }))
                                  }
                                  className="inline-flex items-center gap-1 text-xs text-[#171717]/50 hover:text-[#FA8F83]"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  Supprimer
                                </button>
                              )}
                            </div>

                            <div className="grid sm:grid-cols-3 gap-4">
                              <div>
                                <FieldLabel>Période</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={exp.period}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const experiences = [...p.experiences]
                                      experiences[idx] = {
                                        ...exp,
                                        period: e.target.value,
                                      }
                                      return { ...p, experiences }
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel>Type</FieldLabel>
                                <select
                                  className={INPUT_CLASS}
                                  value={exp.type}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const experiences = [...p.experiences]
                                      experiences[idx] = {
                                        ...exp,
                                        type: e.target
                                          .value as ExperienceItem["type"],
                                      }
                                      return { ...p, experiences }
                                    })
                                  }
                                >
                                  <option value="formation">Formation</option>
                                  <option value="experience">Expérience</option>
                                </select>
                              </div>
                              <div>
                                <FieldLabel>Lieu</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={exp.location}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const experiences = [...p.experiences]
                                      experiences[idx] = {
                                        ...exp,
                                        location: e.target.value,
                                      }
                                      return { ...p, experiences }
                                    })
                                  }
                                />
                              </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel>Intitulé</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={exp.title}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const experiences = [...p.experiences]
                                      experiences[idx] = {
                                        ...exp,
                                        title: e.target.value,
                                      }
                                      return { ...p, experiences }
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <FieldLabel>Organisation / École</FieldLabel>
                                <input
                                  className={INPUT_CLASS}
                                  value={exp.organization}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const experiences = [...p.experiences]
                                      experiences[idx] = {
                                        ...exp,
                                        organization: e.target.value,
                                      }
                                      return { ...p, experiences }
                                    })
                                  }
                                />
                              </div>
                            </div>

                            <div>
                              <FieldLabel>Résumé</FieldLabel>
                              <textarea
                                className={TEXTAREA_CLASS}
                                value={exp.summary}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const experiences = [...p.experiences]
                                    experiences[idx] = {
                                      ...exp,
                                      summary: e.target.value,
                                    }
                                    return { ...p, experiences }
                                  })
                                }
                              />
                            </div>

                            <div>
                              <FieldLabel>
                                Mots-clés (séparés par des virgules)
                              </FieldLabel>
                              <input
                                className={INPUT_CLASS}
                                value={exp.tags.join(", ")}
                                onChange={(e) =>
                                  updateDraft((p) => {
                                    const experiences = [...p.experiences]
                                    experiences[idx] = {
                                      ...exp,
                                      tags: e.target.value
                                        .split(",")
                                        .map((t) => t.trim())
                                        .filter(Boolean),
                                    }
                                    return { ...p, experiences }
                                  })
                                }
                              />
                            </div>
                          </div>
                        ))}

                        <button
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              experiences: [
                                {
                                  id: `exp-${Date.now()}`,
                                  period: "2026",
                                  type: "experience",
                                  title: "Nouvelle expérience",
                                  organization: "Entreprise / Institution",
                                  location: "Dakar, Sénégal",
                                  summary:
                                    "Description courte de la mission et des résultats.",
                                  tags: ["UX/UI", "Digital"],
                                },
                                ...p.experiences,
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-dashed border-[#171717]/25 text-xs font-semibold hover:border-[#FA8F83] hover:text-[#FA8F83] transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Ajouter une étape
                        </button>
                      </div>
                    )}

                    {/* ─── TAB 6: CONTACT ─── */}
                    {activeTab === "contact" && (
                      <div className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel>Email</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.contact.email}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  contact: {
                                    ...p.contact,
                                    email: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Téléphone (affichage)</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.contact.phoneDisplay}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  contact: {
                                    ...p.contact,
                                    phoneDisplay: e.target.value,
                                    phoneHref: `tel:${e.target.value.replace(/\s+/g, "")}`,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Lien WhatsApp</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.contact.whatsappHref}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  contact: {
                                    ...p.contact,
                                    whatsappHref: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Localisation</FieldLabel>
                            <input
                              className={INPUT_CLASS}
                              value={draft.contact.location}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  contact: {
                                    ...p.contact,
                                    location: e.target.value,
                                  },
                                }))
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <FieldLabel>Phrase d&apos;invitation</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={draft.contact.subtext}
                            onChange={(e) =>
                              updateDraft((p) => ({
                                ...p,
                                contact: {
                                  ...p.contact,
                                  subtext: e.target.value,
                                },
                              }))
                            }
                          />
                        </div>

                        {/* Social links manager */}
                        <div className="p-6 rounded-2xl border border-[#171717]/12 space-y-4">
                          <div className="flex items-center justify-between">
                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FA8F83]">
                              Réseaux sociaux (LinkedIn, GitHub, Behance...)
                            </p>
                            <button
                              onClick={() =>
                                updateDraft((p) => ({
                                  ...p,
                                  contact: {
                                    ...p.contact,
                                    socials: [
                                      ...p.contact.socials,
                                      {
                                        label: "LinkedIn",
                                        href: "https://linkedin.com/in/",
                                        handle: "Awa Ndiaye",
                                      },
                                    ],
                                  },
                                }))
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#171717] text-[#FFFFFF] text-[11px] font-medium hover:bg-[#FA8F83] hover:text-[#171717] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Ajouter un réseau
                            </button>
                          </div>

                          <div className="space-y-3">
                            {draft.contact.socials.map((soc, idx) => (
                              <div
                                key={idx}
                                className="grid sm:grid-cols-12 gap-3 items-center"
                              >
                                <input
                                  className={`${INPUT_CLASS} sm:col-span-3`}
                                  placeholder="Nom (ex. LinkedIn)"
                                  value={soc.label}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const socials = [...p.contact.socials]
                                      socials[idx] = {
                                        ...soc,
                                        label: e.target.value,
                                      }
                                      return {
                                        ...p,
                                        contact: { ...p.contact, socials },
                                      }
                                    })
                                  }
                                />
                                <input
                                  className={`${INPUT_CLASS} sm:col-span-8`}
                                  placeholder="https://..."
                                  value={soc.href}
                                  onChange={(e) =>
                                    updateDraft((p) => {
                                      const socials = [...p.contact.socials]
                                      socials[idx] = {
                                        ...soc,
                                        href: e.target.value,
                                      }
                                      return {
                                        ...p,
                                        contact: { ...p.contact, socials },
                                      }
                                    })
                                  }
                                />
                                <button
                                  onClick={() =>
                                    updateDraft((p) => ({
                                      ...p,
                                      contact: {
                                        ...p.contact,
                                        socials: p.contact.socials.filter(
                                          (_, i) => i !== idx
                                        ),
                                      },
                                    }))
                                  }
                                  aria-label={`Supprimer ${soc.label}`}
                                  className="sm:col-span-1 flex justify-center p-2.5 rounded-xl border border-[#171717]/15 text-[#171717]/50 hover:border-[#FA8F83] hover:text-[#FA8F83]"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
