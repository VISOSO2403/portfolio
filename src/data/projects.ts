import type { Locale } from "../i18n/ui";

/**
 * Project data for the Projects section.
 *
 * Intentional exception to the "data inline in components" pattern: the
 * dataset is localized, typed and shared by several components, so it lives
 * in its own module.
 */

export type Localized<T = string> = Record<Locale, T>;

export type ProjectCategory = "featured" | "learning";

export interface ProjectMedia {
  /** Path under /public, e.g. "/projects/fleet-monitoring/web.webp". */
  image?: string;
  /** Intrinsic image size, required alongside `image` to avoid CLS. */
  width?: number;
  height?: number;
  /** Muted looping clip (mp4/webm), autoplays only in view and without reduced motion. */
  video?: string;
  /** Poster frame for `video`. */
  poster?: string;
  alt: Localized;
}

export interface ProjectLinks {
  repo?: string;
  live?: string;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  title: Localized;
  summary: Localized;
  role: Localized;
  stack: string[];
  highlights: Localized<string[]>;
  status: Localized;
  /** Short honest note, e.g. that the product was rebranded under NDA. */
  note?: Localized;
  links?: ProjectLinks;
  media: ProjectMedia;
}

export const projects: Project[] = [
  {
    id: "fleet-monitoring-web",
    category: "featured",
    title: {
      es: "App de monitoreo de flotas — Web",
      en: "Fleet monitoring app — Web",
    },
    summary: {
      es: "Dashboard de operaciones para el rastreo y monitoreo de flotas en tiempo real, enfocado en la seguridad logística.",
      en: "Operations dashboard for real-time fleet tracking and monitoring, focused on logistics security.",
    },
    role: {
      es: "Full-stack developer",
      en: "Full-stack developer",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PHP", "REST API", "MySQL"],
    highlights: {
      es: [
        "Frontend en Next.js y la API REST v1 en PHP que lo alimenta.",
        "Vistas de monitoreo en tiempo real para el equipo de operaciones.",
      ],
      en: [
        "Next.js frontend and the PHP REST API v1 behind it.",
        "Real-time monitoring views for the operations team.",
      ],
    },
    status: { es: "Producción", en: "Production" },
    note: { es: "Rebrandeado por NDA", en: "Rebranded under NDA" },
    media: {
      image: "/projects/fleet-monitoring/web.webp",
      width: 1600,
      height: 1000,
      video: "/projects/fleet-monitoring/web.mp4",
      poster: "/projects/fleet-monitoring/web-poster.webp",
      alt: {
        es: "Vista del dashboard web de monitoreo de flotas",
        en: "Fleet monitoring web dashboard view",
      },
    },
  },
  {
    id: "fleet-monitoring-mobile",
    category: "featured",
    title: {
      es: "App de monitoreo de flotas — Móvil",
      en: "Fleet monitoring app — Mobile",
    },
    summary: {
      es: "App de campo para el monitoreo de flotas en tiempo real, usada por el personal en operación.",
      en: "Field app for real-time fleet monitoring, used by staff on the ground.",
    },
    role: {
      es: "Mobile developer",
      en: "Mobile developer",
    },
    stack: ["React Native", "Expo", "TypeScript", "PHP REST API"],
    highlights: {
      es: [
        "App multiplataforma con React Native y Expo.",
        "Comparte la API REST con la versión web.",
      ],
      en: [
        "Cross-platform app built with React Native and Expo.",
        "Shares the REST API with the web version.",
      ],
    },
    status: { es: "Producción", en: "Production" },
    note: { es: "Rebrandeado por NDA", en: "Rebranded under NDA" },
    media: {
      // Planned assets: /projects/fleet-monitoring/mobile.webp (+ optional mobile.mp4 / mobile-poster.webp)
      alt: {
        es: "Pantallas de la app móvil de monitoreo de flotas",
        en: "Fleet monitoring mobile app screens",
      },
    },
  },
  {
    id: "access-control",
    category: "featured",
    title: {
      es: "App de control de accesos y visitas",
      en: "Access & visitor control app",
    },
    summary: {
      es: "Para una empresa importante del sector logístico, operadora global de terminales portuarias y multimodales. Digitaliza la gestión de accesos y visitas en sus instalaciones: el personal de seguridad valida visitantes y personal escaneando credenciales QR con la cámara del dispositivo, ve quién está en sitio y consulta las visitas recientes (fecha, anfitrión, empresa y número de personas).",
      en: "For a major company in the logistics sector, a global operator of port and multimodal terminals. It digitalizes access and visit management at its facilities: security staff validate visitors and personnel by scanning QR credentials with the device camera, see who is currently on site, and review recent visits (date, host, company and number of people).",
    },
    role: {
      es: "Frontend / mobile developer",
      en: "Frontend / mobile developer",
    },
    stack: ["Ionic React", "React 19", "Capacitor", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
    highlights: {
      es: [
        "Escaneo de credenciales QR con la cámara del dispositivo vía Capacitor.",
        "App híbrida (iOS, Android y web) desde una sola base de código en React.",
        "Refactor de hooks sobredimensionados en hooks enfocados para facilitar el mantenimiento.",
      ],
      en: [
        "QR credential scanning with the device camera via Capacitor.",
        "Hybrid app (iOS, Android and web) from a single React codebase.",
        "Refactored oversized hooks into focused ones for maintainability.",
      ],
    },
    status: { es: "Producción", en: "Production" },
    note: { es: "Rebrandeado por NDA", en: "Rebranded under NDA" },
    media: {
      // Planned assets: /projects/access-control/app.webp (rebranded, no real names)
      alt: {
        es: "Pantallas de la app de control de accesos y visitas",
        en: "Access and visitor control app screens",
      },
    },
  },

  // TODO(content): replace with real course project
  {
    id: "learning-placeholder-1",
    category: "learning",
    title: { es: "Proyecto de curso 1", en: "Course project 1" },
    summary: {
      es: "Descripción pendiente.",
      en: "Description pending.",
    },
    role: { es: "Proyecto personal", en: "Personal project" },
    stack: ["TBD"],
    highlights: { es: [], en: [] },
    status: { es: "Práctica", en: "Practice" },
    media: { alt: { es: "Imagen pendiente", en: "Image pending" } },
  },
  // TODO(content): replace with real course project
  {
    id: "learning-placeholder-2",
    category: "learning",
    title: { es: "Proyecto de curso 2", en: "Course project 2" },
    summary: {
      es: "Descripción pendiente.",
      en: "Description pending.",
    },
    role: { es: "Proyecto personal", en: "Personal project" },
    stack: ["TBD"],
    highlights: { es: [], en: [] },
    status: { es: "Práctica", en: "Practice" },
    media: { alt: { es: "Imagen pendiente", en: "Image pending" } },
  },
  // TODO(content): replace with real course project
  {
    id: "learning-placeholder-3",
    category: "learning",
    title: { es: "Proyecto de curso 3", en: "Course project 3" },
    summary: {
      es: "Descripción pendiente.",
      en: "Description pending.",
    },
    role: { es: "Proyecto personal", en: "Personal project" },
    stack: ["TBD"],
    highlights: { es: [], en: [] },
    status: { es: "Práctica", en: "Practice" },
    media: { alt: { es: "Imagen pendiente", en: "Image pending" } },
  },
];

export const featuredProjects = projects.filter((p) => p.category === "featured");
export const learningProjects = projects.filter((p) => p.category === "learning");
