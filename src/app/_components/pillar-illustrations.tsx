import type { JSX, ReactNode } from "react";

export interface PillarIllustrationProps {
  className?: string;
}

interface PillarSvgProps extends PillarIllustrationProps {
  testId: string;
  children: ReactNode;
}

const HAIRLINE = "stroke-slate-400/40 dark:stroke-zinc-500/40";
const PANEL = "fill-white/85 dark:fill-zinc-900/80 stroke-slate-700/45 dark:stroke-zinc-200/35";
const TEXT_LINE = "stroke-slate-500/40 dark:stroke-zinc-400/35";
const LABEL = "fill-slate-700 dark:fill-zinc-200 font-mono";

function PillarSvg({ testId, className, children }: PillarSvgProps): JSX.Element {
  const base = "pointer-events-none select-none";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid={testId}
      className={className ? `${base} ${className}` : base}
    >
      {children}
    </svg>
  );
}

/** Kotlin code, an Android device with Compose UI blocks, and a CameraX lens joined by coroutine flows. */
export function AndroidPillarIllustration({ className }: PillarIllustrationProps): JSX.Element {
  return (
    <PillarSvg testId="illustration-pillar-android" className={className}>
      {/* Coroutine flows */}
      <g className="stroke-cyan-600/50 dark:stroke-cyan-400/50" strokeWidth="1.1" strokeDasharray="3 3" strokeLinecap="round">
        <path d="M92 52C102 52 102 44 114 44" />
        <path d="M92 66C102 66 102 78 114 78" />
        <path d="M166 60H200" />
      </g>

      {/* Kotlin source panel */}
      <rect x="16" y="30" width="76" height="60" rx="6" className={PANEL} strokeWidth="1.2" />
      <text x="23" y="44" fontSize="8" className="fill-cyan-700 dark:fill-cyan-300 font-mono">
        @Composable
      </text>
      <text x="23" y="56" fontSize="8" className={LABEL}>
        fun App()
      </text>
      <g className={TEXT_LINE} strokeWidth="1.4" strokeLinecap="round">
        <line x1="29" y1="65" x2="72" y2="65" />
        <line x1="29" y1="73" x2="60" y2="73" />
        <line x1="23" y1="81" x2="34" y2="81" />
      </g>

      {/* Android device */}
      <g className="illus-float">
        <rect x="114" y="8" width="52" height="104" rx="9" className={PANEL} strokeWidth="1.4" />
        <circle cx="140" cy="15" r="1.6" className="fill-slate-400/70 dark:fill-zinc-400/70" />
        <g className="stroke-emerald-600/80 dark:stroke-emerald-400/80" strokeWidth="1.3" strokeLinecap="round">
          <line x1="132" y1="28" x2="129" y2="23" />
          <line x1="148" y1="28" x2="151" y2="23" />
        </g>
        <path d="M126 41A14 14 0 0 1 154 41Z" className="fill-emerald-500/80 dark:fill-emerald-400/80" />
        <circle cx="134" cy="35.5" r="1.5" className="fill-white dark:fill-zinc-900" />
        <circle cx="146" cy="35.5" r="1.5" className="fill-white dark:fill-zinc-900" />
        <rect x="121" y="50" width="38" height="16" rx="3" className="fill-cyan-500/15 stroke-cyan-600/50 dark:stroke-cyan-400/50" strokeWidth="0.9" />
        <rect x="121" y="71" width="17" height="17" rx="3" className="fill-blue-500/15 stroke-blue-600/45 dark:stroke-blue-400/50" strokeWidth="0.9" />
        <rect x="142" y="71" width="17" height="17" rx="3" className="fill-blue-500/15 stroke-blue-600/45 dark:stroke-blue-400/50" strokeWidth="0.9" />
        <rect x="121" y="94" width="38" height="9" rx="4.5" className="fill-cyan-600/75 dark:fill-cyan-400/75" />
      </g>

      {/* CameraX lens */}
      <rect x="200" y="36" width="64" height="48" rx="8" className={PANEL} strokeWidth="1.2" />
      <path d="M216 36L220 29H236L240 36" className={PANEL} strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="232" cy="60" r="16" className="fill-cyan-500/10 stroke-cyan-600/60 dark:stroke-cyan-400/60" strokeWidth="1.3" />
      <g className="illus-breathe">
        <circle cx="232" cy="60" r="8" className="fill-blue-500/25 stroke-blue-600/60 dark:stroke-blue-400/60" strokeWidth="1.1" />
      </g>
      <circle cx="256" cy="44" r="2" className="fill-emerald-500/85 dark:fill-emerald-400/85" />
    </PillarSvg>
  );
}

