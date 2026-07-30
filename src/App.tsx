import { createContext, useContext, useState } from "react";
import BrainAnimation from "@site/src/components/BrainAnimation";
import KnowledgeCompilationAnimation from "@site/src/pages/_animations/KnowledgeCompilationAnimation";
import HowAnimation from "@site/src/pages/_animations/HowAnimation";
import IndexFeatureEtlAnimation from "@site/src/pages/_animations/IndexFeatureEtlAnimation";
import IndexFeatureHybridSearchAnimation from "@site/src/pages/_animations/IndexFeatureHybridSearchAnimation";
import IndexFeatureUnifiedAgentAnimation from "@site/src/pages/_animations/IndexFeatureUnifiedAgentAnimation";
import IndexHeroBgAnimation from "@site/src/pages/_animations/IndexHeroBgAnimation";
import IndexSolutionEquityInvestmentResearchAnimation from "@site/src/pages/_animations/IndexSolutionEquityInvestmentResearchAnimation";
import IndexSolutionLegalPrecedentAnalysisAnimation from "@site/src/pages/_animations/IndexSolutionLegalPrecedentAnalysisAnimation";
import IndexSolutionManufacturingMaintenanceSupportAnimation from "@site/src/pages/_animations/IndexSolutionManufacturingMaintenanceSupportAnimation";
import HomepageRightAnimation from "@site/src/pages/_animations/HomepageRight";
import RelationAnimation from "@site/src/pages/_animations/Relation";
import ThreadsBackground from "@site/src/components/ThreadsBackground";

// ragflow primary color (0, 190, 180) normalized to 0..1 for the shader.
const PRIMARY_COLOR: [number, number, number] = [0, 0.745, 0.706];

// Shares the left-edge mode with the ThreadsShowcase rendered through the
// ANIMATIONS array (which only accepts HTMLAttributes, not custom props).
const FixedLeftEdgeContext = createContext(true);

type Theme = "dark" | "light";

const ANIMATIONS: Array<{
  title: string;
  hint: string;
  height: string;
  width: string;
  Component: React.ComponentType<React.HTMLAttributes<HTMLDivElement>>;
}> = [
  {
    title: "BrainAnimation",
    hint: "CSS 3D rotating cube + 3 stacked cubes with compress/bounce",
    height: "h-96",
    width: "w-1/2",
    Component: BrainAnimation,
  },
  {
    title: "KnowledgeCompilationAnimation",
    hint: "Source icons -> hub -> branches -> output",
    height: "h-80",
    width: "w-full",
    Component: KnowledgeCompilationAnimation,
  },
  {
    title: "RelationAnimation",
    hint: "Relation (5 icon blocks + animated connectors)",
    height: "h-80",
    width: "w-1/2",
    Component: RelationAnimation,
  },
  {
    title: "HomepageRightAnimation",
    hint: "4 circle nodes (circle -> icon -> dot -> polyline -> label) + 2 orbiting rings with traveling dots",
    height: "h-80",
    width: "w-full",
    Component: HomepageRightAnimation,
  },
  {
    title: "HowAnimation",
    hint: "Document -> Page/Agent/Mind/Tree/Data -> Index -> AI agents (left-to-right flow)",
    height: "h-80",
    width: "w-full",
    Component: HowAnimation,
  },
  {
    title: "IndexFeatureEtlAnimation",
    hint: "ETL pipeline",
    height: "h-80",
    width: "w-1/2",
    Component: IndexFeatureEtlAnimation,
  },
  {
    title: "IndexFeatureHybridSearchAnimation",
    hint: "Vector + Full-text hybrid search",
    height: "h-80",
    width: "w-1/2",
    Component: IndexFeatureHybridSearchAnimation,
  },
  {
    title: "IndexFeatureUnifiedAgentAnimation",
    hint: "Unified agent",
    height: "h-80",
    width: "w-1/2",
    Component: IndexFeatureUnifiedAgentAnimation,
  },

  {
    title: "IndexSolutionEquityInvestmentResearchAnimation",
    hint: "Equity investment research",
    height: "h-80",
    width: "w-1/2",
    Component: IndexSolutionEquityInvestmentResearchAnimation,
  },
  {
    title: "IndexSolutionLegalPrecedentAnalysisAnimation",
    hint: "Legal precedent analysis",
    height: "h-80",
    width: "w-1/2",
    Component: IndexSolutionLegalPrecedentAnalysisAnimation,
  },
  {
    title: "IndexSolutionManufacturingMaintenanceSupportAnimation",
    hint: "Manufacturing maintenance support",
    height: "h-80",
    width: "w-1/2",
    Component: IndexSolutionManufacturingMaintenanceSupportAnimation,
  },
];

