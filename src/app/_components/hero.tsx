import Image from "next/image";
import { TypingText } from "./typing-text";
import { TiltCard3D } from "./tilt-card-3d";
import { HeroBackground3D } from "./hero-background-3d";
import { HeroIllustration } from "./menu-illustrations";

interface HeroButton {
  label: string;
  href: string;
}

interface HeroProps {
  data: {
    greeting: string;
    name: string;
    typedTexts: string[];
    heroImage: string;
    videoBackground?: string;
    buttons: HeroButton[];
  };
  dict?: {
    hero?: {
      greeting?: string;
      iAmA?: string;
      viewCv?: string;
      followGithub?: string;
      contactMe?: string;
      openTo?: string;
    };
  };
}

export function Hero({ data, dict }: HeroProps) {
  const videoId = data.videoBackground;
  const videoSrc = videoId
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&controls=0&rel=0&playsinline=1&playlist=${videoId}`
    : null;
  const heroImageSrc =
    data.heroImage.startsWith("http://") ||
    data.heroImage.startsWith("https://") ||
    data.heroImage.startsWith("/")
      ? data.heroImage
      : `/${data.heroImage}`;

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden text-white min-h-screen flex items-center pt-20"
      data-testid="hero"
    >
      {/* Animated Gradient Background */}
      <div
        className="absolute inset-0 gradient-animated z-0"
        style={{
          background: 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-via) 50%, var(--hero-to) 100%)',
        }}
      />

      {/* Gradient mesh overlay for depth */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(34,211,238,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.15) 0%, transparent 50%)',
        }}
      />
 
       {/* 3D Kinetic Geometric Mesh & Particle Canvas */}
       <HeroBackground3D />

       {/* Floating CSS Shapes (purely decorative) */}
       <div className="absolute top-20 left-[10%] w-16 h-16 rounded-full bg-cyan-500/10 blur-sm" style={{ animation: 'float 6s ease-in-out infinite' }} aria-hidden="true" />
       <div className="absolute top-40 right-[15%] w-24 h-24 rounded-full bg-violet-500/10 blur-md" style={{ animation: 'float-delayed 8s ease-in-out infinite' }} aria-hidden="true" />
       <div className="absolute bottom-32 left-[25%] w-12 h-12 rounded-full bg-indigo-500/10 blur-sm" style={{ animation: 'float 7s ease-in-out infinite 1s' }} aria-hidden="true" />
       <div className="absolute bottom-20 right-[20%] w-20 h-20 rounded-2xl rotate-45 bg-cyan-400/5 blur-sm" style={{ animation: 'float-delayed 9s ease-in-out infinite 2s' }} aria-hidden="true" />

      {/* YouTube Video Background */}
      {videoSrc && (
        <>
          <div className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
            <iframe
              id="hero-youtube-video"
              src={videoSrc}
              className="absolute top-0 left-0 w-full h-full border-0 object-cover"
              allow="autoplay; encrypted-media"
              loading="lazy"
              title="Hero Background Video"
            />
          </div>
          {/* Overlay to ensure readability */}
          <div className="absolute inset-0 bg-slate-950/70 z-10" />
        </>
      )}

      {/* Main Content Container */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full z-20 py-16 lg:py-24">
        <div className="relative overflow-hidden glass-strong rounded-3xl p-8 md:p-12 lg:p-16">
          <HeroIllustration className="hidden md:block absolute -bottom-2 -left-2 lg:bottom-3 lg:left-5 w-56 lg:w-64 opacity-35 z-0" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Hero Left Column (Content) */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              <p className="text-lg md:text-xl font-medium tracking-widest uppercase text-cyan-300/80">
                {dict?.hero?.greeting || data.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none gradient-text">
                {data.name}
              </h1>
              <div className="h-8 sm:h-10 flex items-center whitespace-nowrap text-sm sm:text-lg md:text-base lg:text-xl font-medium text-white/90">
                <span className="mr-1.5 sm:mr-2 shrink-0">{dict?.hero?.iAmA || "I am a"}</span>
                <TypingText texts={data.typedTexts} />
              </div>
              {dict?.hero?.openTo && (
                <p
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs sm:text-sm font-semibold text-left"
                  data-testid="hero-open-to"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
                  <span>{dict.hero.openTo}</span>
                </p>
              )}
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center md:justify-start gap-4 pt-4 w-full sm:w-auto">
                {data.buttons.map((btn, idx) => {
                  let buttonLabel = btn.label;
                  if (dict?.hero) {
                    if (btn.href.toLowerCase().includes("cv") && dict.hero.viewCv) {
                      buttonLabel = dict.hero.viewCv;
                    } else if (btn.href.toLowerCase().includes("github") && dict.hero.followGithub) {
                      buttonLabel = dict.hero.followGithub;
                    } else if (btn.href === "#contact" && dict.hero.contactMe) {
                      buttonLabel = dict.hero.contactMe;
                    }
                  }
                  return (
                    <a
                      key={idx}
                      href={btn.href}
                      target={btn.href.startsWith("http") ? "_blank" : "_self"}
                      rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`px-8 py-3.5 text-sm font-semibold tracking-wider rounded-full transition-all duration-300 text-center cursor-pointer ${
                        idx === 0
                          ? "bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 text-white shadow-lg hover:shadow-[0_0_25px_rgba(34,211,238,0.4),0_0_50px_rgba(139,92,246,0.3)] hover:scale-[1.03]"
                          : "bg-white/10 text-white border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:border-white/40"
                      }`}
                    >
                      {buttonLabel}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Hero Right Column (3D Holographic Spatial Ecosystem) */}
            <div className="hidden md:flex justify-end pr-8">
              <TiltCard3D
                maxTilt={12}
                scale={1.04}
                perspective={1200}
                glare={true}
                glareMaxOpacity={0.2}
                prismatic={true}
                className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full"
                data-testid="hero-avatar-tilt"
              >
                {/* Floating 3D Stack Badge 1: Android & Kotlin (Z: +45px) */}
                <div
                  data-testid="hero-badge-android"
                  className="absolute -top-3 -left-4 z-40 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-cyan-400/40 text-cyan-300 shadow-[0_8px_25px_rgba(34,211,238,0.3)] text-xs font-semibold [transform:translateZ(45px)] pointer-events-auto"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <i className="fab fa-android text-sm text-cyan-400" />
                  <span>Android & Kotlin</span>
                </div>

                {/* Floating 3D Stack Badge 2: Next.js & TypeScript (Z: +40px) */}
                <div
                  data-testid="hero-badge-nextjs"
                  className="absolute -bottom-2 -right-4 z-40 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-violet-400/40 text-violet-300 shadow-[0_8px_25px_rgba(139,92,246,0.3)] text-xs font-semibold [transform:translateZ(40px)] pointer-events-auto"
                >
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                  <i className="fas fa-code text-sm text-violet-400" />
                  <span>Next.js & TypeScript</span>
                </div>

                {/* Floating 3D Stack Badge 3: Full-Stack Dev (Z: +50px) */}
                <div
                  data-testid="hero-badge-architect"
                  className="absolute top-12 -right-6 z-40 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-indigo-400/40 text-indigo-300 shadow-[0_8px_25px_rgba(99,102,241,0.3)] text-[11px] font-semibold [transform:translateZ(50px)] pointer-events-auto"
                >
                  <i className="fas fa-layer-group text-xs text-indigo-400" />
                  <span>Full-Stack Dev</span>
                </div>

                {/* 3D Gyroscopic Orbital Ring 1 */}
                <div
                  data-testid="hero-orbit-ring-1"
                  className="pointer-events-none absolute -inset-6 rounded-full border border-cyan-400/25 [transform:rotateX(68deg)_rotateY(-18deg)_translateZ(20px)]"
                  style={{ animation: 'spin 20s linear infinite' }}
                  aria-hidden="true"
                >
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                </div>

                {/* 3D Gyroscopic Orbital Ring 2 */}
                <div
                  data-testid="hero-orbit-ring-2"
                  className="pointer-events-none absolute -inset-10 rounded-full border border-violet-400/20 [transform:rotateX(-52deg)_rotateY(25deg)_translateZ(10px)]"
                  style={{ animation: 'spin 26s linear infinite reverse' }}
                  aria-hidden="true"
                >
                  <span className="absolute bottom-0 right-1/4 w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_12px_#a855f7]" />
                </div>

                {/* Elegant gradient ring border (stationary, never rotates) */}
                <div
                  className="relative w-full h-full rounded-full p-1.5 [transform:translateZ(5px)]"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-from), var(--accent-via), var(--accent-to))',
                  }}
                >
                  {/* Inner image container (fixed upright) */}
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900 shadow-2xl">
                    <Image
                      src={heroImageSrc}
                      alt={data.name}
                      fill
                      preload
                      className="object-cover"
                      sizes="(max-width: 1024px) 320px, 384px"
                    />
                  </div>
                </div>

                {/* Glow effect directly behind avatar */}
                <div
                  className="absolute inset-0 rounded-full opacity-45 blur-2xl -z-10"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))',
                    animation: 'glow-pulse 4s ease-in-out infinite',
                  }}
                  aria-hidden="true"
                />
              </TiltCard3D>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
