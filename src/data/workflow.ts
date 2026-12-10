import type { Localized } from "./projects";

/**
 * Content for the AI Workflow section.
 *
 * Same exception as `projects.ts`: localized, typed and shared by several
 * subcomponents, so it lives in its own module. Keep ES and EN in sync.
 */

export interface WorkflowStep {
  id: string;
  /** Display index in mono, e.g. "01". */
  index: string;
  name: Localized;
  description: Localized;
  /** What the step leaves behind, shown as a mono caption. */
  artifact: Localized;
}

export interface WorkflowPrinciple {
  id: string;
  label: Localized;
  description: Localized;
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: "explore",
    index: "01",
    name: { es: "Explorar", en: "Explore" },
    description: {
      es: "Mapeo el codebase y el problema antes de tocar código.",
      en: "Map the codebase and the problem before touching code.",
    },
    artifact: { es: "notas de exploración", en: "exploration notes" },
  },
  {
    id: "specify",
    index: "02",
    name: { es: "Especificar", en: "Specify" },
    description: {
      es: "Propuesta y requisitos con escenarios: desarrollo guiado por specs.",
      en: "Proposal and requirements with scenarios: spec-driven development.",
    },
    artifact: { es: "propuesta, spec", en: "proposal, spec" },
  },
  {
    id: "design",
    index: "03",
    name: { es: "Diseñar", en: "Design" },
    description: {
      es: "Decisiones de arquitectura y sus tradeoffs; luego, tareas pequeñas y revisables.",
      en: "Architecture decisions and their tradeoffs, then small, reviewable tasks.",
    },
    artifact: { es: "diseño, tareas", en: "design, tasks" },
  },
  {
    id: "direct",
    index: "04",
    name: { es: "Dirigir", en: "Direct" },
    description: {
      es: "Un orquestador delega en sub-agentes con contexto limpio; un solo writer por cambio y TDD estricto donde hay lógica.",
      en: "An orchestrator delegates to sub-agents with fresh context; one writer per change, strict TDD where there is logic.",
    },
    artifact: { es: "código + tests", en: "code + tests" },
  },
  {
    id: "validate",
    index: "05",
    name: { es: "Validar", en: "Validate" },
    description: {
      es: "Verifico contra la spec y paso revisiones independientes (riesgo, resiliencia, legibilidad, confiabilidad) antes de cualquier PR.",
      en: "Verify against the spec, then independent reviews (risk, resilience, readability, reliability) before any PR.",
    },
    artifact: { es: "reporte de verificación, review", en: "verify report, review" },
  },
];

export const workflowPrinciples: WorkflowPrinciple[] = [
  {
    id: "concepts",
    label: { es: "Conceptos antes que código", en: "Concepts before code" },
    description: {
      es: "Si no entiendo el problema, la IA solo acelera el error.",
      en: "If I don't understand the problem, AI only speeds up the mistake.",
    },
  },
  {
    id: "lead",
    label: { es: "Yo dirijo, la IA ejecuta", en: "Human leads, AI executes" },
    description: {
      es: "Las decisiones son mías; la IA trabaja bajo dirección y se verifica.",
      en: "I own the decisions; the AI works under direction and gets verified.",
    },
  },
  {
    id: "memory",
    label: { es: "Memoria persistente", en: "Persistent memory" },
    description: {
      es: "Decisiones, causas raíz y convenciones se guardan y se recuperan, así el contexto sobrevive entre sesiones.",
      en: "Decisions, root causes and conventions are saved and recalled, so context survives across sessions.",
    },
  },
  {
    id: "review",
    label: { es: "La revisión es humana", en: "Review is human" },
    description: {
      es: "La responsabilidad final de lo que se entrega es mía, no del asistente.",
      en: "Final responsibility for what ships is mine, not the assistant's.",
    },
  },
];

export const workflowToolbox: string[] = [
  "Claude Code",
  "sub-agents",
  "spec-driven development (SDD)",
  "persistent memory",
  "Jira",
  "GitHub",
];
