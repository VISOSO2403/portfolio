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
    id: "understand",
    index: "01",
    name: { es: "Entender", en: "Understand" },
    description: {
      es: "El ticket es la fuente: lo cito textual como specs (S1, S2…) y dejo explícito qué queda fuera de alcance.",
      en: "The ticket is the source: I quote it verbatim as specs (S1, S2…) and make explicit what is out of scope.",
    },
    artifact: { es: "documento del feature: objetivo, specs", en: "feature doc: objective, specs" },
  },
  {
    id: "slice",
    index: "02",
    name: { es: "Cortar", en: "Slice" },
    description: {
      es: "Divido el trabajo en tareas (T1, T2…) ligadas a las specs que cubren, cada una con su ruta: inline o sub-agente. PRs pequeños y revisables.",
      en: "I cut the work into tasks (T1, T2…) mapped to the specs they cover, each with a route: inline or sub-agent. Small, reviewable PRs.",
    },
    artifact: { es: "tabla de tareas", en: "task table" },
  },
  {
    id: "direct",
    index: "03",
    name: { es: "Dirigir", en: "Direct" },
    description: {
      es: "Apruebo el enfoque antes del código; la IA implementa en cortes pequeños, inline o con sub-agentes enfocados, con tests donde hay lógica.",
      en: "I approve the approach before any code; the AI implements in small slices, inline or through focused sub-agents, with tests where there is logic.",
    },
    artifact: { es: "código + tests", en: "code + tests" },
  },
  {
    id: "validate",
    index: "04",
    name: { es: "Validar", en: "Validate" },
    description: {
      es: "Typecheck, suite de tests, build y QA visual en el navegador; luego un verificador independiente, con contexto limpio, revisa contra las specs antes del PR.",
      en: "Typecheck, test suite, build and visual QA in the browser; then an independent verifier with fresh context checks against the specs before the PR.",
    },
    artifact: { es: "bitácora + review", en: "log + review" },
  },
  {
    id: "record",
    index: "05",
    name: { es: "Registrar", en: "Record" },
    description: {
      es: "Decisiones, hallazgos y notas honestas van a una bitácora fechada y a memoria persistente; el documento evoluciona con el trabajo.",
      en: "Decisions, findings and honest notes go into a dated log and persistent memory; the doc evolves with the work.",
    },
    artifact: { es: "bitácora, memoria", en: "log, memory" },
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
  "ODD",
  "persistent memory",
  "Jira",
  "GitHub",
];
