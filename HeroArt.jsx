import React from "react";

// Signature: faint circuit traces (e-waste) drifting toward a recovered-metal
// ingot glow on the right. Subtle, respects reduced-motion via CSS.
export default function HeroArt() {
  const traces = [];
  for (let i = 0; i < 9; i++) {
    const y = 40 + i * 42;
    const d = `M -20 ${y} H ${120 + (i % 3) * 60} L ${160 + (i % 3) * 60} ${y + (i % 2 ? 34 : -34)} H ${360 + (i % 4) * 40} L ${400 + (i % 4) * 40} ${y} H 760`;
    traces.push(
      <path key={i} d={d} fill="none" stroke="url(#trace)" strokeWidth="1.4"
        strokeLinecap="round" opacity={0.5 - i * 0.02}
        style={{ strokeDasharray: 8, animation: `flow ${7 + i}s linear infinite` }} />
    );
  }
  const nodes = [];
  for (let i = 0; i < 9; i++) {
    const y = 40 + i * 42;
    nodes.push(<circle key={i} cx={760} cy={y} r="3.2" fill="var(--leaf-300)" opacity="0.8" />);
  }
  return (
    <svg viewBox="0 0 820 420" preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
        opacity: 0.9 }} aria-hidden="true">
      <defs>
        <linearGradient id="trace" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3E8C66" stopOpacity="0.15" />
          <stop offset="0.7" stopColor="#6FCF97" stopOpacity="0.55" />
          <stop offset="1" stopColor="#D9B23B" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="ingot" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#E0945A" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#C8742E" stopOpacity="0.5" />
          <stop offset="1" stopColor="#C8742E" stopOpacity="0" />
        </radialGradient>
      </defs>
      {traces}
      {nodes}
      {/* recovered-metal ingot glow */}
      <ellipse cx="775" cy="210" rx="120" ry="180" fill="url(#ingot)" />
      <g transform="translate(735,182) rotate(-8)">
        <path d="M0 18 L70 0 L96 14 L26 32 Z" fill="#E0945A" opacity="0.95" />
        <path d="M0 18 L26 32 L26 56 L0 42 Z" fill="#C8742E" opacity="0.95" />
        <path d="M26 32 L96 14 L96 38 L26 56 Z" fill="#A85B22" opacity="0.95" />
      </g>
      <style>{`
        @keyframes flow { to { stroke-dashoffset: -160; } }
      `}</style>
    </svg>
  );
}
