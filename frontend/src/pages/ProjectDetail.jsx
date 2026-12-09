import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { getReadme } from "../data/readmes";
import { getWriteup } from "../data/writeups";
import Demo from "./project-detail/Demo";
import Readme from "./project-detail/Readme";
import { useTheme } from "../hooks/useTheme";
import { trackProject } from "../utils/track";
import { GithubIcon, LinkButton, LiveIcon, Tags, TopBar } from "./project-detail/parts";

// The demo-video section is switched off for now. All the code (Demo.jsx, the `demo` field in
// projects.js) is kept — set this to true to bring it back for every project.
const SHOW_DEMO_VIDEO = false;

// First child of a content block sits flush under its heading.
const flush = "mt-3 [&>:first-child]:mt-0";

function Section({ label, title, children }) {
  return (
    <section className="mx-auto mt-8 max-w-3xl border-t border-cream-line px-6 pt-5 dark:border-white/10">
      <div className="font-mono text-[11px] tracking-[0.2em] text-gold-deep dark:text-gold">{label}</div>
      <h2 className="mt-2 font-warm-display text-xl font-medium text-warm-ink md:text-2xl dark:text-cream">{title}</h2>
      {children}
    </section>
  );
}

// Architecture diagrams live in /public/architecture as <slug>-light.png and <slug>-dark.png.
// Only the slugs listed here have one; the dark variant is optional (the light one is reused).
const diagrams = {
  "portfolio-intelligence-platform": { alt: "Serverless pipeline: scheduled Lambdas, Gmail and Gemini, DynamoDB, API Gateway and the dashboard", darkVariant: true },
  "io-workload-classifier": { alt: "Architecture of the autonomous storage control plane: telemetry, streaming backbone, ML inference, control plane, actuation and serving", darkVariant: true, zoom: true },
  "illiquid-bond-valuation": { alt: "Bond valuation pipeline: inputs, price-to-spread conversion, comparable-trade baseline, quantile models, conformal calibration, confidence flags, outputs and evaluation", darkVariant: true, zoom: true },
  "drone-security-agent": { alt: "Drone security pipeline: inputs, perception, rule engine, SQLite storage, query layer, agent and interfaces", darkVariant: true, zoom: true },
  "data-analyst-agent": { alt: "File-aware analysis and code execution flow", darkVariant: true },
  "virtual-teaching-assistant": { alt: "Course question answering flow", darkVariant: true },
};

function Architecture({ slug }) {
  const d = diagrams[slug];
  const base = `/architecture/${slug}`;

  // Large diagrams opt in with `zoom: true`: click to open the full-size image in a new tab.
  if (d.zoom) {
    const frame = (src, cls) => (
      <a href={src} target="_blank" rel="noreferrer" title="Open full size" className={`cursor-zoom-in ${cls}`}>
        <img src={src} alt={d.alt} className="mx-auto block max-h-[720px] w-auto max-w-full" />
      </a>
    );
    return (
      <>
        <div className={`mt-4 overflow-hidden rounded-xl border border-cream-line bg-white dark:border-white/10 ${d.darkVariant ? "dark:bg-[#171717]" : ""}`}>
          {frame(`${base}-light.png`, d.darkVariant ? "block dark:hidden" : "block")}
          {d.darkVariant && frame(`${base}-dark.png`, "hidden dark:block")}
        </div>
        <p className="mt-2 font-mono text-[11px] tracking-[0.15em] text-warm-ink-soft dark:text-cream/60">CLICK THE DIAGRAM TO OPEN IT FULL SIZE</p>
      </>
    );
  }

  return (
    <div className={`mt-4 overflow-hidden rounded-xl border border-cream-line bg-white dark:border-white/10 ${d.darkVariant ? "dark:bg-[#171717]" : ""}`}>
      <img
        src={`${base}-light.png`}
        alt={d.alt}
        className={`mx-auto block max-h-[620px] w-auto max-w-full ${d.darkVariant ? "dark:hidden" : ""} `}
      />
      {d.darkVariant && (
        <img src={`${base}-dark.png`} alt={d.alt} className="mx-auto hidden max-h-[620px] w-auto max-w-full dark:block" />
      )}
    </div>
  );
}

