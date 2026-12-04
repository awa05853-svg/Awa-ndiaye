// ============================================================================
// DONNÉES DU PORTFOLIO — FICHIER CENTRALISÉ & FACILEMENT MODIFIABLE
// Remplacez simplement vos textes, liens, photos ou ajoutez vos projets ici.
// Aucune donnée fictive : seuls vos éléments réels et emplacements modifiables.
// ============================================================================

import profilePhoto from "../assets/profile.jpeg"
import hackeusePhoto from "../assets/hackeuse-de-la-semaine.jpeg"
import cvPdf from "../assets/CV_Awa_Ndiaye.pdf"

// Visuels réels — Projet Jëfandikoo
import jefandikooBrandSheet from "../assets/jefandikoo/brandguidelines-sheet.jpg"
import jefandikooBrandPdf from "../assets/jefandikoo/brandguidelines-sheet.pdf"
import jefandikooMoodboard from "../assets/jefandikoo/moodboard.jpg"
import jefandikooLogoWhite from "../assets/jefandikoo/logo-white.png"
import jefandikooLogoGreen from "../assets/jefandikoo/logo-green.png"
import jefandikooLogoYellow from "../assets/jefandikoo/logo-yellow.png"
import jefandikooBadge from "../assets/jefandikoo/badge.png"
import jefandikooCasquette from "../assets/jefandikoo/casquette.png"
import jefandikooTasse from "../assets/jefandikoo/tasse.png"
import jefandikooBrouette from "../assets/jefandikoo/brouette.jpg"

// Visuels réels — Projet Jangum Jigeen
import jangumAffiche from "../assets/jangum-jigeen/affiche-mockup.jpg"
import jangumFlyer from "../assets/jangum-jigeen/flyer-mockup.png"
import jangumFacture from "../assets/jangum-jigeen/facture-mockup.jpg"

export interface ProjectGalleryItem {
  id: string
  src: string
  title: string
  category: string
  caption: string
  surface?: "light" | "dark"
}

export interface ProjectStep {
  num: string
  title: string
  summary: string
}

export interface PortfolioProject {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  role: string
  category: string
  tags: string[]
  shortDescription: string
  coverImage: string | null
  coverAlt: string
  layout: "wide" | "tall" | "offset"
  isPlaceholder?: boolean
  documentPdf?: {
    label: string
    href: string
    downloadName: string
  }
  highlights?: string[]
  steps?: ProjectStep[]
  gallery?: ProjectGalleryItem[]
}

export interface SkillGroup {
  index: string
  title: string
  headline: string
  summary: string
  items: string[]
  motif: "grid" | "layers" | "orbit" | "nodes"
}

export interface ExperienceItem {
  id: string
  period: string
  type: "formation" | "experience"
  title: string
  organization: string
  location: string
  summary: string
  tags: string[]
}

// ----------------------------------------------------------------------------
// 1. IDENTITÉ & HERO (Modifiez ici votre nom, titre, accroche et photo)
// ----------------------------------------------------------------------------
export const PROFILE = {
  firstName: "Awa",
  lastName: "Ndiaye",
  monogram: "AWA",
  role: "Assistante Digitale · UX/UI Designer",
  location: "Dakar, Sénégal",
  timezone: "Africa/Dakar",
  availability: "Disponible pour opportunités & projets",
  heroHeadline: {
    line1: "Façonner des",
    accentWord: "expériences",
    line2: "digitales mémorables.",
  },
  heroTagline:
    "Allier sensibilité éditoriale, recherche utilisateur et rigueur digitale pour donner vie à des projets utiles et singuliers.",
  portrait: {
    src: profilePhoto,
    alt: "Portrait d'Awa Ndiaye, Assistante digitale et UX/UI Designer",
    caption: "Awa Ndiaye — Studio Portrait",
  },
  cv: {
    href: cvPdf,
    fileName: "CV_Awa_Ndiaye.pdf",
    label: "Consulter mon CV",
  },
  marqueeItems: [
    "UX/UI DESIGN",
    "IDENTITÉ VISUELLE",
    "DIRECTION DIGITALE",
    "GESTION DE PROJET",
    "RECHERCHE UTILISATEUR",
    "PROTOTYPAGE FIGMA",
  ],
}

