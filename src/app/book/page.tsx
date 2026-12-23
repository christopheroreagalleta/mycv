"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Compass, Globe, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trackEvent } from "@/lib/privacy-consent";

const CONTENT = {
  en: {
    badge: "Upcoming Book · Coming Soon",
    title: "Teoría de la Agencia Digital",
    subtitle: "Theory of Digital Agency",
    hook: "What happens when humanity is no longer the only source of complex agency on the planet — and how to build systems that act without taking away our freedom to decide.",
    thesisLabel: "Central Thesis · Agency > Intelligence",
    thesisText:
      "The historically decisive variable is not intelligence, but agency. Governance must begin when new forms of agency emerge — long before anything resembling consciousness appears.",
    chainTitle: "The Structural Chain",
    chain: "Information → Knowledge → Agency → Intelligence → Power",
    chainNote:
      "Models, assistants, harnesses, KG-RAG, MCP, ontologies, and mid-layer probes are not the center of this book — they are building blocks. That thesis is the center.",
    excerptTitle: "Opening Excerpt — Prologue: Why I Started Distrusting Intelligence",
    excerptParagraphs: [
      "I didn't start distrusting AI out of commercial rivalry or tech hype. I started distrusting it because behind every system we build beats a human question older than any algorithm: every society needs control systems to function, yet every human being needs freedom to remain human. How do we build systems that expand our capacity to act without concentrating power or taking away our freedom to decide?",
      "Late one night in 2020, while recovering from severe COVID-19 and trying to bring neural language models to real Spanish, my workstation fan spun at 6,000 RPM while an encoder-decoder took over three seconds just to lemmatize everyday words. That night I replaced most of that neural flow with deterministic structures and explicit morphological rules, reserving the statistical model strictly for genuine contextual ambiguity. The fan went silent, latency dropped to microseconds, and the system became understandable again.",
      "Every setback and every production system since — from graph queries and custom vector models in Osaka to NASA telemetry auditing, LSEG, EY, and Blend — led to the same conclusion: Architecture of Certainty is not really about artificial intelligence. It is about building knowledge systems that distribute the capacity to understand and decide without sacrificing order, verifiability, or rigor.",
    ],
    distinctionTitle: "Two Distinctions We Keep Mixing Up (Part I)",
    distinctions: [
      {
        title: "1. Explicit Rules vs. Discovered Rules",
        desc: "A deterministic vertical (explicit human-written rules, reproducible and transparent) vs. a flexible vertical (statistical pattern discovery in noise). Confusion starts when we try to replace the deterministic rail with the flexible one.",
      },
      {
        title: "2. AI That Simulates Us vs. AI That Outperforms Us",
        desc: "Conversational LLMs simulating human fluency vs. specialized models solving concrete problems (AlphaFold, Prophet, mid-layer probes). Fluency in language has never been synonymous with understanding — or deserving decision power.",
      },
    ],
    partsTitle: "Book Architecture (Parts I–V)",
    parts: [
      { part: "Prologue", title: "Why I Started Distrusting Intelligence", desc: "Control, freedom, and the trench lessons behind deterministic systems." },
      { part: "Part I", title: "From Intelligence to Agency", desc: "Biological, social, economic, political, evolutionary, and digital agency." },
      { part: "Part II", title: "Why Model-Centric AI Collapses", desc: "Probabilistic fluency vs. verifiable knowledge and structural drift." },
      { part: "Part III", title: "Architecture of Certainty", desc: "Shared ontologies, verifiable graphs, prior governance, and open protocols (MCP)." },
      { part: "Part IV", title: "Empirical Production Evidence", desc: "Real systems, latency/cost collapses, and reproducible benchmarks." },
      { part: "Part V", title: "Operable Cognitive Systems", desc: "Expanding human agency without surrendering the freedom to decide." },
    ],
    ctaSchool: "Read Preview in Comfort Reader (/school/)",
    ctaPortfolio: "Explore Case Studies & Live Systems",
    back: "Back to Portfolio",
  },
  es: {
    badge: "Próximo Libro · Coming Soon",
    title: "Teoría de la Agencia Digital",
    subtitle: "Arquitectura de la Certeza",
    hook: "Qué ocurre cuando la humanidad deja de ser la única fuente de agencia compleja sobre el planeta — y cómo construir sistemas que actúen sin quitarnos la libertad de decidir.",
    thesisLabel: "Tesis central · Agencia > Inteligencia",
    thesisText:
      "La variable históricamente relevante no es la inteligencia, sino la agencia. La gobernanza debe comenzar cuando aparecen nuevas formas de agencia, no cuando aparece consciencia.",
    chainTitle: "La cadena estructural",
    chain: "Información → Conocimiento → Agencia → Inteligencia → Poder",
    chainNote:
      "Ni los modelos, ni los asistentes, ni los harnesses, ni KG-RAG, ni MCP, ni las ontologías, ni los probes de capas intermedias son el centro de este libro: todos ellos son piezas. El centro es esa tesis.",
    excerptTitle: "Adelanto — Prólogo: Por qué empecé a desconfiar de la inteligencia",
    excerptParagraphs: [
      "No empecé a desconfiar de la inteligencia artificial por una pelea comercial ni por moda tecnológica; empecé a desconfiar porque detrás de cada sistema que construimos late una pregunta humana anterior a cualquier algoritmo: toda sociedad necesita sistemas de control para funcionar, pero todo ser humano necesita libertad para seguir siendo humano. ¿Cómo construimos sistemas que aumenten nuestra capacidad de actuar sin concentrar el poder ni quitarnos la libertad de decidir?",
      "Una madrugada de 2020, intentando llevar modelos neuronales de lenguaje al español real tras atravesar un cuadro severo de COVID-19, el ventilador de mi estación de trabajo giraba a 6,000 RPM mientras un modelo tardaba más de tres segundos solo en lematizar palabras cotidianas. Aquella noche sustituí gran parte de ese flujo neuronal por estructuras deterministas y reglas morfológicas explícitas, reservando el modelo estadístico solo para ambigüedades genuinas. El ventilador guardó silencio, la latencia cayó a microsegundos y el sistema volvió a ser comprensible.",
      "Cada tropiezo y cada acierto posterior —de grafos y modelos vectoriales propios en Osaka hasta el NASA Hackathon, LSEG, EY y Blend— me acercaron a la misma conclusión: la Arquitectura de la Certeza no trata realmente de inteligencia artificial. Trata de cómo construir sistemas de conocimiento que distribuyan mejor la capacidad de entender y decidir sin sacrificar orden, verificabilidad ni rigor.",
    ],
    distinctionTitle: "Dos distinciones que no deberían mezclarse (Parte I)",
    distinctions: [
      {
        title: "1. Reglas escritas vs. reglas descubiertas",
        desc: "Una vertical determinista (reglas explícitas, reproducible y transparente) frente a una vertical flexible (descubrimiento estadístico en el ruido). El enredo empieza al querer reemplazar todo el riel determinista con el flexible.",
      },
      {
        title: "2. IA que simula ser como nosotros vs. IA que aprende a ser más que nosotros",
        desc: "LLMs conversacionales simulando fluidez frente a modelos especializados resolviendo problemas concretos (AlphaFold, Prophet, probes). La fluidez para hablar jamás ha sido sinónimo de entender ni de merecer poder de decisión.",
      },
    ],
    partsTitle: "Estructura de la obra (Partes I–V)",
    parts: [
      { part: "Prólogo", title: "Por qué empecé a desconfiar de la inteligencia", desc: "Control, libertad y las lecciones desde la trinchera técnica." },
      { part: "Parte I", title: "De la inteligencia a la agencia", desc: "Agencia biológica, social, económica, política, evolutiva y digital." },
      { part: "Parte II", title: "Por qué colapsa la IA centrada en modelos", desc: "Fluidez probabilística frente a conocimiento verificable." },
      { part: "Parte III", title: "Arquitectura de la Certeza", desc: "Ontologías compartidas, grafos verificables, gobernanza previa y MCP." },
      { part: "Parte IV", title: "Evidencia empírica en producción", desc: "Sistemas reales, reducción de latencia/costo y benchmarks reproducibles." },
      { part: "Parte V", title: "Sistemas Cognitivos Operables", desc: "Aumentar la agencia humana sin entregar la libertad de decidir." },
    ],
    ctaSchool: "Leer adelanto en Comfort Reader (/school/)",
    ctaPortfolio: "Explorar Case Studies y Sistemas en Vivo",
    back: "Volver al Portafolio",
  },
} as const;

