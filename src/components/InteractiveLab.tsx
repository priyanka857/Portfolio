import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, RotateCcw, Terminal } from "lucide-react";
import { MINI_PROJECTS } from "../data/portfolioData";
import { GeometricDivider } from "./GeometricMarks";
import ScrambleEyebrow from "./ScrambleEyebrow";

type LabTabId = "mern" | "cpp";

interface LabSnippet {
  readonly id: LabTabId;
  readonly label: string;
  readonly file: string;
  readonly badge: string;
  readonly lines: readonly string[];
  readonly output: readonly string[];
}

const SNIPPETS: Record<LabTabId, LabSnippet> = {
  mern: {
    id: "mern",
    label: "MERN API Architecture",
    file: "api/routes/bookings.ts",
    badge: "Express • MongoDB",
    lines: [
      "router.post('/bookings', verifyJwt, async (req, res) => {",
      "  const { carId, dates } = req.body;",
      "  const car = await Vehicle.findById(carId);",
      "  if (!car?.isAvailable) {",
      "    return res.status(409).json({ msg: 'Slot occupied' });",
      "  }",
      "  const doc = await Booking.create({ user: req.uid, carId, dates });",
      "  return res.status(201).json({ id: doc._id, state: 'confirmed' });",
      "});",
    ],
    output: [
      "$ POST /api/bookings  [Bearer token]",
      "✓ JWT verified (role: customer)",
      "✓ MongoDB lookup: car_204 available",
      "✓ Booking document committed",
      "HTTP 201 -> { id: 'bk_9f3c', state: 'confirmed' }",
    ],
  },
  cpp: {
    id: "cpp",
    label: "C++ Mentor Logic (Cybernaut Ed Tech)",
    file: "lessons/polymorphism_debug.cpp",
    badge: "C++17 • OOP",
    lines: [
      "class Shape {",
      "public:",
      "  virtual double area() const = 0;",
      "  virtual ~Shape() = default; // safe cleanup",
      "};",
      "class Circle : public Shape {",
      "  double r;",
      "public:",
      "  explicit Circle(double v) : r(v) {}",
      "  double area() const override { return 3.14159 * r * r; }",
      "};",
    ],
    output: [
      "$ g++ -std=c++17 lessons/polymorphism_debug.cpp -o demo",
      "✓ Zero warnings, zero memory leaks",
      "$ ./demo",
      "Circle(5.0).area() => 78.5398",
      "Tip: always declare base destructors virtual.",
    ],
  },
};

export default function InteractiveLab() {
  const [tab, setTab] = useState<LabTabId>("mern");
  const [running, setRunning] = useState(false);
  const [shown, setShown] = useState(SNIPPETS.mern.output.length);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  useEffect(() => () => clear(), []);

  const execute = (target: LabTabId) => {
    clear();
    const out = SNIPPETS[target].output;
    setRunning(true);
    setShown(0);
    out.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setShown(idx + 1);
        if (idx === out.length - 1) setRunning(false);
      }, 160 * (idx + 1));
      timers.current.push(id);
    });
  };

  const switchTab = (next: LabTabId) => {
    setTab(next);
    execute(next);
  };

  const active = SNIPPETS[tab];

  return (
    <section id="lab" className="px-6 sm:px-9 lg:px-12 py-12">
      <GeometricDivider className="mb-12" />

      <div className="mb-8 velocity-skew will-change-transform">
        <ScrambleEyebrow text="02 / INTERACTIVE PLAYGROUND" />
        <h2 className="font-serif font-semibold text-[clamp(2rem,3.4vw,3rem)] leading-[1.04] tracking-[-0.03em] text-forest">
          Live <em className="italic font-normal text-coralDeep">MERN &amp; C++</em> Sandbox
        </h2>
      </div>

      {/* Interactive Tabbed Terminal Card with Luminous Border Beam */}
      <div className="border-beam-card rounded-2xl border border-forest/20 bg-forestDeep text-cream shadow-[0_24px_60px_-28px_rgba(27,46,36,0.55)]">
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-t-2xl border-b border-cream/15 bg-forest/70 px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {(Object.values(SNIPPETS) as LabSnippet[]).map((item) => {
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] sm:text-[10.5px] transition-colors ${
                    isActive
                      ? "bg-coral text-coralInk font-semibold"
                      : "border border-cream/20 text-cream/80 hover:border-coral hover:text-cream"
                  }`}
                >
                  <Terminal size={12} aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => execute(tab)}
            disabled={running}
            data-cursor="RUN ↗"
            className="inline-flex items-center gap-1.5 rounded-full border border-coral/60 bg-coral/15 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-coral hover:bg-coral hover:text-coralInk transition-colors disabled:opacity-60"
          >
            {running ? (
              <RotateCcw size={12} className="animate-spin" aria-hidden="true" />
            ) : (
              <Play size={12} aria-hidden="true" />
            )}
            {running ? "Running" : "Run"}
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="p-5 sm:p-6 space-y-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10.5px] text-cream/65">
                <span>{active.file}</span>
                <span className="text-coral">{active.badge}</span>
              </div>
              <pre className="overflow-x-auto font-mono text-[12px] leading-[1.7] text-cream/95">
                <code>
                  {active.lines.map((line, i) => (
                    <div key={i} className="flex gap-3.5">
                      <span className="select-none w-4 text-right text-cream/35 tabular-nums">
                        {i + 1}
                      </span>
                      <span>{line}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            <div className="rounded-xl border border-cream/10 bg-[#14221B] p-4 font-mono text-[11.5px] leading-relaxed space-y-1.5">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-cream/55 mb-2">
                Simulated Output
              </span>
              {active.output.slice(0, shown).map((out, i) => (
                <p
                  key={`${tab}-out-${i}`}
                  className={
                    out.startsWith("HTTP") || out.startsWith("Circle")
                      ? "text-coral font-medium"
                      : out.startsWith("✓")
                      ? "text-cream"
                      : "text-cream/75"
                  }
                >
                  {out}
                </p>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 06 Mini Experiments — Always opacity-100 hover-preview rows */}
      <div className="mt-12 opacity-100">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest">
            06 Mini Experiments
          </h3>
          <span className="font-mono text-[10.5px] text-forestMuted">
            Hosted on Render free tier (~30s first load)
          </span>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline opacity-100">
          {MINI_PROJECTS.map((item) => (
            <a
              key={item.index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group opacity-100 flex items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-xl hover:bg-alabaster hover:px-4 transition-all duration-200"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="font-mono text-xs font-semibold text-coralDeep">
                  {item.index}
                </span>
                <span className="font-sans text-[15.5px] font-semibold text-forest truncate group-hover:text-forestDeep">
                  {item.title}
                </span>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted">
                  {item.type}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-cream border border-hairline px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-forest group-hover:bg-coral group-hover:border-coral group-hover:text-coralInk transition-colors">
                  Launch <ArrowUpRight size={12} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
