import type { JSX } from "react";

export interface MenuIllustrationProps {
  className?: string;
}

function mergeSvgClass(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

export function HeroIllustration({ className }: MenuIllustrationProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid="illustration-home"
      className={mergeSvgClass("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="illus-home-grad" x1="20" y1="20" x2="260" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} stopOpacity="0.85" />
          <stop offset="50%" style={{ stopColor: "var(--accent-via)" }} stopOpacity="0.7" />
          <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Drafting corner registration marks */}
      <g className="stroke-white/25" strokeWidth="1" strokeLinecap="round">
        <path d="M18 32V18H32" />
        <path d="M262 168V182H248" />
        <path d="M262 32V18H248" />
        <path d="M18 168V182H32" />
      </g>

      {/* Dashed crosshair coordinate axes */}
      <g className="stroke-white/15" strokeWidth="0.75" strokeDasharray="3 5">
        <line x1="28" y1="100" x2="252" y2="100" />
        <line x1="140" y1="18" x2="140" y2="182" />
      </g>

      {/* Subtle architectural terminal grid accents */}
      <g className="stroke-white/20" strokeWidth="0.85" strokeLinecap="round">
        <rect x="34" y="54" width="44" height="30" rx="4" className="fill-cyan-400/[0.05]" />
        <line x1="41" y1="63" x2="54" y2="63" className="stroke-cyan-300/60" />
        <line x1="41" y1="70" x2="68" y2="70" />
        <line x1="41" y1="77" x2="60" y2="77" />
      </g>

      {/* Outer orbital arcs with tick marks */}
      <g className="illus-tilt">
        <circle
          cx="140"
          cy="100"
          r="74"
          stroke="url(#illus-home-grad)"
          strokeWidth="1.25"
          strokeDasharray="116 28 74 34"
          strokeLinecap="round"
        />
        <line x1="140" y1="20" x2="140" y2="27" className="stroke-cyan-300/65" strokeWidth="1" strokeLinecap="round" />
        <line x1="214" y1="100" x2="220" y2="100" className="stroke-violet-300/60" strokeWidth="1" strokeLinecap="round" />
        <line x1="140" y1="173" x2="140" y2="180" className="stroke-indigo-300/60" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* Inner orbital hairline ring */}
      <circle cx="140" cy="100" r="46" className="stroke-white/20 fill-cyan-400/[0.04]" strokeWidth="0.9" />

      {/* Central diamond beacon node */}
      <polygon
        points="140,86 154,100 140,114 126,100"
        stroke="url(#illus-home-grad)"
        strokeWidth="1.35"
        strokeLinejoin="round"
        className="fill-indigo-400/[0.08]"
      />
      <circle cx="140" cy="100" r="3" className="fill-cyan-300/85" />

      {/* Orbiting data waypoints + vector connectors */}
      <g className="illus-breathe">
        <line x1="140" y1="100" x2="196" y2="54" className="stroke-white/20" strokeWidth="0.75" strokeDasharray="2 3" />
        <line x1="140" y1="100" x2="208" y2="136" className="stroke-white/20" strokeWidth="0.75" strokeDasharray="2 3" />
        <line x1="140" y1="100" x2="84" y2="144" className="stroke-white/20" strokeWidth="0.75" strokeDasharray="2 3" />
        <circle cx="196" cy="54" r="3.2" className="fill-cyan-300/85" />
        <circle cx="208" cy="136" r="3" className="fill-violet-300/80" />
        <circle cx="84" cy="144" r="2.8" className="fill-indigo-300/85" />
      </g>
    </svg>
  );
}

