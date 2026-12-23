import json
import os
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "src" / "data.json"
DOCS_DIR = ROOT / "docs"
OUT_DIR = ROOT / "public" / "school"
WRAPPER_ROOT = Path(os.environ.get("WRAPPER_ROOT_DIR", str(ROOT.parent / "Wrapper_Learning")))
WRAPPER_APP = Path(os.environ.get("WRAPPER_APP_DIR", str(WRAPPER_ROOT / "app")))

CASE_FILES = [
    ("01_epc-knowledge-graph.md", "Case_Study_1_EPC_Knowledge_Graph.md"),
    ("02_autonomous-ontology.md", "Case_Study_2_Autonomous_Ontology_Framework.md"),
    ("03_enterprise-ai-capability.md", "Case_Study_3_Enterprise_AI_Capability_Scaling.md"),
    ("04_automated-ai-risk-auditing.md", "Case_Study_4_Automated_AI_Risk_Auditing.md"),
    ("05_deterministic-ontology-engine.md", "Case_Study_5_Deterministic Ontology Engine & Medallion Pipeline.md"),
    ("06_retrospective-data-auditing.md", "Case_Study_6_Retrospective_Data_Auditing.md"),
]


def build_philosophy_docs(data: dict) -> list[dict]:
    profile = data["profile"]
    exec_sum = data["executive_summary"]

    pillars_md = "\n".join(
        f"### {p['concept']}\n\n{p['detail']}\n"
        for p in exec_sum.get("core_pillars", [])
    )

    start_here = """# Start Here — School of Thought (Live Reader Demo)

Welcome. This page showcases **Christopher Orea's architecture case studies** rendered inside the **Comfort Reader** (from [`wrapper_learning`](https://github.com/christopheroreagalleta/wrapper_learning)).

It is a **live reading example**, not a personal task manager: pick any document from the **Index (`☰`)** on the left to read full technical breakdowns with Mermaid architecture diagrams.

## Reading Order

1. **02_Engineering_Philosophy.md** — Core thesis and 4 architectural pillars.
2. **Case Studies (01 → 06)** — Full production write-ups with diagrams, trade-offs, and metrics.

## Tools Shown in This Demo

- **Comfort Reader (`⚙️ Tools ▾`):** Focus Mode (`F`), Reading Ruler, Light/Sepia/Carbon themes, 20-20-20 breaks, and Read Aloud (`EN / ES`).
- **Ask AI (`🤖 Ask AI`):** Bring Your Own Token (Gemini, OpenAI, or Claude) with client-side search over these documents.
- **Separate Open-Source Tools:**
  - **Comfort Reader & Memory MCP:** [`wrapper_learning` on GitHub](https://github.com/christopheroreagalleta/wrapper_learning)
  - **Universal MCP Client (BYT):** [Live App](https://christopheroreagalleta.github.io/Latam-IA-MCP-client/) · [GitHub](https://github.com/christopheroreagalleta/Latam-IA-MCP-client)

## Example: How the Decision Tag Looks

This reader natively renders structured decision blocks inside Markdown (used in the local app to track unresolved architecture choices):

<schema-vs-prompt>
**Example Resolved Decision:** Separate deterministic schema validation (Knowledge Graph / TDD) from probabilistic LLM execution so agents operate inside bounded contracts.
<resuelto>
Resolved: enforce deterministic graph & test contracts before delegating reasoning to agents.
</resuelto>
</schema-vs-prompt>

<example-open-question>
**Example Open Question:** In your own architecture, which workflow relies on prompt engineering today that should instead be locked behind a deterministic rule or test suite?
</example-open-question>
"""

    philosophy = f"""# Engineering Philosophy — {profile['name']}

> *"{exec_sum['philosophy']}"*

**Role:** {profile['title']}  
**Location:** {profile['location']}

---

## Core Architectural Pillars

{pillars_md}

---

## Why Structure-First AI Matters

Modern AI projects often fail in production not because language models are weak, but because systems ask probabilistic models to act as databases, policy engines, and state machines at the same time.

The architecture behind these case studies separates responsibilities cleanly:

1. **Deterministic Graph & Schema Layer:** Knowledge graphs (Neo4j, RDF, OWL2) and strict contracts define what is true and what transitions are valid.
2. **Bounded Agentic Execution (MCP):** Agents operate through audited tools with explicit guardrails and verifiable inputs/outputs.
3. **Zero-Defect Verification (TDD):** Every rule, edge case, and statistical invariant is locked behind automated tests before deployment.
"""

    return [
        {"name": "01_Start_Here.md", "content": start_here},
        {"name": "02_Engineering_Philosophy.md", "content": philosophy},
        {"name": "03_Book_Preview_Digital_Agency.md", "content": build_book_preview()},
    ]


