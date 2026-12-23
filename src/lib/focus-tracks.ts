export type FocusSlug = "ontology" | "agents" | "data" | "quant" | "consulting";

export type FocusTrack = {
  slug: FocusSlug;
  label: string;
  badgeTitle: string;
  tagline: string;
  projectKeywords: string[];
  preferredFilter: string;
  arsenalOrder: string[];
};

export const FOCUS_TRACKS: Record<FocusSlug, FocusTrack> = {
  ontology: {
    slug: "ontology",
    label: "Ontology & Graphs",
    badgeTitle: "AI Architect · Ontology Engineering & Knowledge Graphs",
    tagline:
      "I design ontology-driven AI systems, epistemic Digital Twins, and neuro-symbolic governance that turn enterprise chaos into deterministic, auditable intelligence.",
    projectKeywords: ["ontology", "knowledge", "graph", "semantic", "auditing", "el lector", "compliance"],
    preferredFilter: "Enterprise AI",
    arsenalOrder: [
      "graph_and_semantic_tech",
      "architectural_patterns",
      "data_engineering_and_mlops",
      "languages_and_frameworks",
      "frontend_and_deployment",
    ],
  },
  agents: {
    slug: "agents",
    label: "AI Agents & MCP",
    badgeTitle: "AI Architect · Agentic Systems & MCP Infrastructure",
    tagline:
      "I build production agentic systems, Model Context Protocol (MCP) servers, and tool-use harnesses with deterministic guardrails and multi-LLM orchestration.",
    projectKeywords: ["mcp", "agent", "agentic", "llm", "gemini", "claude", "wrapper", "latam"],
    preferredFilter: "MCP & Agents",
    arsenalOrder: [
      "architectural_patterns",
      "languages_and_frameworks",
      "graph_and_semantic_tech",
      "data_engineering_and_mlops",
      "frontend_and_deployment",
    ],
  },
  data: {
    slug: "data",
    label: "Data & MLOps",
    badgeTitle: "Lead Data & MLOps Engineer · Medallion & Zero-Defect Pipelines",
    tagline:
      "I architect Medallion pipelines, Databricks lakehouses, and strictly tested MLOps infrastructure backed by 1,100+ automated tests and Cloud Run deployment.",
    projectKeywords: ["medallion", "databricks", "telemetry", "auditing", "statistical", "docker", "tdd"],
    preferredFilter: "Data & Auditing",
    arsenalOrder: [
      "data_engineering_and_mlops",
      "architectural_patterns",
      "languages_and_frameworks",
      "frontend_and_deployment",
      "graph_and_semantic_tech",
    ],
  },
  quant: {
    slug: "quant",
    label: "Quant & Fintech",
    badgeTitle: "Quantitative Systems Architect · Portfolio & Risk Engines",
    tagline:
      "I engineer quantitative wealth platforms combining Markowitz optimization, Monte Carlo simulations, VaR/LTV risk engines, and deterministic financial math.",
    projectKeywords: ["quant", "markowitz", "fintech", "math", "linear algebra", "suanpan", "lau"],
    preferredFilter: "Apps & Math",
    arsenalOrder: [
      "languages_and_frameworks",
      "architectural_patterns",
      "data_engineering_and_mlops",
      "frontend_and_deployment",
      "graph_and_semantic_tech",
    ],
  },
  consulting: {
    slug: "consulting",
    label: "AI Strategy",
    badgeTitle: "Enterprise AI Strategist · Governance & Capability Building",
    tagline:
      "I lead enterprise AI transformation for Fortune 500 organizations—combining zero-trust governance, technical academies, and measurable ROI.",
    projectKeywords: ["enterprise", "consulting", "legal", "strategy", "governance", "academy", "blend"],
    preferredFilter: "Enterprise AI",
    arsenalOrder: [
      "architectural_patterns",
      "graph_and_semantic_tech",
      "data_engineering_and_mlops",
      "languages_and_frameworks",
      "frontend_and_deployment",
    ],
  },
};

const ALIAS_MAP: Record<string, FocusSlug> = {
  ontology: "ontology",
  ontologies: "ontology",
  graph: "ontology",
  graphs: "ontology",
  kg: "ontology",
  ai: "agents",
  agent: "agents",
  agents: "agents",
  agentic: "agents",
  mcp: "agents",
  data: "data",
  mlops: "data",
  databricks: "data",
  medallion: "data",
  quant: "quant",
  fintech: "quant",
  finance: "quant",
  math: "quant",
  consulting: "consulting",
  strategy: "consulting",
  enterprise: "consulting",
};

export function resolveFocusTrack(raw?: string | null): FocusTrack | null {
  if (!raw) return null;
  const key = raw.trim().toLowerCase();
  const slug = ALIAS_MAP[key];
  return slug ? FOCUS_TRACKS[slug] : null;
}

export function getFocusSlugFromWindow(): FocusSlug | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("focus") || params.get("stack") || params.get("track");
  return resolveFocusTrack(raw)?.slug ?? null;
}

export function isFocusExpandedFromWindow(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("focus") || params.get("stack") || params.get("track") || "").trim().toLowerCase();
  if (!raw) return false;
  return raw === "all" || resolveFocusTrack(raw) !== null;
}