/** Responsive browser and phone layouts with a component atom and a TypeScript tile. */
export function WebPillarIllustration({ className }: PillarIllustrationProps): JSX.Element {
  return (
    <PillarSvg testId="illustration-pillar-web" className={className}>
      <line x1="14" y1="108" x2="266" y2="108" className={HAIRLINE} strokeWidth="0.9" />

      {/* TypeScript tile */}
      <g className="illus-float-slow">
        <rect x="18" y="42" width="34" height="34" rx="6" className="fill-indigo-500/15 stroke-indigo-600/60 dark:stroke-indigo-400/60" strokeWidth="1.2" />
        <text x="35" y="64" fontSize="13" fontWeight="700" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono">
          TS
        </text>
      </g>

      {/* Browser window */}
      <rect x="66" y="12" width="126" height="96" rx="7" className={PANEL} strokeWidth="1.3" />
      <line x1="66" y1="28" x2="192" y2="28" className={HAIRLINE} strokeWidth="0.9" />
      <g className="fill-slate-400/60 dark:fill-zinc-400/60">
        <circle cx="75" cy="20" r="2" />
        <circle cx="82" cy="20" r="2" />
        <circle cx="89" cy="20" r="2" />
      </g>
      <rect x="98" y="16.5" width="84" height="7" rx="3.5" className="fill-slate-400/20 dark:fill-zinc-400/15" />
      <rect x="75" y="36" width="108" height="28" rx="4" className="fill-indigo-500/10 stroke-indigo-600/45 dark:stroke-indigo-400/50" strokeWidth="0.9" />
      <path
        d="M121 44L115 50L121 56M137 44L143 50L137 56M132 42L126 58"
        className="stroke-violet-600/80 dark:stroke-violet-400/85"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="fill-violet-500/10 stroke-violet-600/40 dark:stroke-violet-400/45" strokeWidth="0.9">
        <rect x="75" y="71" width="32" height="28" rx="3" />
        <rect x="113" y="71" width="32" height="28" rx="3" />
        <rect x="151" y="71" width="32" height="28" rx="3" />
      </g>

      {/* React-style component atom */}
      <g className="illus-tilt">
        <g className="stroke-cyan-600/75 dark:stroke-cyan-400/80" strokeWidth="1.2">
          <ellipse cx="236" cy="36" rx="22" ry="8.5" />
          <ellipse cx="236" cy="36" rx="22" ry="8.5" transform="rotate(60 236 36)" />
          <ellipse cx="236" cy="36" rx="22" ry="8.5" transform="rotate(120 236 36)" />
        </g>
        <circle cx="236" cy="36" r="3.4" className="fill-cyan-600/85 dark:fill-cyan-400/90" />
      </g>

      {/* Installed PWA on a phone */}
      <g className="illus-float">
        <rect x="204" y="64" width="26" height="44" rx="5" className={PANEL} strokeWidth="1.3" />
        <rect x="209" y="71" width="16" height="11" rx="2" className="fill-indigo-500/15 stroke-indigo-600/45 dark:stroke-indigo-400/50" strokeWidth="0.8" />
        <g className={TEXT_LINE} strokeWidth="1.2" strokeLinecap="round">
          <line x1="209" y1="89" x2="225" y2="89" />
          <line x1="209" y1="95" x2="219" y2="95" />
        </g>
      </g>
    </PillarSvg>
  );
}

interface ModuleCubeProps {
  x: number;
  y: number;
}

function ModuleCube({ x, y }: ModuleCubeProps): JSX.Element {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className="stroke-amber-700/60 dark:stroke-amber-300/60"
      strokeWidth="1.1"
      strokeLinejoin="round"
    >
      <polygon points="0,-20 20,-10 0,0 -20,-10" className="fill-amber-400/40" />
      <polygon points="-20,-10 0,0 0,22 -20,12" className="fill-amber-500/20" />
      <polygon points="20,-10 0,0 0,22 20,12" className="fill-orange-500/30" />
    </g>
  );
}

