import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import "../ambient-background.css";
import "../nav-buttons.css";
import "../scroll-reveal.css";
import { initScrollReveal } from "../scroll-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MargAi — Build a stronger resume" },
      { name: "description", content: "Get AI resume reviews, a rewritten resume you can download, and career advice matched to your field and level." },
      { property: "og:title", content: "MargAi — Build a stronger resume" },
      { property: "og:description", content: "AI resume reviews, rewrites and career advice to land your dream job." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const FEATURES = [
  { to: "/career", icon: "📈", title: "Expert career advice", text: "Plan your next move with guidance matched to your field and level." },
  { to: "/resume", icon: "📄", title: "Resume optimization", text: "Fix wording, structure and keywords so recruiters read to the end." },
  { to: "/about", icon: "🏆", title: "Achieve your goal", text: "Track progress from first draft to signed offer." },
] as const;

function DeskIllustration() {
  return (
    <div className="relative hidden h-[560px] lg:block" aria-hidden="true">
      <div className="desk-blob absolute top-10 -right-16 h-[520px] w-[560px]" />
      <div className="desk-blob-2 absolute -right-24 -bottom-8 h-[300px] w-[230px] rounded-full" />
      <div className="desk-laptop absolute -top-2.5 -right-8 h-[190px] w-[300px] rounded-2xl" />
      <div className="absolute -top-2.5 right-[300px] w-[120px]">
        <div className="desk-leaves h-[70px] w-[120px]" />
        <div className="desk-pot mx-auto -mt-1.5 h-20 w-[84px]" />
      </div>
      <div className="desk-paper absolute top-[60px] right-[70px] h-[400px] w-[300px] rounded-md px-6 py-6">
        <h4 className="desk-paper-title">RESUME</h4>
        <small className="desk-paper-label">PROFILE</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <small className="desk-paper-label">EXPERIENCE</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <small className="desk-paper-label">EDUCATION</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <small className="desk-paper-label">SKILLS</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
      </div>
      <div className="desk-pen absolute top-[230px] right-[360px] h-[250px] w-3 rounded-lg" />
    </div>
  );
}


/* ---------- Hero helpers (animations only; no content changes) ---------- */

const HEADLINE_WORDS: { text: string; accent?: boolean }[] = [
  { text: "Build" },
  { text: "a" },
  { text: "Stronger" },
  { text: "Resume." },
  { text: "Grow", accent: true },
  { text: "Your" },
  { text: "Career." },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Writes scroll + pointer position to CSS variables on the hero for parallax. */
function useHeroParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    let sy = 0;
    let mx = 0;
    let my = 0;

    const write = () => {
      frame = 0;
      el.style.setProperty("--sy", String(sy));
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };
    const onScroll = () => {
      sy = Math.min(window.scrollY, 800);
      schedule();
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      schedule();
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
      schedule();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}

/** Decorative background: gradient drift, glows and floating shapes. */
function HeroBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <div className="hero-aurora" />
      <div className="hero-px-1 hero-glow-wrap hero-glow-a">
        <div className="hero-glow" />
      </div>
      <div className="hero-px-1 hero-glow-wrap hero-glow-b">
        <div className="hero-glow hero-glow-alt" />
      </div>

      <div className="hero-px-2 hero-floater top-[12%] left-[3%] hidden md:block">
        <div className="hero-float hero-shape-ring size-16" style={{ animationDuration: "9s" }} />
      </div>
      <div className="hero-px-3 hero-floater top-[9%] right-[6%]">
        <div className="hero-float hero-shape-orb size-10 md:size-14" style={{ animationDuration: "7s", animationDelay: "-2s" }} />
      </div>
      <div className="hero-px-2 hero-floater bottom-[10%] left-[44%] hidden lg:block">
        <div className="hero-float hero-shape-square size-12" style={{ animationDuration: "10s", animationDelay: "-4s" }} />
      </div>
      <div className="hero-px-3 hero-floater bottom-[16%] left-[2%] hidden md:block">
        <div className="hero-float hero-shape-orb size-5" style={{ animationDuration: "6s", animationDelay: "-1s" }} />
      </div>
      <div className="hero-px-1 hero-floater top-[38%] left-[49%] hidden lg:block">
        <div className="hero-float hero-shape-ring size-7" style={{ animationDuration: "8s", animationDelay: "-3s" }} />
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  useHeroParallax(ref);

  return (
    <section ref={ref} className="bg-hero hero-root relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="wrap relative z-10 grid items-center gap-8 py-12 lg:min-h-[600px] lg:grid-cols-[1.1fr_1fr] lg:py-0">
        <div>
          <h1 className="text-[clamp(40px,5.6vw,72px)] leading-[1.08] font-extrabold tracking-[-1.5px]">
            {HEADLINE_WORDS.map((w, i) => (
              <span key={i}>
                <span className="hero-word-mask">
                  <span className={w.accent ? "hero-word hero-grow text-primary" : "hero-word"} style={delay(150 + i * 90)}>
                    {w.text}
                  </span>
                </span>
                {i < HEADLINE_WORDS.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="hero-rise mt-6 mb-8 max-w-[560px] text-[22px] text-muted-foreground" style={delay(900)}>
            Get expert guidance, personalized resume reviews, and career advice to land your dream job.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="hero-rise" style={delay(1050)}>
              <Button asChild variant="hero" size="xl" className="hero-cta">
                <Link to="/resume">
                  Start Your Journey <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-rise" style={delay(1170)}>
              <Button asChild variant="heroOutline" size="xl" className="hero-cta-ghost">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="hero-px-3 hidden lg:block">
          <div className="hero-in-right" style={delay(500)}>
            <DeskIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
    useEffect(() => {
    return initScrollReveal({ hero: ".hero-root" });
  }, []);
  return (
    <div className="page-enter home-ambient">
    <div className="ambient-bg" aria-hidden="true">
  <span className="ambient-orb o1" />
  <span className="ambient-orb o2" />
  <span className="ambient-orb o3" />
  <i className="ambient-dot d1" />
  <i className="ambient-dot d2" />
  <i className="ambient-dot d3" />
  <i className="ambient-dot d4" />
</div>
      <Hero />

      <section className="bg-soft">
        <div className="wrap grid gap-5 py-9 md:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.title} to={f.to} className="group flex items-center gap-4">
              <div className="grid size-[54px] shrink-0 place-items-center rounded-2xl border border-border bg-card text-[26px] transition-transform group-hover:-translate-y-0.5">
                {f.icon}
              </div>
              <div>
                <h3 className="text-[19px] font-bold">{f.title}</h3>
                <p className="text-[15px] text-muted-foreground">{f.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-[70px]">
        <div className="wrap">
          <h2 className="mb-3 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight">Improve your resume in two steps</h2>
          <p className="mb-9 text-lg text-muted-foreground">Simple, fast and clear.</p>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ["Upload or paste your resume", "Our AI checks clarity, impact and how well it fits the role you want."],
              ["Apply the fixes", "See each suggestion, get a rewritten version and download it as PDF or text."],
            ].map(([title, text], i) => (
              <div key={title} className="flex gap-4 rounded-[18px] border border-border bg-card p-6">
                <b className="grid size-[42px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">{i + 1}</b>
                <div>
                  <h4 className="text-lg font-bold">{title}</h4>
                  <p className="text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-band px-5 py-[70px] text-center text-primary-foreground">
        <h2 className="mb-3 text-[clamp(26px,3.4vw,40px)] font-extrabold">Your next role starts with a better resume</h2>
        <p className="mx-auto mb-7 max-w-[640px] text-lg opacity-90">
          MargAi brings career advice and resume feedback together so you always know what to do next.
        </p>
        <Button asChild variant="heroInverse" size="xl">
          <Link to="/resume">
            Get started <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