// ----------------------------------------------------------------------------
// 2. À PROPOS (Textes courts, humains et percutants)
// ----------------------------------------------------------------------------
export const ABOUT = {
  index: "01",
  label: "À propos",
  manifestoLead: "Une approche",
  manifestoAccent: "humaine,",
  manifestoEnd: "précise et tournée vers l'usage.",
  paragraphs: [
    "Je suis Awa Ndiaye. Formée à la Sonatel Academy (Orange Digital Center) et diplômée en sociologie à l'UNCHK, je relie compréhension humaine et création digitale.",
    "Ma démarche : observer, structurer et concevoir des interfaces et identités visuelles claires, sensibles et réellement utiles.",
  ],
  pillars: [
    {
      num: "01",
      title: "UX / UI",
      caption: "Écoute, parcours et interfaces centrées utilisateur.",
    },
    {
      num: "02",
      title: "Design Digital",
      caption: "Identités visuelles, chartes et supports créatifs.",
    },
    {
      num: "03",
      title: "Gestion de Projet",
      caption: "Méthode, coordination et exécution soignée.",
    },
  ],
  distinction: {
    eyebrow: "Reconnaissance · Digital Nisa",
    title: "Hackeuse de la semaine",
    org: "Promotion 5 — Sonatel Academy · Orange Digital Center",
    quote:
      "« Reconnue pour sa simplicité, son authenticité et sa détermination à toujours aller de l'avant. Chaque effort est une étape vers la réussite. »",
    posterSrc: hackeusePhoto,
    posterAlt: "Affiche officielle Digital Nisa — Awa Ndiaye, Hackeuse de la semaine",
    values: ["Authenticité", "Curiosité", "Persévérance", "Rigueur", "Bienveillance"],
  },
}

// ----------------------------------------------------------------------------
// 3. COMPÉTENCES (Composition graphique interactive)
// ----------------------------------------------------------------------------
export const SKILLS: SkillGroup[] = [
  {
    index: "01",
    title: "UX / UI Design",
    headline: "Penser l'usage avant la forme.",
    summary:
      "Recherche terrain, structuration des parcours et prototypage d'interfaces fluides sur Figma.",
    items: [
      "Recherche utilisateur",
      "Personas & Empathy Map",
      "Architecture d'information",
      "User Flows & Wireframes",
      "Prototypage Figma",
    ],
    motif: "grid",
  },
  {
    index: "02",
    title: "Design Digital & Identité",
    headline: "Construire des systèmes visuels cohérents.",
    summary:
      "Conception de logos, brand guidelines, supports print & digitaux à forte personnalité.",
    items: [
      "Identité visuelle & Logos",
      "Charte graphique",
      "Affiches & Flyers",
      "Supports événementiels",
      "Direction de moodboards",
    ],
    motif: "layers",
  },
  {
    index: "03",
    title: "Gestion de Projet",
    headline: "Orchestrer les idées jusqu'au livrable.",
    summary:
      "Organisation agile, suivi des étapes clés et collaboration fluide avec les équipes.",
    items: [
      "Planification & suivi",
      "Organisation Trello & Notion",
      "Rédaction & synthèse",
      "Travail collaboratif",
      "Community Management",
    ],
    motif: "orbit",
  },
  {
    index: "04",
    title: "Écosystème & Outils",
    headline: "Maîtriser les outils contemporains.",
    summary:
      "Environnement créatif, bureautique avancée et outils no-code / IA créative.",
    items: [
      "Figma & Figma Make",
      "Canva",
      "WordPress",
      "Word · Excel · PowerPoint",
      "Vibe Coding (Antigravity, Lovable)",
    ],
    motif: "nodes",
  },
]