function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [fixedLeftEdge, setFixedLeftEdge] = useState(true);

  return (
    <FixedLeftEdgeContext.Provider value={fixedLeftEdge}>
      <div
        data-theme={theme}
        className="min-h-screen text-[rgb(var(--ragflow-text-standard))] transition-colors"
      >
        {/* Fixed page background: base color + flowing WebGL threads. */}
        <div className="fixed inset-0 -z-10 bg-[rgb(var(--ragflow-bg-standard))]">
          <ThreadsBackground
            color={PRIMARY_COLOR}
            amplitude={0.8}
            distance={0}
            fixedLeftEdge={fixedLeftEdge}
            className="absolute inset-0 size-full opacity-70"
          />
        </div>

        <header className="border-b border-[rgb(var(--ragflow-border-standard))] px-8 py-6 flex items-center justify-between sticky top-0 backdrop-blur bg-[rgb(var(--ragflow-bg-standard)/0.8)] z-10">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[rgb(var(--ragflow-text-standard))]">
              Ragflow SVG Animations
            </h1>
            <p className="text-sm text-[rgb(var(--ragflow-text-secondary))] mt-1">
              Test harness for{" "}
              <code className="px-1.5 py-0.5 rounded bg-[rgb(var(--ragflow-bg-surface))] font-mono text-xs">
                _animations/*
              </code>{" "}
              · {ANIMATIONS.length} components
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFixedLeftEdge((v) => !v)}
              className="px-4 py-2 rounded-lg border border-[rgb(var(--ragflow-border-component))] bg-[rgb(var(--ragflow-bg-surface))] text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Left edge: {fixedLeftEdge ? "fixed" : "flowing"}
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="px-4 py-2 rounded-lg border border-[rgb(var(--ragflow-border-component))] bg-[rgb(var(--ragflow-bg-surface))] text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Theme: {theme}
            </button>
          </div>
        </header>

        <main className="px-8 py-8 flex flex-col gap-10 max-w-[1400px] mx-auto">
          {ANIMATIONS.map(({ title, hint, height, width, Component }) => (
            <section key={title}>
              <div className="flex items-baseline gap-3 mb-3">
                <h2 className="text-lg font-semibold text-[rgb(var(--ragflow-text-standard))]">
                  {title}
                </h2>
                <span className="text-xs text-[rgb(var(--ragflow-text-secondary))]">
                  {hint}
                </span>
              </div>
              <div
                className={`relative ${width} ${height} rounded-xl overflow-hidden border border-[rgb(var(--ragflow-border-component))] bg-[rgb(var(--ragflow-bg-surface))]`}
              >
                <Component className="absolute inset-0 size-full" />
              </div>
            </section>
          ))}
        </main>

        <footer className="px-8 py-6 text-center text-xs text-[rgb(var(--ragflow-text-secondary))] border-t border-[rgb(var(--ragflow-border-standard))]">
          Vite + React + Tailwind v4 · ragflow animation testbed
        </footer>
      </div>
    </FixedLeftEdgeContext.Provider>
  );
}

export default App;