export function AboutIllustration({ className }: MenuIllustrationProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 112"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid="illustration-about"
      className={mergeSvgClass("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="illus-about-grad" x1="28" y1="16" x2="208" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} />
          <stop offset="55%" style={{ stopColor: "var(--accent-via)" }} />
          <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} />
        </linearGradient>
      </defs>

      {/* Baseline ticks & schematic bracket annotation */}
      <g className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round">
        <path d="M188 22H196V90H188" />
        <line x1="196" y1="56" x2="206" y2="56" />
        <line x1="22" y1="56" x2="36" y2="56" strokeDasharray="2 3" />
      </g>

      {/* Vertical dashed connector struts linking layered slabs */}
      <g className="stroke-slate-400/40 dark:stroke-zinc-500/35" strokeWidth="0.85" strokeDasharray="3 3">
        <line x1="68" y1="30" x2="68" y2="86" />
        <line x1="120" y1="24" x2="120" y2="92" />
        <line x1="168" y1="30" x2="168" y2="86" />
      </g>

      {/* Bottom Foundation Slab (Data / Core SDK) */}
      <g className="illus-float-slow">
        <polygon
          points="120,66 178,80 120,96 62,80"
          className="fill-amber-500/[0.08] dark:fill-amber-400/[0.10] stroke-slate-700/40 dark:stroke-zinc-200/35"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <circle cx="152" cy="80" r="2.8" className="fill-amber-500/75 dark:fill-amber-400/80" />
      </g>

      {/* Middle Slab (Domain / Clean Architecture) */}
      <g>
        <polygon
          points="120,42 178,56 120,72 62,56"
          className="fill-indigo-500/[0.07] dark:fill-indigo-400/[0.08]"
          stroke="url(#illus-about-grad)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="120" cy="57" r="3.2" className="fill-cyan-600/80 dark:fill-cyan-400/85" />
        <circle cx="88" cy="56" r="2" className="fill-indigo-600/70 dark:fill-indigo-400/75" />
      </g>

      {/* Top Slab (Presentation / UI) */}
      <g className="illus-float">
        <polygon
          points="120,18 178,32 120,48 62,32"
          className="fill-white/75 dark:fill-zinc-900/65 stroke-slate-700/45 dark:stroke-zinc-200/35"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <polygon
          points="120,24 156,32.5 120,41.5 84,32.5"
          className="fill-cyan-500/[0.08] dark:fill-cyan-400/[0.09] stroke-cyan-600/45 dark:stroke-cyan-400/50"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </g>

      {/* Small architectural anchor dots */}
      <g className="fill-slate-500/45 dark:fill-zinc-400/45">
        <circle cx="209" cy="56" r="2" />
        <circle cx="20" cy="56" r="1.8" />
      </g>
    </svg>
  );
}