// ----------------------------------------------------------------------------
// 4. PROJETS (Galerie éditoriale + Modales détaillées + Emplacement libre)
// Pour ajouter un projet : dupliquez un bloc ou remplacez l'emplacement 04.
// ----------------------------------------------------------------------------
export const PROJECTS: PortfolioProject[] = [
  {
    id: "jangum-jigeen",
    index: "01",
    title: "Jangum Jigeen",
    subtitle: "Éduquer · Inspirer · Instruire · Réussir",
    year: "2026",
    role: "Identité Visuelle & Communication",
    category: "Branding & Print",
    tags: ["Identité Visuelle", "Affiches", "Flyer A4", "Facture"],
    shortDescription:
      "Supports de communication visuelle et papeterie dédiés à l'éducation et l'autonomisation des femmes.",
    coverImage: jangumAffiche,
    coverAlt: "Affiche officielle du projet Jangum Jigeen",
    layout: "wide",
    highlights: [
      "Conception de l'affiche officielle grand format et du dépliant institutionnel.",
      "Création du flyer promotionnel A4 valorisant les quatre piliers du programme.",
      "Modélisation de la facture administrative officielle fidèle à l'identité visuelle.",
    ],
    gallery: [
      {
        id: "jj-affiche",
        src: jangumAffiche,
        title: "Affiche Officielle & Dépliant",
        category: "Print & Campagne",
        caption: "Support principal valorisant la mission éducative du programme.",
      },
      {
        id: "jj-flyer",
        src: jangumFlyer,
        title: "Flyer Promotionnel A4",
        category: "Communication",
        caption: "Mise en valeur des quatre piliers : Éduquer, Inspirer, Instruire, Réussir.",
      },
      {
        id: "jj-facture",
        src: jangumFacture,
        title: "Facture & Papeterie Officielle",
        category: "Administratif",
        caption: "Modèle de document structuré fidèle à l'identité visuelle.",
      },
    ],
  },
  {
    id: "jefandikoo",
    index: "02",
    title: "Jëfandikoo",
    subtitle: "Produire · Transformer · Valoriser",
    year: "2026",
    role: "Branding, Packaging & UX Mobile",
    category: "AgriTech & Identité",
    tags: ["Brand Guidelines", "Packaging", "UX Mobile", "Logos", "Goodies"],
    shortDescription:
      "Identité globale, packagings locaux et concept mobile accompagnant producteurs et femmes transformatrices.",
    coverImage: jefandikooBrandSheet,
    coverAlt: "Planche Brandguideline Sheet complète Jëfandikoo",
    layout: "tall",
    documentPdf: {
      label: "Télécharger la Charte (PDF)",
      href: jefandikooBrandPdf,
      downloadName: "Brandguideline_Sheet_Jefandikoo.pdf",
    },
    highlights: [
      "Brandguideline Sheet complète incluant typographies, logo en 3 variantes et interface mobile.",
      "Déclinaisons packaging alimentaire 500g (farine d'arachide, niébé, arachide).",
      "Écosystème terrain : badges d'équipe, textiles, casquettes, mugs et équipements.",
    ],
    gallery: [
      {
        id: "jf-sheet",
        src: jefandikooBrandSheet,
        title: "Brandguideline Sheet Officielle",
        category: "Charte complète",
        caption: "Vue globale de l'identité, des packagings, du mobile et des textiles.",
      },
      {
        id: "jf-moodboard",
        src: jefandikooMoodboard,
        title: "Moodboard & Univers Applicatif",
        category: "Direction Artistique",
        caption: "Modules Conservation, Transformation et Ventes ancrés dans le terroir.",
      },
      {
        id: "jf-logo-white",
        src: jefandikooLogoWhite,
        title: "Logo — Version Claire",
        category: "Logotype",
        caption: "Déclinaison principale pour supports éditoriaux et interfaces.",
        surface: "light",
      },
      {
        id: "jf-logo-green",
        src: jefandikooLogoGreen,
        title: "Logo — Version Nature",
        category: "Logotype",
        caption: "Déclinaison identitaire pour packagings et signalétique.",
        surface: "dark",
      },
      {
        id: "jf-logo-yellow",
        src: jefandikooLogoYellow,
        title: "Logo — Version Énergie",
        category: "Logotype",
        caption: "Déclinaison dynamique pour les campagnes promotionnelles.",
        surface: "light",
      },
      {
        id: "jf-badge",
        src: jefandikooBadge,
        title: "Badge Équipe Terrain",
        category: "Goodies",
        caption: "Identification des membres en ateliers de transformation.",
      },
      {
        id: "jf-casquette",
        src: jefandikooCasquette,
        title: "Casquette Ambassadeur",
        category: "Goodies",
        caption: "Textile de terrain aux couleurs de la marque.",
      },
      {
        id: "jf-tasse",
        src: jefandikooTasse,
        title: "Mug Personnalisé",
        category: "Goodies",
        caption: "Objet de marque pour partenaires et bureaux.",
      },
      {
        id: "jf-brouette",
        src: jefandikooBrouette,
        title: "Équipement Agricole",
        category: "Terrain",
        caption: "Habillage visuel appliqué aux outils de récolte.",
      },
    ],
  },
  {
    id: "joj-dakar-2026",
    index: "03",
    title: "JOJ Dakar 2026",
    subtitle: "UX Research & Parcours Événementiel",
    year: "2026",
    role: "UX Research & Wireframing",
    category: "Étude de Cas UX",
    tags: ["UX Research", "Personas", "User Flows", "Wireframes", "Figma"],
    shortDescription:
      "Exploration de l'expérience visiteur mobile pour les premiers Jeux Olympiques de la Jeunesse en Afrique.",
    coverImage: null, // Utilise la composition graphique éditoriale dédiée
    coverAlt: "Étude de cas UX JOJ Dakar 2026",
    layout: "offset",
    highlights: [
      "Analyse des publics clés : jeunes athlètes, spectateurs locaux, visiteurs internationaux et bénévoles.",
      "Cartographie complète des parcours billetterie, orientation et planning des épreuves.",
      "Conception de wireframes mobiles inclusifs et adaptés aux contraintes de connectivité.",
    ],
    steps: [
      {
        num: "01",
        title: "Contexte & Publics Cibles",
        summary:
          "Étude de l'écosystème Dakar 2026 et identification des attentes des athlètes, spectateurs et bénévoles.",
      },
      {
        num: "02",
        title: "Personas & Empathy Map",
        summary:
          "Modélisation des profils types, de leurs objectifs (billetterie, transport) et de leurs freins terrain.",
      },
      {
        num: "03",
        title: "User Journeys & Workflows",
        summary:
          "Architecture de flux clairs pour simplifier l'accès aux horaires, sites olympiques et informations utiles.",
      },
      {
        num: "04",
        title: "Wireframes & Prototypes Figma",
        summary:
          "Maquettes low-fidelity et prototypes interactifs orientés accessibilité mobile.",
      },
    ],
  },
  {
    id: "emplacement-libre",
    index: "04",
    title: "Votre Prochain Projet",
    subtitle: "Emplacement modifiable · [À COMPLÉTER]",
    year: "2026+",
    role: "Nouvelle réalisation",
    category: "Emplacement Libre",
    tags: ["Modifiable dans src/data/portfolio.ts"],
    shortDescription:
      "Espace réservé pour votre prochaine étude de cas, maquette UX/UI ou direction visuelle. Aucun contenu fictif.",
    coverImage: null,
    coverAlt: "Emplacement réservé pour un futur projet",
    layout: "offset",
    isPlaceholder: true,
  },
]