// One page for every project — only the data changes.
export default function ProjectDetail() {
  const { slug } = useParams();
  const [dark, toggleTheme] = useTheme();
  const p = projects.find((x) => x.slug === slug);

  useEffect(() => window.scrollTo(0, 0), [slug]);

  if (!p) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-cream">
        <p className="font-warm-display text-2xl text-warm-ink">Project not found.</p>
        <Link to="/" className="font-mono text-[11px] tracking-[0.15em] text-gold-deep">← BACK HOME</Link>
      </main>
    );
  }

  const w = getWriteup(slug);

  // Architecture comes first, then everything else follows. Sections are numbered automatically; a section is skipped when its content is null/empty.
  const sections = [
    {
      key: "architecture", label: "ARCHITECTURE", title: "How it fits together", show: !!diagrams[slug],
      body: <Architecture slug={slug} />,
    },
    {
      key: "about", label: "OVERVIEW", title: "About the project", show: !!w.about,
      body: (
        <div className={`${flush} [&_p]:text-lg [&_p]:leading-relaxed md:[&_p]:text-xl`}>
          <Readme source={w.about} />
        </div>
      ),
    },
    {
      key: "how", label: "HOW IT WORKS", title: "The closed loop", show: !!w.how,
      body: <div className={flush}><Readme source={w.how} /></div>,
    },
    {
      key: "responsibilities", label: "WHAT I DID", title: "What I did", show: !!w.responsibilities,
      body: <div className={flush}><Readme source={w.responsibilities} /></div>,
    },
    {
      key: "decisions", label: "DESIGN DECISIONS", title: "Why it is built this way", show: !!w.decisions,
      body: <div className={flush}><Readme source={w.decisions} /></div>,
    },
    {
      key: "learning", label: "WHAT I LEARNT", title: "What I learnt", show: !!w.learning,
      body: <div className={flush}><Readme source={w.learning} /></div>,
    },
    {
      key: "demo", label: "DEMO", title: "See it in action", show: SHOW_DEMO_VIDEO && !p.hideDemo,
      body: <Demo url={p.demo} title={p.title} />,
    },
    {
      key: "readme", label: "README", title: "README.md", show: true,
      body: (
        <div className="mt-4 rounded-xl border border-cream-line bg-white/50 p-5 dark:border-white/10 dark:bg-warm-ink md:p-7 [&>:first-child]:mt-0">
          <Readme source={getReadme(slug)} />
        </div>
      ),
    },
  ].filter((x) => x.show);

  return (
    <main className={`${dark ? "dark" : ""} min-h-screen bg-cream pb-14 text-warm-ink dark:bg-navy-deep dark:text-cream`}>
      <TopBar dark={dark} onToggle={toggleTheme} />

      <header className="mx-auto max-w-3xl px-6 pt-8 md:pt-12">
        <div className="font-mono text-[11px] tracking-[0.2em] text-gold-deep dark:text-gold">{p.id} — {p.category.toUpperCase()}</div>
        <h1 className="mt-3 font-warm-display text-3xl tracking-tight text-warm-ink md:text-5xl dark:text-cream">{p.title}</h1>
        <p className="mt-3 max-w-xl font-warm-serif text-lg font-light text-warm-ink-soft md:text-xl dark:text-cream/70">{p.description}</p>
        <Tags items={p.stack} className="mt-4" />
        <div className="mt-4 flex flex-wrap gap-3">
          <LinkButton href={p.github} onTrack={() => trackProject(slug, "github")} icon={<GithubIcon />} primary>GITHUB</LinkButton>
          {p.liveReload ? (
            <LinkButton onClick={() => window.location.reload()} onTrack={() => trackProject(slug, "live")} icon={<LiveIcon />}>LIVE DEMO</LinkButton>
          ) : (
            <LinkButton href={p.live} onTrack={() => trackProject(slug, "live")} icon={<LiveIcon />}>LIVE DEMO</LinkButton>
          )}
        </div>
      </header>

      {sections.map((sec, i) => (
        <Section key={sec.key} label={`${String(i + 1).padStart(2, "0")} — ${sec.label}`} title={sec.title}>
          {sec.body}
        </Section>
      ))}
    </main>
  );
}
