export type FocusSlug = "ontology" | "agents" | "data" | "quant" | "consulting";

export type FocusTrack = {
  slug: FocusSlug;
  label: string;
  shortSubtitle: string;
  badgeTitle: string;
  tagline: string;
  projectKeywords: string[];
  preferredFilter: string;
  liveProductIds: string[];
  caseStudyIds: string[];
  featuredProjectIds: string[];
  arsenalOrder: string[];
};

export const FOCUS_TRACKS: Record<FocusSlug, FocusTrack> = {
  ontology: {
    slug: "ontology",
    label: "Ontology & Graphs",
    shortSubtitle: "Digital Twins · Neo4j · Auditing",
    badgeTitle: "AI Architect · Ontology Engineering & Knowledge Graphs",
    tagline:
      "I design ontology-driven AI systems, epistemic Digital Twins, and neuro-symbolic governance that turn enterprise chaos into deterministic, auditable intelligence.",
    projectKeywords: ["ontology", "knowledge", "graph", "semantic", "auditing", "el lector", "compliance"],
    preferredFilter: "Enterprise AI",
    liveProductIds: ["aletheia-world-model", "qwen35-gguf-layer-flow", "lau-quant-engine", "latam-ia-mcp-client"],
    caseStudyIds: ["deterministic-ontology-engine", "epc-knowledge-graph", "autonomous-ontology"],
    featuredProjectIds: [
      "ontology-creator",
      "kg-creator",
      "adike-legaltech",
      "nasa-hackathon",
      "consultor-ia-core",
    ],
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
    shortSubtitle: "FastMCP · Multi-LLM · Tooling",
    badgeTitle: "AI Architect · Agentic Systems & MCP Infrastructure",
    tagline:
      "I build production agentic systems, Model Context Protocol (MCP) servers, and tool-use harnesses with deterministic guardrails and multi-LLM orchestration.",
    projectKeywords: ["mcp", "agent", "agentic", "llm", "gemini", "claude", "wrapper", "latam"],
    preferredFilter: "MCP & Agents",
    liveProductIds: ["aletheia-world-model", "lau-quant-engine", "latam-ia-mcp-client", "qwen35-gguf-layer-flow"],
    caseStudyIds: ["automated-ai-risk-auditing", "autonomous-ontology", "deterministic-ontology-engine"],
    featuredProjectIds: [
      "ontology-creator",
      "wrapper-learning-mcp",
      "lau-local-agentic-utility",
      "mcp-client-latam",
      "mcp-core-contribution",
      "qwen35-gguf-decision-probes",
      "xook-ai",
    ],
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
    shortSubtitle: "Medallion · 1,100+ Tests · Cloud",
    badgeTitle: "Lead Data & MLOps Engineer · Medallion & Zero-Defect Pipelines",
    tagline:
      "I architect Medallion pipelines, Databricks lakehouses, and strictly tested MLOps infrastructure backed by 1,100+ automated tests and Cloud Run deployment.",
    projectKeywords: ["medallion", "databricks", "telemetry", "auditing", "statistical", "docker", "tdd"],
    preferredFilter: "Data & Auditing",
    liveProductIds: ["qwen35-gguf-layer-flow", "gamedeck-hub", "lau-quant-engine"],
    caseStudyIds: ["retrospective-data-auditing", "deterministic-ontology-engine", "automated-ai-risk-auditing"],
    featuredProjectIds: [
      "multivariate-data-auditing",
      "gamedeck-hub",
      "qwen35-gguf-decision-probes",
      "youtube-semantic-extractor",
      "ai-social-media",
    ],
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
    shortSubtitle: "Markowitz · Monte Carlo · Risk",
    badgeTitle: "Quantitative Systems Architect · Portfolio & Risk Engines",
    tagline:
      "I engineer quantitative wealth platforms combining Markowitz optimization, Monte Carlo simulations, VaR/LTV risk engines, and deterministic financial math.",
    projectKeywords: ["quant", "markowitz", "fintech", "math", "linear algebra", "suanpan", "lau"],
    preferredFilter: "Apps & Math",
    liveProductIds: ["lau-quant-engine", "suanpan-abacus", "harmony-app"],
    caseStudyIds: ["retrospective-data-auditing", "automated-ai-risk-auditing"],
    featuredProjectIds: [
      "lau-local-agentic-utility",
      "suanpan-linear-algebra",
      "multivariate-data-auditing",
      "qwen35-gguf-decision-probes",
    ],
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
    shortSubtitle: "Governance · Academies · ROI",
    badgeTitle: "Enterprise AI Strategist · Governance & Capability Building",
    tagline:
      "I lead enterprise AI transformation for Fortune 500 organizations—combining zero-trust governance, technical academies, and measurable ROI.",
    projectKeywords: ["enterprise", "consulting", "legal", "strategy", "governance", "academy", "blend"],
    preferredFilter: "Enterprise AI",
    liveProductIds: ["aletheia-world-model", "lau-quant-engine", "latam-ia-mcp-client", "gamedeck-hub"],
    caseStudyIds: ["enterprise-ai-capability", "automated-ai-risk-auditing", "epc-knowledge-graph"],
    featuredProjectIds: [
      "consultor-ia-core",
      "adike-legaltech",
      "gdg-speaker-mexico",
      "mirai-innovation-mentor",
      "xook-ai",
      "violentometro-ai",
    ],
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