// ----------------------------------------------------------------------------
// 5. EXPÉRIENCE & FORMATION (Parcours authentique)
// ----------------------------------------------------------------------------
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sonatel-academy",
    period: "2026",
    type: "formation",
    title: "Assistante Digitale & UX/UI Designer",
    organization: "Orange Digital Center · Sonatel Academy",
    location: "Dakar, Sénégal",
    summary:
      "Spécialisation intensive en conception UX/UI, création graphique, gestion de projet digital et prototypage moderne.",
    tags: ["UX/UI Design", "Figma", "Vibe Coding", "WordPress", "Gestion de projet"],
  },
  {
    id: "terrain-pro",
    period: "2021 — 2025",
    type: "experience",
    title: "Expériences Professionnelles de Terrain",
    organization: "SENICO (2025) · Tilis Group (2024) · MTBL Group (2021)",
    location: "Sénégal",
    summary:
      "Exécution opérationnelle exigeante, organisation des flux, relation client et coordination d'équipe au quotidien.",
    tags: ["Rigueur opérationnelle", "Relationnel", "Gestion des flux", "Esprit d'équipe"],
  },
  {
    id: "unchk",
    period: "2023",
    type: "formation",
    title: "Licence en Sociologie",
    organization: "Université Numérique Cheikh Hamidou Kane (UNCHK)",
    location: "Sénégal",
    summary:
      "Méthodologie d'enquête, observation fine des comportements humains et synthèse analytique appliquées à la recherche UX.",
    tags: ["Analyse sociale", "Enquête terrain", "Compréhension utilisateur", "Synthèse"],
  },
  {
    id: "certifications",
    period: "Certifications",
    type: "formation",
    title: "Formations Complémentaires & Bureautique",
    organization: "CRE Saint-Louis · 3FPT Podor · Lycée de Guéoul",
    location: "Sénégal",
    summary:
      "Attestation Word, Excel & PowerPoint (CRE), modélisme & coupe (3FPT), dactylographie rapide et Baccalauréat L2.",
    tags: ["Suite Office", "Dactylographie", "Modélisme", "Bac L2"],
  },
]