/** Open-source branch graph feeding stacked library modules, protected by an AES-256 shield. */
export function ModularPillarIllustration({ className }: PillarIllustrationProps): JSX.Element {
  return (
    <PillarSvg testId="illustration-pillar-modular" className={className}>
      {/* Git branch graph */}
      <g className="stroke-orange-600/60 dark:stroke-orange-400/60" strokeWidth="1.4" strokeLinecap="round">
        <line x1="32" y1="20" x2="32" y2="100" />
        <path d="M32 82C32 66 62 74 62 56V42" />
      </g>
      <g className="fill-white dark:fill-zinc-900 stroke-orange-600/80 dark:stroke-orange-400/80" strokeWidth="1.5">
        <circle cx="32" cy="20" r="5" />
        <circle cx="32" cy="100" r="5" />
        <circle cx="62" cy="38" r="5" />
      </g>
      <line x1="70" y1="50" x2="96" y2="58" className={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />

      {/* Stacked modules */}
      <ModuleCube x={120} y={82} />
      <ModuleCube x={164} y={82} />
      <g className="illus-float">
        <ModuleCube x={142} y={42} />
      </g>
      <line x1="188" y1="60" x2="210" y2="60" className={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />

      {/* AES-256 shield */}
      <path
        d="M236 18L260 27V52C260 68 250 78 236 84C222 78 212 68 212 52V27Z"
        className="fill-amber-500/10 stroke-amber-600/70 dark:stroke-amber-400/70"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M229 47V41A7 7 0 0 1 243 41V47" className="stroke-orange-600/80 dark:stroke-orange-400/85" strokeWidth="1.6" />
      <rect x="225" y="47" width="22" height="17" rx="3" className="fill-orange-500/70 dark:fill-orange-400/75" />
      <circle cx="236" cy="55.5" r="2" className="fill-white dark:fill-zinc-900" />
      <text x="236" y="100" fontSize="9" textAnchor="middle" className={LABEL}>
        AES-256
      </text>
    </PillarSvg>
  );
}

const AI_TOOL_NODES = [
  { label: "Claude", x: 14, y: 16, path: "M80 27C98 27 98 48 112 48" },
  { label: "Codex", x: 14, y: 76, path: "M80 87C98 87 98 68 112 68" },
  { label: "Antigravity", x: 200, y: 16, path: "M200 27C182 27 182 48 168 48" },
  { label: "Hermes", x: 200, y: 76, path: "M200 87C182 87 182 68 168 68" },
] as const;

/** An AI agent connected to the tools named on the card, with 9Router and skills beneath it. */
export function AiPillarIllustration({ className }: PillarIllustrationProps): JSX.Element {
  return (
    <PillarSvg testId="illustration-pillar-ai" className={className}>
      {AI_TOOL_NODES.map(({ label, x, y, path }) => (
        <g key={label}>
          <path d={path} className="stroke-emerald-600/55 dark:stroke-emerald-400/55" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x={x} y={y} width="66" height="22" rx="11" className={PANEL} strokeWidth="1.1" />
          <text x={x + 33} y={y + 14} fontSize="8.5" textAnchor="middle" className={LABEL}>
            {label}
          </text>
        </g>
      ))}

      {/* Agent */}
      <g className="illus-float">
        <line x1="140" y1="20" x2="140" y2="30" className="stroke-teal-600/70 dark:stroke-teal-400/75" strokeWidth="1.4" />
        <circle cx="140" cy="17" r="3.4" className="fill-emerald-500/90 dark:fill-emerald-400/90" />
        <rect x="112" y="30" width="56" height="46" rx="13" className="fill-white/90 dark:fill-zinc-900/90 stroke-emerald-600/70 dark:stroke-emerald-400/75" strokeWidth="1.6" />
        <rect x="119" y="40" width="42" height="19" rx="9.5" className="fill-emerald-500/15" />
        <circle cx="130" cy="49.5" r="3.6" className="fill-emerald-600/90 dark:fill-emerald-400/90" />
        <circle cx="150" cy="49.5" r="3.6" className="fill-emerald-600/90 dark:fill-emerald-400/90" />
        <path d="M133 66H147" className="stroke-teal-600/75 dark:stroke-teal-400/80" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Router and skills */}
      <line x1="140" y1="82" x2="140" y2="94" className="stroke-emerald-600/55 dark:stroke-emerald-400/55" strokeWidth="1.1" strokeDasharray="3 3" />
      <rect x="94" y="94" width="92" height="20" rx="6" className="fill-emerald-500/15 stroke-emerald-600/60 dark:stroke-emerald-400/60" strokeWidth="1.1" />
      <text x="140" y="107" fontSize="8.5" textAnchor="middle" className={LABEL}>
        9Router + Skills
      </text>
    </PillarSvg>
  );
}