def build_book_preview() -> str:
    return """# Upcoming Book: Teoría de la Agencia Digital (Coming Soon)

> *What happens when humanity is no longer the only source of complex agency on the planet — and how to build systems that act without taking away our freedom to decide.*

**Interactive Landing & Bilingual Excerpt:** [christopheroreagalleta.is-a.dev/book](/book/)

---

## Central Thesis — `Agency > Intelligence`

The historically decisive variable is not intelligence, but **agency**. Governance must begin when new forms of agency emerge — long before anything resembling consciousness appears.

```text
Information -> Knowledge -> Agency -> Intelligence -> Power
```

Neither models, assistants, harnesses, KG-RAG, MCP, ontologies, nor mid-layer probes are the center of this book — they are building blocks. That thesis is the center.

---

## Opening Excerpt — Prologue: Why I Started Distrusting Intelligence

> *Every society needs control systems to function, yet every human being needs freedom to remain human. How do we build systems that expand our capacity to act without concentrating power or taking away our freedom to decide?*

Late one night in 2020, while recovering from severe COVID-19 and trying to bring neural language models to real Spanish, my workstation fan spun at 6,000 RPM while an encoder-decoder model took over three seconds just to lemmatize everyday words. That night I replaced most of that neural flow with deterministic structures and explicit morphological rules, reserving the statistical model strictly for genuine contextual ambiguity. The fan went silent, latency dropped to microseconds, and the system became understandable again.

Every production system since — from graph queries and custom vector models in Osaka to NASA telemetry auditing, LSEG, EY, and Blend — led to the same conclusion: **Architecture of Certainty is not really about AI. It is about building knowledge systems that distribute the capacity to understand and decide without sacrificing order, verifiability, or rigor.**

---

## Structure (Parts I–V)

- **Prologue:** Why I Started Distrusting Intelligence
- **Part I — From Intelligence to Agency:** Biological, social, economic, political, evolutionary, and digital agency.
- **Part II — Why Model-Centric AI Collapses:** Probabilistic fluency vs. verifiable knowledge.
- **Part III — Architecture of Certainty:** Shared ontologies, verifiable graphs, prior governance, and open protocols (MCP).
- **Part IV — Empirical Production Evidence:** Real systems, latency/cost collapses, and reproducible benchmarks (the 6 Case Studies in this reader).
- **Part V — Operable Cognitive Systems:** Expanding human agency without surrendering the freedom to decide.
"""


def build_case_studies() -> list[dict]:
    entries = []
    for out_name, src_name in CASE_FILES:
        src_path = DOCS_DIR / src_name
        if src_path.is_file():
            entries.append({
                "name": out_name,
                "content": src_path.read_text(encoding="utf-8"),
            })
    return entries


def build_decisiones_json(philosophy_entries: list[dict]) -> dict:
    if WRAPPER_APP.is_dir():
        sys.path.insert(0, str(WRAPPER_APP))
        import decisiones as dec_mod
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            for e in philosophy_entries:
                (tmp_path / e["name"]).write_text(e["content"], encoding="utf-8")
            return dec_mod.payload_from(tmp_path)
    return {"tasks": [], "totals": {"tasks": 0, "open": 0}}


