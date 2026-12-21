import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Award, BookOpen, Briefcase, GraduationCap, Play, RotateCcw, Terminal } from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  MINI_PROJECTS,
  TECH_STACK,
} from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

const SANDBOX_TABS = {
  mern: {
    id: "mern",
    label: "MERN Stack Architecture",
    file: "server/routes/bookings.js",
    lang: "Express • MongoDB • REST",
    code: [
      "router.post('/api/bookings', authGuard, async (req, res) => {",
      "  const { vehicleId, pickupDate, returnDate } = req.body;",
      "  const vehicle = await Vehicle.findById(vehicleId);",
      "  if (!vehicle?.available) {",
      "    return res.status(409).json({ error: 'Vehicle unavailable' });",
      "  }",
      "  const booking = await Booking.create({",
      "    user: req.user.id,",
      "    vehicle: vehicle._id,",
      "    pickupDate, returnDate, status: 'confirmed'",
      "  });",
      "  return res.status(201).json({ id: booking._id, status: booking.status });",
      "});",
    ],
    output: [
      "$ curl -X POST /api/bookings -H 'Authorization: Bearer ***'",
      "> [authGuard] Token verified -> role: customer",
      "> [MongoDB] Vehicle lookup completed (available: true)",
      "> [MongoDB] Booking document inserted (status: confirmed)",
      "HTTP 201 Created — Response: { id: 'bk_84f1a2', status: 'confirmed' }",
    ],
  },
  cpp: {
    id: "cpp",
    label: "C++ Mentor Logic",
    file: "lessons/oop_polymorphism.cpp",
    lang: "C++17 • OOP • Debugging",
    code: [
      "#include <iostream>",
      "#include <memory>",
      "using namespace std;",
      "",
      "class Shape {",
      "public:",
      "  virtual double area() const = 0;",
      "  virtual ~Shape() = default;",
      "};",
      "class Circle : public Shape {",
      "  double r;",
      "public:",
      "  explicit Circle(double radius) : r(radius) {}",
      "  double area() const override { return 3.14159 * r * r; }",
      "};",
      "int main() {",
      "  unique_ptr<Shape> s = make_unique<Circle>(5.0);",
      "  cout << \"Area = \" << s->area() << endl;",
      "}",
    ],
    output: [
      "$ g++ -std=c++17 lessons/oop_polymorphism.cpp -o lesson",
      "> Compiled cleanly (0 warnings, 0 errors)",
      "$ ./lesson",
      "Area = 78.5398",
      "> Note: virtual destructor ensures safe cleanup via base pointer.",
    ],
  },
};