export default function BookLandingPage() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const t = CONTENT[lang];

  const toggleLang = () => {
    const next = lang === "en" ? "es" : "en";
    setLang(next);
    trackEvent("book_lang_switch", { lang: next });
  };

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6">
      <div className="container max-w-4xl mx-auto space-y-10">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            onClick={() => trackEvent("book_to_portfolio_click", { target: "home" })}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.back}
          </Link>
          <Button type="button" size="sm" variant="outline" onClick={toggleLang} className="rounded-full gap-1.5 text-xs">
            <Globe className="h-3.5 w-3.5" />
            {lang === "en" ? "Leer en Español" : "Read in English"}
          </Button>
        </div>

        {/* Hero */}
        <section className="space-y-5">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
            <Sparkles className="h-3.5 w-3.5 mr-1.5" />
            {t.badge}
          </Badge>
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">{t.title}</h1>
            <p className="text-lg text-muted-foreground font-medium">{t.subtitle} · Christopher Orea</p>
          </div>
          <p className="text-lg sm:text-xl leading-relaxed text-foreground/90 border-l-2 border-primary pl-4">
            {t.hook}
          </p>

          <Card className="bg-card/80 border-primary/25">
            <CardContent className="pt-6 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                {t.thesisLabel}
              </div>
              <p className="text-base font-medium leading-relaxed">{t.thesisText}</p>
              <div className="rounded-lg bg-secondary/60 px-4 py-3 font-mono text-xs sm:text-sm text-primary font-semibold">
                {t.chain}
              </div>
              <p className="text-xs text-muted-foreground">{t.chainNote}</p>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" className="rounded-full gap-2">
              <a href="/school/" onClick={() => trackEvent("book_to_school_click", { source: "book_hero" })}>
                <BookOpen className="h-4 w-4" />
                {t.ctaSchool}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full gap-2">
              <Link href="/focus/all" onClick={() => trackEvent("book_to_portfolio_click", { target: "focus_all" })}>
                <Compass className="h-4 w-4" />
                {t.ctaPortfolio}
              </Link>
            </Button>
          </div>
        </section>

        {/* Excerpt */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">{t.excerptTitle}</h2>
          <Card className="bg-card/60 border-white/10">
            <CardContent className="pt-6 space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {t.excerptParagraphs.map((p, idx) => (
                <p key={idx} className={idx === 0 ? "text-foreground/90 font-medium" : ""}>
                  {p}
                </p>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Two distinctions */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">{t.distinctionTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.distinctions.map((d) => (
              <Card key={d.title} className="bg-card/60 border-white/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                    {d.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground leading-relaxed">
                  {d.desc}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Parts roadmap */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            {t.partsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.parts.map((item) => (
              <Card key={item.part} className="bg-card/50 border-white/10">
                <CardContent className="pt-5 space-y-1">
                  <div className="text-xs font-mono font-bold uppercase text-primary">{item.part}</div>
                  <div className="font-semibold text-sm">{item.title}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="rounded-2xl border border-primary/25 bg-primary/5 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-bold text-base">
              {lang === "en" ? "Want to explore the technical evidence behind the book?" : "¿Quieres explorar la evidencia técnica detrás del libro?"}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {lang === "en"
                ? "Read the 6 production Case Studies, Mermaid diagrams, and book preview inside Comfort Reader."
                : "Lee los 6 Case Studies en producción, diagramas Mermaid y el adelanto del libro dentro de Comfort Reader."}
            </p>
          </div>
          <Button asChild className="rounded-full shrink-0 gap-2">
            <a href="/school/" onClick={() => trackEvent("book_to_school_click", { source: "book_footer" })}>
              /school/
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </section>
      </div>
    </main>
  );
}
