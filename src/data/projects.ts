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

export interface GalleryImage {
  /** Path under /public. */
  src: string;
  /** Intrinsic size, required to avoid CLS. */
  width: number;
  height: number;
  alt: Localized;
}

/**
 * Optional case-study page for a project. Adding this field is all it takes
 * to generate `/es/proyectos/<slug.es>/` and `/en/projects/<slug.en>/`.
 */
export interface CaseStudy {
  slug: Localized;
  intro: Localized;
  decisions: Localized<string[]>;
  /** Project-specific note on how the ODD workflow was applied. */
  workflowNote?: Localized;
  gallery: GalleryImage[];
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
  caseStudy?: CaseStudy;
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
      es: "Para una empresa mexicana de seguridad y logística con 20 años en el mercado. No fue una app desde cero: es la modernización de su plataforma de rastreo satelital y monitoreo de flotas, que llevaba más de 20 años sin una actualización integral. Hoy es un dashboard de operaciones en tiempo real para el equipo de monitoreo.",
      en: "For a Mexican security and logistics company with 20 years in the market. It was not built from scratch: it is the modernization of their satellite tracking and fleet monitoring platform, which had gone more than 20 years without a full overhaul. Today it is a real-time operations dashboard for the monitoring team.",
    },
    role: {
      es: "Full-stack developer",
      en: "Full-stack developer",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PHP", "REST API", "MySQL"],
    highlights: {
      es: [
        "Modernización de un sistema legado de más de 20 años sin detener la operación.",
        "Frontend en Next.js y la API REST v1 en PHP que lo alimenta.",
        "Vistas de monitoreo en tiempo real para el equipo de operaciones.",
      ],
      en: [
        "Modernized a legacy system over 20 years old without stopping operations.",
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
    caseStudy: {
      slug: { es: "monitoreo-flotas-web", en: "fleet-monitoring-web" },
      intro: {
        es: "La plataforma de rastreo de una empresa mexicana de seguridad y logística llevaba más de 20 años sin una actualización integral. La reconstruimos como una plataforma web para que el equipo de operaciones vea su flota en tiempo real, reconstruya recorridos, atienda alertas y genere reportes. Trabajé el frontend en Next.js y la API REST en PHP que lo alimenta.",
        en: "The tracking platform of a Mexican security and logistics company had gone more than 20 years without a full overhaul. We rebuilt it as a web platform for the operations team to see its fleet in real time, replay trips, handle alerts and generate reports. I built the Next.js frontend and the PHP REST API behind it.",
      },
      decisions: {
        es: [
          "Frontend en Next.js que consume una API REST en PHP versionada (v1), para evolucionar el backend sin romper clientes.",
          "Mapa de flota en vivo con unidades agrupadas por región, estado (en movimiento, detenido, sin señal) y panel de detalle por unidad.",
          "Historial de recorrido con reproducción del trayecto, resumen del viaje, línea de tiempo de eventos y gráfica de velocidad.",
          "Alertas filtradas por severidad, periodo y unidad, con reglas configurables.",
          "Lugares: geocercas, marcadores y rutas de corredores dibujadas sobre el mapa.",
          "Solicitudes de servicio para pedir el monitoreo de un viaje y seguir su estado.",
          "Panel de análisis y reportes exportables a CSV y PDF.",
        ],
        en: [
          "Next.js frontend consuming a versioned PHP REST API (v1), so the backend can evolve without breaking clients.",
          "Live fleet map with units grouped by region, status (moving, stopped, no signal) and a per-unit detail panel.",
          "Trip history with route playback, trip summary, event timeline and speed chart.",
          "Alerts filtered by severity, time range and unit, with configurable rules.",
          "Places: geofences, markers and corridor routes drawn on the map.",
          "Service requests to ask for trip monitoring and track its status.",
          "Analytics panel and reports exportable to CSV and PDF.",
        ],
      },
      workflowNote: {
        es: "Cada feature se construyó con ODD: un documento vivo por ticket, specs citadas del ticket y verificación antes de cada PR.",
        en: "Each feature was built with ODD: one living document per ticket, specs quoted from the ticket and verification before every PR.",
      },
      gallery: [
        {
          src: "/projects/fleet-monitoring/gallery/login.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Pantalla de acceso con usuario y contraseña",
            en: "Sign-in screen with username and password",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/fleet-map.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Mapa de la flota en vivo con la lista de unidades agrupadas por región y su estado",
            en: "Live fleet map with the unit list grouped by region and each unit's status",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/fleet-map-dark.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Mapa de la flota en vivo con el panel lateral en tema oscuro",
            en: "Live fleet map with the side panel in dark theme",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/unit-detail.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Detalle de una unidad: placa, velocidad, ignición, señal GPS y odómetro",
            en: "Unit detail: plate, speed, ignition, GPS signal and odometer",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/trip-history.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Historial de recorrido con resumen del viaje, línea de tiempo de eventos y gráfica de velocidad",
            en: "Trip history with a trip summary, event timeline and speed chart",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/alerts.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Panel de alertas filtrado por severidad y periodo: SOS, frenado brusco y exceso de velocidad",
            en: "Alerts panel filtered by severity and time range: SOS, harsh braking and speeding",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/places-routes.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Lugares: rutas de corredores dibujadas sobre el mapa junto a geocercas y marcadores",
            en: "Places: corridor routes drawn on the map alongside geofences and markers",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/service-requests.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Solicitudes de servicio: nueva solicitud de monitoreo de viaje y lista de solicitudes en revisión",
            en: "Service requests: new trip-monitoring request and the list of requests under review",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/analytics.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Panel de análisis con conducción y seguridad, ranking de unidades y distancia por día",
            en: "Analytics panel with driving and safety, unit ranking and distance per day",
          },
        },
        {
          src: "/projects/fleet-monitoring/gallery/reports.webp",
          width: 1600,
          height: 1000,
          alt: {
            es: "Generador de reportes por tipo, periodo y vehículos, con exportación a CSV y PDF",
            en: "Report builder by type, time range and vehicles, with CSV and PDF export",
          },
        },
      ],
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
      es: "Parte de la misma modernización: la app móvil de la plataforma de rastreo de una empresa mexicana de seguridad y logística, que llevaba más de 20 años sin una actualización integral. Permite monitorear la flota en tiempo real desde el teléfono.",
      en: "Part of the same modernization: the mobile app for the tracking platform of a Mexican security and logistics company, which had gone more than 20 years without a full overhaul. It lets users monitor the fleet in real time from their phone.",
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
      image: "/projects/fleet-monitoring/mobile.webp",
      width: 1600,
      height: 1000,
      video: "/projects/fleet-monitoring/mobile.mp4",
      poster: "/projects/fleet-monitoring/mobile-poster.webp",
      alt: {
        es: "Tres pantallas de la app móvil de monitoreo de flotas: mapa en vivo, detalle de unidad y lista de dispositivos en tema oscuro",
        en: "Three fleet monitoring mobile app screens: live map, unit detail and device list in dark theme",
      },
    },
    caseStudy: {
      slug: { es: "monitoreo-flotas-movil", en: "fleet-monitoring-mobile" },
      intro: {
        es: "Parte de la misma modernización de la plataforma de rastreo de una empresa mexicana de seguridad y logística, que llevaba más de 20 años sin una actualización integral. La app móvil lleva el monitoreo de la flota al teléfono: mapa en vivo, detalle de cada unidad, recorridos y alertas. La construí con React Native y Expo sobre la misma API REST en PHP que usa la versión web.",
        en: "Part of the same modernization of the tracking platform of a Mexican security and logistics company, which had gone more than 20 years without a full overhaul. The mobile app brings fleet monitoring to the phone: live map, per-unit detail, trips and alerts. I built it with React Native and Expo on top of the same PHP REST API the web version uses.",
      },
      decisions: {
        es: [
          "App multiplataforma con React Native, Expo y TypeScript que comparte la API REST v1 en PHP con la versión web.",
          "Mapa de flota en vivo con el estado de cada unidad y una hoja de detalle con accesos a historial, comandos y compartir ubicación.",
          "Reproducción de recorridos con gráfica de velocidad y un resumen del viaje con su línea de tiempo de eventos.",
          "Alertas filtradas por severidad y periodo, y un dashboard con el estado GPS de la flota.",
          "Geocercas, marcadores y rutas disponibles también desde el teléfono.",
          "Modos de consulta configurables (ahorro de batería, equilibrado, rendimiento) que ajustan la frecuencia de actualización en primer y segundo plano.",
          "Tema claro, oscuro o del sistema.",
        ],
        en: [
          "Cross-platform app with React Native, Expo and TypeScript that shares the PHP REST API v1 with the web version.",
          "Live fleet map with each unit's status and a detail sheet with shortcuts to history, commands and location sharing.",
          "Trip playback with a speed chart and a trip summary with its event timeline.",
          "Alerts filtered by severity and time range, plus a dashboard with the fleet's GPS status.",
          "Geofences, markers and routes also available from the phone.",
          "Configurable refresh modes (battery saver, balanced, performance) that tune update frequency in the foreground and background.",
          "Light, dark or system theme.",
        ],
      },
      workflowNote: {
        es: "Igual que en la versión web, cada feature se construyó con ODD: un documento vivo por ticket, specs citadas del ticket y verificación antes de cada PR.",
        en: "As with the web version, each feature was built with ODD: one living document per ticket, specs quoted from the ticket and verification before every PR.",
      },
      gallery: [
        {
          src: "/projects/fleet-monitoring/mobile/gallery/welcome.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Pantalla de bienvenida: tu flota, siempre bajo control",
            en: "Welcome screen: your fleet, always under control",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/login.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Pantalla de acceso con usuario o correo y contraseña",
            en: "Sign-in screen with username or email and password",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/fleet-map.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Mapa de la flota en vivo con unidades, clientes y patios sobre OpenStreetMap",
            en: "Live fleet map with units, customers and yards on OpenStreetMap",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/unit-detail.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Hoja de detalle de una unidad: placa, velocidad, ubicación, ignición, señal GPS y GSM, con historial, comandos y compartir",
            en: "Unit detail sheet: plate, speed, location, ignition, GPS and GSM signal, with history, commands and share",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/trip-history.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Reproducción del recorrido de una unidad sobre el mapa con gráfica de velocidad",
            en: "Trip playback for a unit on the map with a speed chart",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/trip-summary.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Resumen del recorrido: distancia, duración, velocidades, paradas y línea de tiempo de eventos",
            en: "Trip summary: distance, duration, speeds, stops and event timeline",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/alerts.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Alertas filtradas por periodo y severidad: SOS, frenado brusco y exceso de velocidad",
            en: "Alerts filtered by time range and severity: SOS, harsh braking and speeding",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/dashboard.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Dashboard con el estado GPS de la flota y eventos por severidad",
            en: "Dashboard with the fleet's GPS status and events by severity",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/geofences.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Lista de geocercas con accesos a marcadores y rutas",
            en: "Geofence list with access to markers and routes",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/settings.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Configuración: modos de consulta según batería, notificaciones y tema",
            en: "Settings: battery-aware refresh modes, notifications and theme",
          },
        },
        {
          src: "/projects/fleet-monitoring/mobile/gallery/units-dark.webp",
          width: 800,
          height: 1740,
          alt: {
            es: "Lista de dispositivos GPS agrupados por región en tema oscuro",
            en: "GPS device list grouped by region in dark theme",
          },
        },
      ],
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

/** Route segment for case-study pages, per locale. */
export const caseStudyBase: Localized = { es: "proyectos", en: "projects" };

export function caseStudyPath(project: Project, lang: Locale): string | undefined {
  if (!project.caseStudy) return undefined;
  return `/${lang}/${caseStudyBase[lang]}/${project.caseStudy.slug[lang]}/`;
}

export type ProjectWithCaseStudy = Project & { caseStudy: CaseStudy };

export const caseStudyProjects = projects.filter(
  (p): p is ProjectWithCaseStudy => p.caseStudy !== undefined,
);

export const featuredProjects = projects.filter((p) => p.category === "featured");
export const learningProjects = projects.filter((p) => p.category === "learning");