// ----------------------------------------------------------------------------
// 6. CONTACT & RÉSEAUX (Modifiez vos liens sociaux ou coordonnées ici)
// ----------------------------------------------------------------------------
export const CONTACT = {
  eyebrow: "Contact",
  headlineTop: "Créons quelque chose",
  headlineAccent: "de singulier.",
  subtext:
    "Recruteur, entreprise ou porteur de projet ? Écrivez-moi pour imaginer ensemble votre prochaine expérience digitale.",
  email: "awa05853@gmail.com",
  phoneDisplay: "+221 77 171 15 74",
  phoneHref: "tel:+221771711574",
  whatsappHref: "https://wa.me/221771711574",
  location: "Dakar, Sénégal",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/awa05853-svg",
      handle: "@awa05853-svg",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/221771711574",
      handle: "+221 77 171 15 74",
    },
    // Ajoutez votre lien LinkedIn ici dès qu'il est prêt :
    // { label: "LinkedIn", href: "https://linkedin.com/in/votre-profil", handle: "Awa Ndiaye" },
  ],
  copyright: "© 2026 Awa Ndiaye — Tous droits réservés.",
}

export type ProfileData = typeof PROFILE
export type AboutData = typeof ABOUT
export type ContactData = typeof CONTACT

export interface PortfolioData {
  profile: ProfileData
  about: AboutData
  skills: SkillGroup[]
  projects: PortfolioProject[]
  experiences: ExperienceItem[]
  contact: ContactData
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: PROFILE,
  about: ABOUT,
  skills: SKILLS,
  projects: PROJECTS,
  experiences: EXPERIENCES,
  contact: CONTACT,
}