def build_projects_guides(data: dict) -> list[dict]:
    live_products = data.get("live_deployed_products", [])
    all_projects = {p["id"]: p for p in data.get("featured_projects", {}).get("projects", [])}

    def render_project_section(ids: list[str]) -> str:
        blocks = []
        for pid in ids:
            p = all_projects.get(pid)
            if not p:
                continue
            stack = ", ".join(f"`{t}`" for t in p.get("tech_stack", [])[:6])
            links = " · ".join(
                f"[{lnk.get('type', 'Link')}]({lnk.get('url', '')})"
                for lnk in p.get("links", [])
                if lnk.get("url")
            )
            impact = p.get("business_impact", "")
            block = f"### {p['title']} ({p.get('year', 2026)})\n\n{p.get('description', '')}\n"
            if impact:
                block += f"\n**Why it matters:** {impact}\n"
            if stack:
                block += f"\n**Stack:** {stack}\n"
            if links:
                block += f"\n**Links:** {links}\n"
            blocks.append(block)
        return "\n---\n\n".join(blocks)

    live_rows = "\n".join(
        f"| **{p['name']}** | {p['badge']} | [{p['primaryLabel']}]({p['primaryUrl']}) | {', '.join(p.get('tags', [])[:3])} |"
        for p in live_products
    )
    live_cards = "\n\n".join(
        f"### {p['name']}\n\n{p['description']}\n\n"
        f"- **Open:** [{p['primaryLabel']}]({p['primaryUrl']})"
        + (f" · [{p['secondaryLabel']}]({p['secondaryUrl']})" if p.get("secondaryUrl") else "")
        + f"\n- **Tags:** {', '.join(f'`{t}`' for t in p.get('tags', []))}"
        for p in live_products
    )

    doc_live = f"""# Live Products Overview

Apps and interactive tools currently deployed in production:

| Product | Status | Link | Highlights |
|---|---|---|---|
{live_rows}

---

{live_cards}
"""

    guides = [
        ("01_Live_Products_Overview.md", doc_live),
        (
            "02_AI_Agents_and_MCP_Stack.md",
            "# AI Agents & MCP Stack\n\nProduction agentic infrastructure, Model Context Protocol (MCP) servers, and Bring Your Own Token (BYT) clients.\n\n---\n\n"
            + render_project_section([
                "wrapper-learning-mcp",
                "lau-local-agentic-utility",
                "mcp-client-latam",
                "ontology-creator",
                "mcp-core-contribution",
            ]),
        ),
        (
            "03_Knowledge_Graphs_and_Enterprise_AI.md",
            "# Knowledge Graphs & Enterprise AI\n\nOntology-driven architectures, RAG over structured graphs, and enterprise AI systems.\n\n---\n\n"
            + render_project_section([
                "ontology-creator",
                "kg-creator",
                "adike-legaltech",
                "nasa-hackathon",
                "consultor-ia-core",
            ]),
        ),
        (
            "04_Data_Science_and_Interpretability.md",
            "# Data Science, Auditing & LLM Interpretability\n\nStatistical governance, Medallion pipelines, and mechanistic interpretability research on open LLMs.\n\n---\n\n"
            + render_project_section([
                "qwen35-gguf-decision-probes",
                "multivariate-data-auditing",
                "gamedeck-hub",
                "youtube-semantic-extractor",
            ]),
        ),
        (
            "05_Applied_Math_and_Interactive_Apps.md",
            "# Applied Math, Social Impact & Interactive Apps\n\nInteractive visualizations, analog computing education, and applied AI prototypes.\n\n---\n\n"
            + render_project_section([
                "suanpan-linear-algebra",
                "violentometro-ai",
                "fruitful-life-ai",
                "xook-ai",
                "brain-art-studio",
            ]),
        ),
    ]
    return [{"name": name, "content": content} for name, content in guides]


def main():
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    config = {
        "colecciones": [
            {"id": "philosophy", "titulo": "Philosophy & Guide", "color": "#60a5fa"},
            {"id": "cases", "titulo": "Case Studies", "color": "#34d399"},
            {"id": "projects", "titulo": "Learn About My Projects", "color": "#f59e0b"},
        ],
        "decisiones": "philosophy",
        "fuentes_host_root": "",
    }
    (OUT_DIR / "config.json").write_text(
        json.dumps(config, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    philosophy_entries = build_philosophy_docs(data)
    case_entries = build_case_studies()
    project_guides = build_projects_guides(data)

    payload = {
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC"),
        "philosophy": philosophy_entries,
        "philosophy_html": [],
        "cases": case_entries,
        "cases_html": [],
        "projects": project_guides,
        "projects_html": [],
    }
    (OUT_DIR / "data.json").write_text(
        json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    dec_payload = build_decisiones_json(philosophy_entries)
    (OUT_DIR / "decisiones.json").write_text(
        json.dumps(dec_payload, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print(
        f"Generated {len(philosophy_entries)} philosophy docs, "
        f"{len(case_entries)} full case studies, and "
        f"{dec_payload['totals']['open']} example decision block(s)."
    )


if __name__ == "__main__":
    main()
