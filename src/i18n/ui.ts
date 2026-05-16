export const languages = {
  es: "Español",
  en: "English",
} as const;

export const defaultLang = "es" as const;
export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const ui = {
  es: {
    "nav.projects": "Proyectos",
    "nav.workflow": "AI Workflow",
    "nav.contact": "Contacto",

    "hero.headline": "El dev moderno dirige a la IA.",
    "hero.sub": "No la sigue.",
    "hero.body":
      "Conceptos antes que código. Patrones antes que frameworks. Aprendizaje real, no atajos. Eso construye software que dura.",
    "hero.cta.primary": "Leé el manifiesto",
    "hero.cta.secondary": "Contactame",

    "projects.title": "Proyectos",
    "projects.subtitle":
      "Producción real, cursos curados y trabajo bajo NDA. Stack actual, decisiones explicadas.",

    "workflow.title": "AI Workflow",
    "workflow.subtitle":
      "Cómo dirijo a la IA con criterio arquitectónico. Plan, arquitectura, dirección y validación.",

    "contact.title": "Contacto",
    "contact.cv.label": "Descargar CV (ES)",

    "footer.tagline": "Frontend dev mobile-first que dirige a la IA.",
  },
  en: {
    "nav.projects": "Projects",
    "nav.workflow": "AI Workflow",
    "nav.contact": "Contact",

    "hero.headline": "The modern dev leads the AI.",
    "hero.sub": "Doesn't follow it.",
    "hero.body":
      "Concepts before code. Patterns before frameworks. Real learning, no shortcuts. That's what builds software that lasts.",
    "hero.cta.primary": "Read the manifesto",
    "hero.cta.secondary": "Get in touch",

    "projects.title": "Projects",
    "projects.subtitle":
      "Real production work, curated coursework, and NDA pieces. Current stack, decisions explained.",

    "workflow.title": "AI Workflow",
    "workflow.subtitle":
      "How I lead AI with architectural judgment. Plan, architect, direct, validate.",

    "contact.title": "Contact",
    "contact.cv.label": "Download CV (Spanish)",

    "footer.tagline": "Mobile-first frontend dev who leads the AI.",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