export function ProjectsIllustration({ className }: MenuIllustrationProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 110"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid="illustration-project"
      className={mergeSvgClass("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="illus-project-grad" x1="28" y1="18" x2="196" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} />
          <stop offset="50%" style={{ stopColor: "var(--accent-via)" }} />
          <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} />
        </linearGradient>
      </defs>

      {/* Coordinate baseline & flanking corner ticks */}
      <g className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.85" strokeLinecap="round">
        <line x1="14" y1="94" x2="206" y2="94" />
        <path d="M22 24V14H32" />
        <path d="M198 24V14H188" />
      </g>

      {/* Primary Desktop Browser Wireframe */}
      <rect
        x="34"
        y="20"
        width="138"
        height="74"
        rx="6"
        className="fill-white/75 dark:fill-zinc-900/65 stroke-slate-700/45 dark:stroke-zinc-200/35"
        strokeWidth="1.3"
      />
      <line x1="34" y1="36" x2="172" y2="36" className="stroke-slate-400/35 dark:stroke-zinc-500/35" strokeWidth="0.9" />

      {/* Window dots */}
      <circle cx="45" cy="28" r="1.8" className="fill-slate-400/55 dark:fill-zinc-400/55" />
      <circle cx="52.5" cy="28" r="1.8" className="fill-slate-400/55 dark:fill-zinc-400/55" />
      <circle cx="60" cy="28" r="1.8" className="fill-slate-400/55 dark:fill-zinc-400/55" />

      {/* Desktop layout panels */}
      <rect
        x="44"
        y="46"
        width="40"
        height="38"
        rx="3"
        className="fill-cyan-500/[0.08] dark:fill-cyan-400/[0.09] stroke-cyan-600/40 dark:stroke-cyan-400/45"
        strokeWidth="0.9"
      />
      <rect
        x="92"
        y="46"
        width="68"
        height="16"
        rx="2.5"
        className="fill-indigo-500/[0.07] dark:fill-indigo-400/[0.08]"
        stroke="url(#illus-project-grad)"
        strokeWidth="1"
      />
      <g className="stroke-slate-500/40 dark:stroke-zinc-400/35" strokeWidth="1.15" strokeLinecap="round">
        <line x1="92" y1="71" x2="148" y2="71" />
        <line x1="92" y1="79" x2="132" y2="79" />
      </g>

      {/* Build-ready emerald status node */}
      <g className="illus-breathe">
        <circle cx="172" cy="20" r="6" className="fill-emerald-500/12 dark:fill-emerald-400/12 stroke-emerald-600/45 dark:stroke-emerald-400/50" strokeWidth="0.9" />
        <circle cx="172" cy="20" r="2.6" className="fill-emerald-500/85 dark:fill-emerald-400/85" />
      </g>

      {/* Docked Mobile Device Wireframe */}
      <g className="illus-float">
        <rect
          x="146"
          y="40"
          width="40"
          height="58"
          rx="6"
          className="fill-white/90 dark:fill-zinc-900/90"
          stroke="url(#illus-project-grad)"
          strokeWidth="1.35"
        />
        <line x1="160" y1="46" x2="172" y2="46" className="stroke-slate-400/45 dark:stroke-zinc-400/45" strokeWidth="1" strokeLinecap="round" />
        <rect
          x="153"
          y="53"
          width="26"
          height="20"
          rx="2.5"
          className="fill-cyan-500/[0.08] dark:fill-cyan-400/[0.09] stroke-cyan-600/45 dark:stroke-cyan-400/50"
          strokeWidth="0.85"
        />
        <line x1="154" y1="80" x2="174" y2="80" className="stroke-slate-500/45 dark:stroke-zinc-400/40" strokeWidth="1.1" strokeLinecap="round" />
        <line x1="154" y1="86" x2="167" y2="86" className="stroke-slate-500/35 dark:stroke-zinc-400/30" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ExperienceIllustration({ className }: MenuIllustrationProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 96"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid="illustration-experience"
      className={mergeSvgClass("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="illus-experience-grad" x1="28" y1="74" x2="192" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} />
          <stop offset="55%" style={{ stopColor: "var(--accent-via)" }} />
          <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} />
        </linearGradient>
      </defs>

      {/* Horizontal baseline coordinate ruler & central downward spine tick */}
      <g className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.9" strokeLinecap="round">
        <line x1="16" y1="76" x2="204" y2="76" />
        <line x1="36" y1="73" x2="36" y2="79" />
        <line x1="84" y1="73" x2="84" y2="79" />
        <line x1="132" y1="73" x2="132" y2="79" />
        <line x1="182" y1="73" x2="182" y2="79" />
        <line x1="110" y1="76" x2="110" y2="90" strokeDasharray="2 3" />
      </g>

      {/* Soft translucent gradient area echo under arc */}
      <path
        d="M36 68 C70 64, 96 42, 132 38 C154 35, 168 28, 182 24 L182 76 L36 76 Z"
        className="fill-cyan-500/[0.05] dark:fill-cyan-400/[0.06]"
      />

      {/* Vertical hairline stems dropping from milestones */}
      <g className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.85" strokeDasharray="2 3">
        <line x1="36" y1="68" x2="36" y2="76" />
        <line x1="84" y1="54" x2="84" y2="76" />
        <line x1="132" y1="38" x2="132" y2="76" />
        <line x1="182" y1="24" x2="182" y2="76" />
      </g>

      {/* Ascending trajectory cubic Bezier curve */}
      <path
        d="M36 68 C70 64, 96 42, 132 38 C154 35, 168 28, 182 24"
        stroke="url(#illus-experience-grad)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Static waypoint circles */}
      <g className="fill-white dark:fill-zinc-950 stroke-slate-700/45 dark:stroke-zinc-200/40" strokeWidth="1.25">
        <circle cx="36" cy="68" r="3" />
        <circle cx="84" cy="54" r="3" />
      </g>

      {/* Subtle floating mid-high waypoint */}
      <g className="illus-float">
        <circle cx="132" cy="38" r="3.5" className="fill-white dark:fill-zinc-950 stroke-indigo-600/75 dark:stroke-indigo-400/80" strokeWidth="1.35" />
        <circle cx="132" cy="38" r="1.4" className="fill-indigo-600/80 dark:fill-indigo-400/85" />
      </g>

      {/* Present milestone node with calm breathing halo */}
      <g className="illus-breathe">
        <circle cx="182" cy="24" r="8" className="fill-cyan-500/10 dark:fill-cyan-400/12 stroke-cyan-600/45 dark:stroke-cyan-400/50" strokeWidth="0.9" />
      </g>
      <circle cx="182" cy="24" r="3.8" className="fill-cyan-600/85 dark:fill-cyan-400/90" />
    </svg>
  );
}

export function BlogIllustration({ className }: MenuIllustrationProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 104"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid="illustration-blog"
      className={mergeSvgClass("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="illus-blog-grad" x1="58" y1="16" x2="176" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} />
          <stop offset="55%" style={{ stopColor: "var(--accent-via)" }} />
          <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} />
        </linearGradient>
      </defs>

      {/* Backing offset sheet */}
      <rect
        x="48"
        y="18"
        width="96"
        height="72"
        rx="5"
        className="fill-indigo-500/[0.04] dark:fill-indigo-400/[0.05] stroke-slate-400/35 dark:stroke-zinc-500/30"
        strokeWidth="0.95"
      />

      {/* Primary editorial document sheet with folded corner */}
      <path
        d="M62 12H136L154 30V88C154 90.2 152.2 92 150 92H62C59.8 92 58 90.2 58 88V16C58 13.8 59.8 12 62 12Z"
        className="fill-white/80 dark:fill-zinc-900/70 stroke-slate-700/45 dark:stroke-zinc-200/35"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M136 12V26C136 28.2 137.8 30 140 30H154"
        className="stroke-slate-400/40 dark:stroke-zinc-500/40 fill-cyan-500/[0.07] dark:fill-cyan-400/[0.08]"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Publication emerald dot */}
      <circle cx="72" cy="26" r="2.6" className="fill-emerald-500/80 dark:fill-emerald-400/85" />

      {/* Accent title bar */}
      <g className="illus-breathe">
        <rect x="82" y="23.5" width="44" height="5" rx="2.5" fill="url(#illus-blog-grad)" />
      </g>

      {/* Editorial body lines */}
      <g className="stroke-slate-500/40 dark:stroke-zinc-400/35" strokeWidth="1.2" strokeLinecap="round">
        <line x1="70" y1="40" x2="140" y2="40" />
        <line x1="70" y1="49" x2="132" y2="49" />
        <line x1="70" y1="58" x2="118" y2="58" />
      </g>

      {/* Inset technical code-block bracket box */}
      <g>
        <rect
          x="70"
          y="66"
          width="54"
          height="16"
          rx="3"
          className="fill-cyan-500/[0.07] dark:fill-cyan-400/[0.08] stroke-cyan-600/40 dark:stroke-cyan-400/45"
          strokeWidth="0.9"
        />
        <path
          d="M86 71L82 74L86 77M102 71L106 74L102 77M96 70L92 78"
          className="stroke-indigo-600/65 dark:stroke-indigo-400/70"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Minimal geometric drafting pen-nib silhouette */}
      <g className="illus-drift">
        <path
          d="M148 64L168 44L178 54L158 74L142 78L148 64Z"
          className="fill-white/85 dark:fill-zinc-900/80"
          stroke="url(#illus-blog-grad)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line x1="142" y1="78" x2="156" y2="64" stroke="url(#illus-blog-grad)" strokeWidth="1" strokeLinecap="round" />
        <circle cx="157.5" cy="62.5" r="1.8" className="fill-cyan-600/80 dark:fill-cyan-400/85" />
      </g>
    </svg>
  );
}

export function ContactIllustration({ className }: MenuIllustrationProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 116"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-testid="illustration-contact"
      className={mergeSvgClass("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="illus-contact-grad" x1="36" y1="22" x2="184" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--accent-from)" }} />
          <stop offset="50%" style={{ stopColor: "var(--accent-via)" }} />
          <stop offset="100%" style={{ stopColor: "var(--accent-to)" }} />
        </linearGradient>
      </defs>

      {/* Concentric outer signal arcs */}
      <g className="illus-breathe" strokeWidth="0.95" strokeLinecap="round">
        <path
          d="M72 30A44 44 0 0 0 72 86"
          className="stroke-slate-400/40 dark:stroke-zinc-500/35"
          strokeDasharray="3 4"
        />
        <path
          d="M148 30A44 44 0 0 1 148 86"
          className="stroke-slate-400/40 dark:stroke-zinc-500/35"
          strokeDasharray="3 4"
        />
      </g>

      {/* Peripheral endpoint nodes + architectural vector links */}
      <g className="illus-float-slow">
        <line x1="110" y1="58" x2="46" y2="30" className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.9" />
        <line x1="110" y1="58" x2="174" y2="28" className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.9" />
        <line x1="110" y1="58" x2="168" y2="92" className="stroke-slate-400/35 dark:stroke-zinc-500/30" strokeWidth="0.9" />
        <circle cx="46" cy="30" r="5" className="fill-cyan-500/[0.08] dark:fill-cyan-400/[0.10] stroke-cyan-600/55 dark:stroke-cyan-400/60" strokeWidth="1.15" />
        <circle cx="46" cy="30" r="1.8" className="fill-cyan-600/80 dark:fill-cyan-400/85" />
        <circle cx="174" cy="28" r="5" className="fill-emerald-500/[0.10] dark:fill-emerald-400/[0.12] stroke-emerald-600/55 dark:stroke-emerald-400/60" strokeWidth="1.15" />
        <circle cx="174" cy="28" r="1.8" className="fill-emerald-500/85 dark:fill-emerald-400/85" />
        <circle cx="168" cy="92" r="4.5" className="fill-indigo-500/[0.08] dark:fill-indigo-400/[0.10] stroke-indigo-600/55 dark:stroke-indigo-400/60" strokeWidth="1.15" />
        <circle cx="168" cy="92" r="1.6" className="fill-indigo-600/80 dark:fill-indigo-400/85" />
      </g>

      {/* Soft emerald availability halo ring */}
      <g className="illus-breathe-delayed">
        <circle cx="110" cy="58" r="30" className="fill-emerald-500/[0.06] dark:fill-emerald-400/[0.08] stroke-emerald-600/35 dark:stroke-emerald-400/35" strokeWidth="0.9" />
      </g>

      {/* Central relay hub rounded diamond + envelope motif */}
      <rect
        x="88"
        y="36"
        width="44"
        height="44"
        rx="10"
        transform="rotate(45 110 58)"
        className="fill-white/85 dark:fill-zinc-900/80"
        stroke="url(#illus-contact-grad)"
        strokeWidth="1.4"
      />
      <rect
        x="98"
        y="49"
        width="24"
        height="18"
        rx="2.5"
        className="fill-cyan-500/[0.07] dark:fill-cyan-400/[0.08] stroke-slate-700/55 dark:stroke-zinc-200/50"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M99 51L110 59.5L121 51"
        className="stroke-cyan-600/75 dark:stroke-cyan-400/80"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
