"use client";

import { useEffect, useMemo, useState } from "react";
import { stops, kindLabel, type Stop, type StopKind } from "@/data/stops";
import StopDetail from "./StopDetail";

// Map geometry
const SPACING = 152;
const PAD_X = 130;
const TOP = 170; // y of the upper track
const BOTTOM = 330; // y of the lower track
const HEIGHT = 480;
// Which track each stop sits on, in order. The line bends at 45° between tracks.
const LEVELS = [0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1];

type Pt = { x: number; y: number };

function buildPath(points: Pt[]) {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dy = b.y - a.y;
    if (dy === 0) {
      d += ` L ${b.x} ${b.y}`;
    } else {
      const run = Math.abs(dy);
      const midX = a.x + (b.x - a.x - run) / 2;
      d += ` L ${midX} ${a.y} L ${midX + run} ${b.y} L ${b.x} ${b.y}`;
    }
  }
  return d;
}

function Shape({ kind, active }: { kind: StopKind; active: boolean }) {
  const ring = active ? "var(--accent)" : "var(--ink)";
  if (kind === "internship")
    return (
      <>
        <circle r={17} fill="var(--paper)" stroke={ring} strokeWidth={4.5} />
        <circle r={5} fill={ring} />
      </>
    );
  if (kind === "campus")
    return <rect x={-10} y={-10} width={20} height={20} transform="rotate(45)" fill="var(--paper)" stroke={ring} strokeWidth={4} />;
  return <circle r={8} fill={ring} stroke="var(--paper)" strokeWidth={3.5} />;
}

export default function TransitMap() {
  const [open, setOpen] = useState<Stop | null>(null);

  const { points, path, terminal, width } = useMemo(() => {
    const pts = stops.map((_, i) => ({
      x: PAD_X + i * SPACING,
      y: LEVELS[i % LEVELS.length] === 0 ? TOP : BOTTOM,
    }));
    const last = pts[pts.length - 1];
    const term = { x: last.x + SPACING, y: last.y };
    const start = { x: 20, y: pts[0].y };
    return {
      points: pts,
      terminal: term,
      path: buildPath([start, ...pts, term]),
      width: term.x + 150,
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="map-scroll">
        <svg
          className="map"
          viewBox={`0 0 ${width} ${HEIGHT}`}
          style={{ minWidth: width * 0.72 }}
          role="group"
          aria-label="Map of experiences and projects"
        >
          {/* shadow track + line */}
          <path d={path} className="track-bed" />
          <path id="track-line" d={path} className="track" pathLength={1} />

          {/* little train */}
          <g className="train" aria-hidden>
            <rect x={-14} y={-4} width={28} height={8} rx={4} />
            <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
              <mpath href="#track-line" />
            </animateMotion>
          </g>

          {points.map((p, i) => {
            const s = stops[i];
            const up = p.y === TOP;
            const active = open?.id === s.id;
            return (
              <g key={s.id} transform={`translate(${p.x} ${p.y})`}>
              <g
                className="stop"
                style={{ animationDelay: `${0.35 + i * 0.09}s` }}
                role="button"
                tabIndex={0}
                aria-label={`${s.title}, ${s.role}`}
                onClick={() => setOpen(s)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(s))}
              >
                <circle r={34} fill="transparent" />
                <g className="shape">
                  <Shape kind={s.kind} active={active} />
                </g>
                {(() => {
                  const lines: [string, string][] = [
                    ["stop-kind", kindLabel[s.kind]],
                    [`stop-title ${s.kind}`, s.title],
                  ];
                  if (s.kind === "internship") lines.push(["stop-role", s.role.split("·")[0].trim()]);
                  const startY = up ? -50 - (lines.length - 1) * 24 : 58;
                  return lines.map(([cls, txt], j) => (
                    <text key={j} className={cls} y={startY + j * 24} textAnchor="middle">
                      {txt}
                    </text>
                  ));
                })()}
              </g>
              </g>
            );
          })}

          {/* terminal */}
          <g transform={`translate(${terminal.x} ${terminal.y})`}>
          <g
            className="stop terminal"
            role="button"
            tabIndex={0}
            aria-label="Next stop: contact"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            onKeyDown={(e) => e.key === "Enter" && document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <circle r={24} fill="var(--paper)" stroke="var(--ink)" strokeWidth={4.5} />
            <circle r={14} fill="none" stroke="var(--accent)" strokeWidth={3} strokeDasharray="3 4" className="spin" />
            <text className="stop-kind" y={62} textAnchor="middle">Next stop</text>
            <text className="stop-title" y={86} textAnchor="middle">Your team?</text>
          </g>
          </g>
        </svg>
      </div>

      <div className={`drawer-scrim ${open ? "show" : ""}`} onClick={() => setOpen(null)} />
      <aside className={`drawer ${open ? "show" : ""}`} aria-hidden={!open}>
        {open && (
          <>
            <button className="drawer-close" onClick={() => setOpen(null)} aria-label="Close">
              ×
            </button>
            <StopDetail stop={open} />
          </>
        )}
      </aside>
    </>
  );
}