function InteractiveSandbox() {
  const [tab, setTab] = useState("mern");
  const [running, setRunning] = useState(false);
  const [visibleLines, setVisibleLines] = useState(SANDBOX_TABS.mern.output.length);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runPreview = (targetTab = tab) => {
    clearTimers();
    const lines = SANDBOX_TABS[targetTab].output;
    setRunning(true);
    setVisibleLines(0);
    lines.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setVisibleLines(idx + 1);
        if (idx === lines.length - 1) setRunning(false);
      }, 170 * (idx + 1));
      timersRef.current.push(id);
    });
  };

  const switchTab = (next) => {
    setTab(next);
    runPreview(next);
  };

  const active = SANDBOX_TABS[tab];

  return (
    <SpotlightCard className="rounded-3xl overflow-hidden shadow-[0_24px_70px_-28px_rgba(0,0,0,0.85)]">
      {/* Terminal Tab Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 sm:px-6 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {Object.values(SANDBOX_TABS).map((item) => {
            const isActive = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                data-cursor="SWITCH"
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "bg-sky-400 text-[#040406] font-semibold"
                    : "border border-white/10 bg-white/[0.02] text-muted hover:text-[#F4F5FA] hover:border-sky-400/40"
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
          onClick={() => runPreview(tab)}
          disabled={running}
          data-cursor="RUN"
          className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/10 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sky-300 hover:bg-sky-400 hover:text-[#040406] transition-colors disabled:opacity-60"
        >
          {running ? (
            <RotateCcw size={12} className="animate-spin" aria-hidden="true" />
          ) : (
            <Play size={12} aria-hidden="true" />
          )}
          {running ? "Running..." : "Run Preview"}
        </button>
      </div>

      {/* Split Code + Simulated Output */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        <div className="lg:col-span-7 bg-[#06070D]/80 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[10.5px] text-muted">
            <span>{active.file}</span>
            <span className="text-sky-400">{active.lang}</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[12px] sm:text-[12.5px] leading-[1.7] text-[#E4E7F2]">
            <code>
              {active.code.map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="select-none w-5 text-right text-white/25 tabular-nums">
                    {i + 1}
                  </span>
                  <span>{line || " "}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        <div className="lg:col-span-5 bg-[#040406]/90 p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-400 mb-4">
              Simulated Output
            </p>
            <div className="space-y-2.5 font-mono text-[12px] leading-relaxed">
              {active.output.slice(0, visibleLines).map((out, i) => (
                <p
                  key={`${tab}-${i}`}
                  className={
                    out.startsWith("$")
                      ? "text-[#F4F5FA]"
                      : out.startsWith("HTTP") || out.startsWith("Area")
                      ? "text-sky-300 font-medium"
                      : "text-muted"
                  }
                >
                  {out}
                </p>
              ))}
              {running && (
                <span className="inline-block h-3.5 w-2 bg-sky-400 animate-pulse" aria-hidden="true" />
              )}
            </div>
          </div>
          <p className="mt-6 pt-4 border-t border-white/10 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Client-side simulation &bull; Zero network calls
          </p>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function EditorialLedger() {
  return (
    <div className="relative z-10">
      {/* Interactive C++ & MERN Live Terminal Sandbox */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 md:py-24 border-b border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 mb-2">
              02 / Live Sandbox
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.3rem)] leading-[0.98] tracking-[-0.04em] text-[#F4F5FA]">
              Code &amp; System{" "}
              <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                Preview
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-muted">
            Toggle between production MERN API design and C++ OOP mentoring
            lessons with instant simulated execution.
          </p>
        </div>

        <InteractiveSandbox />
      </section>

      {/* Lab Archive — 06 Mini Experiments (Always opacity-100) */}
      <section className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 md:py-24 border-b border-white/10 opacity-100">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 mb-2">
              Lab Archive / 06 Mini Experiments
            </p>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-[#F4F5FA]">
              Quick Builds &amp; Web Utilities
            </h3>
          </div>
          <span className="font-mono text-[11px] text-muted">
            Hosted on Render free tier (~30s first load)
          </span>
        </div>

        <div className="space-y-3 opacity-100">
          {MINI_PROJECTS.map((item) => (
            <a
              key={item.index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LAUNCH ↗"
              aria-label={`Launch ${item.title} live demo`}
              className="group opacity-100 grid grid-cols-[44px_1fr_auto] md:grid-cols-[64px_1fr_160px_120px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl px-5 py-4 hover:border-sky-400/50 hover:bg-gradient-to-r hover:from-indigo-500/[0.14] hover:via-sky-400/[0.08] hover:to-transparent hover:shadow-[0_0_28px_-10px_rgba(56,189,248,0.5)] transition-all duration-300"
            >
              <span className="font-mono text-xs text-sky-400">{item.index}</span>
              <span className="font-display text-lg md:text-xl font-bold tracking-[-0.02em] text-[#F4F5FA] group-hover:translate-x-1.5 transition-transform duration-300">
                {item.title}
              </span>
              <span className="hidden md:inline font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {item.type}
              </span>
              <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#E4E7F2] group-hover:text-sky-400 transition-colors">
                Launch <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Spotlight Research Card */}
      <section
        id="research"
        className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 md:py-24 border-b border-white/10"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 mb-3">
          03 / Published Research
        </p>

        <div className="animated-aurora-border rounded-[28px] p-[1.5px] shadow-[0_24px_80px_-28px_rgba(56,189,248,0.42)]">
          <SpotlightCard className="rounded-[26.5px] bg-[#07080F]/95 p-7 md:p-12 overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-sky-200 mb-6">
                  <BookOpen size={13} aria-hidden="true" />
                  ISBN: 978-93-90084-81-4
                </div>

                <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.8vw,3.3rem)] leading-[1.06] tracking-[-0.035em] text-[#F4F5FA]">
                  DDoS Detection in IoT using{" "}
                  <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                    Deep Ensemble Learning
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.72] text-muted">
                  Published Deep Ensemble IoT Security Research uniting CNN
                  spatial feature extraction with LSTM sequential modeling for
                  automated network anomaly detection, accompanied by an
                  interactive Streamlit inference application.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://ddos-project-9ssg.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LIVE ↗"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#040406]"
                  >
                    Launch Detection App <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/priyanka857/DDos-Project"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="CODE ↗"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-sky-400/50 hover:text-sky-300 transition-colors"
                  >
                    View Repository <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5 font-mono text-[11.5px]">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Publication ID
                  </span>
                  <span className="text-sky-400 font-medium">
                    ISBN 978-93-90084-81-4
                  </span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Ensemble
                  </span>
                  <span className="text-[#F4F5FA]">CNN + LSTM Pipeline</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Author
                  </span>
                  <span className="text-[#F4F5FA]">{IDENTITY.name}</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Experience, Education, Tech Stack & Credentials (always opacity-100) */}
      <section
        id="experience"
        className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 md:py-24 border-b border-white/10 opacity-100"
      >
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 mb-3">
            04 / Journey &amp; Stack
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.98] tracking-[-0.04em] text-[#F4F5FA]">
            Experience &amp;{" "}
            <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              Credentials
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {EXPERIENCE.map((exp) => (
            <SpotlightCard key={exp.index} className="lg:col-span-6 rounded-3xl p-7 md:p-8">
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-sky-400">
                    <Briefcase size={13} aria-hidden="true" /> Experience
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sky-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                    {exp.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.025em] text-[#F4F5FA]">
                  {exp.role}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {exp.org}
                </p>

                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-[#E4E7F2]">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}

          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {EDUCATION.map((edu) => (
              <SpotlightCard key={edu.index} className="rounded-2xl p-6">
                <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-300 mb-2">
                      <GraduationCap size={13} aria-hidden="true" /> Education
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-bold text-[#F4F5FA]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                  </div>
                  <span className="font-mono text-[11px] text-sky-400 whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {TECH_STACK.map((group) => (
            <SpotlightCard key={group.index} className="rounded-2xl p-6">
              <div className="relative z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-400">
                  {group.index}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F4F5FA] mb-4">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-[#E4E7F2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CREDENTIALS.map((cred) => (
            <SpotlightCard key={cred.index} className="rounded-2xl p-6">
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-400">
                    <Award size={13} aria-hidden="true" /> {cred.kind}
                  </span>
                  <span className="font-mono text-[10px] text-muted">{cred.index}</span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-[#F4F5FA]">
                  {cred.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{cred.issuer}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
