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
    "hero.cta.primary": "Lee el manifiesto",
    "hero.cta.secondary": "Contáctame",

    "projects.title": "Proyectos",
    "projects.subtitle":
      "Producción real, cursos curados y trabajo bajo NDA. Stack actual, decisiones explicadas.",
    "projects.featured": "Destacados",
    "projects.learning.title": "Aprendizaje y práctica",
    "projects.learning.subtitle": "Proyectos de cursos y ejercicios para afianzar fundamentos.",
    "projects.role": "Rol",
    "projects.stack": "Stack",
    "projects.highlights": "Puntos clave",
    "projects.media.pending": "media en camino",
    "projects.link.repo": "Código",
    "projects.link.live": "Ver en vivo",
    "projects.link.caseStudy": "Ver caso",

    "caseStudy.back": "Volver a proyectos",
    "caseStudy.label": "Caso de estudio",
    "caseStudy.gallery": "Galería",
    "caseStudy.decisions": "Decisiones técnicas",
    "caseStudy.workflow": "Cómo se construyó",
    "caseStudy.workflow.link": "Ver el flujo de trabajo",
    "caseStudy.lightbox.label": "Visor de imágenes",
    "caseStudy.lightbox.open": "Ampliar imagen",
    "caseStudy.lightbox.close": "Cerrar visor",
    "caseStudy.lightbox.prev": "Imagen anterior",
    "caseStudy.lightbox.next": "Imagen siguiente",

    "workflow.title": "AI Workflow",
    "workflow.subtitle":
      "Cómo dirijo a la IA con criterio arquitectónico: yo tomo las decisiones, la IA ejecuta bajo dirección y todo se verifica.",
    "workflow.odd":
      "Organic Driven Development (ODD): un documento vivo por ticket en lugar de una cadena de fases.",
    "workflow.pipeline": "Etapas del flujo de trabajo",
    "workflow.artifact": "artefacto",
    "workflow.principles.title": "Principios",
    "workflow.toolbox.title": "Herramientas",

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
    "projects.featured": "Featured",
    "projects.learning.title": "Learning & Practice",
    "projects.learning.subtitle": "Course projects and exercises to sharpen the fundamentals.",
    "projects.role": "Role",
    "projects.stack": "Stack",
    "projects.highlights": "Highlights",
    "projects.media.pending": "media coming soon",
    "projects.link.repo": "Code",
    "projects.link.live": "Live",
    "projects.link.caseStudy": "View case study",

    "caseStudy.back": "Back to projects",
    "caseStudy.label": "Case study",
    "caseStudy.gallery": "Gallery",
    "caseStudy.decisions": "Technical decisions",
    "caseStudy.workflow": "How it was built",
    "caseStudy.workflow.link": "See the workflow",
    "caseStudy.lightbox.label": "Image viewer",
    "caseStudy.lightbox.open": "Enlarge image",
    "caseStudy.lightbox.close": "Close viewer",
    "caseStudy.lightbox.prev": "Previous image",
    "caseStudy.lightbox.next": "Next image",

    "workflow.title": "AI Workflow",
    "workflow.subtitle":
      "How I lead AI with architectural judgment: I own the decisions, the AI executes under direction, and everything gets verified.",
    "workflow.odd":
      "Organic Driven Development (ODD): one living document per ticket instead of a chain of phases.",
    "workflow.pipeline": "Workflow stages",
    "workflow.artifact": "artifact",
    "workflow.principles.title": "Principles",
    "workflow.toolbox.title": "Toolbox",

    "contact.title": "Contact",
    "contact.cv.label": "Download CV (Spanish)",

    "footer.tagline": "Mobile-first frontend dev who leads the AI.",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
