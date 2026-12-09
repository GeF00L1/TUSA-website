import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ================================================================== *
 *  Объёмные объекты. Единый визуальный язык: фиолетово-голубое
 *  стекло, мягкий блик сверху-слева, холодный контровой свет,
 *  мягкая контактная тень.
 * ================================================================== */

/** Объёмное 3D-сердце — символ дружбы и живого общения. */
export function OrbHeart({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      role="img"
      aria-label="Объёмное сердце"
      {...rest}
    >
      <defs>
        <radialGradient id="hh-body" cx="0.32" cy="0.2" r="0.95">
          <stop offset="0" stopColor="#DDD4FF" />
          <stop offset="0.2" stopColor="#A797FF" />
          <stop offset="0.46" stopColor="#7C68FF" />
          <stop offset="0.74" stopColor="#5340C8" />
          <stop offset="1" stopColor="#2B2280" />
        </radialGradient>
        <radialGradient id="hh-rim" cx="0.78" cy="0.85" r="0.55">
          <stop offset="0" stopColor="#36C9F2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#36C9F2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hh-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#36C9F2" stopOpacity="0.5" />
        </linearGradient>
        <filter id="hh-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="hh-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <clipPath id="hh-clip">
          <path d="M120 212C60 166 28 130 28 88c0-35 27-60 61-60 15 0 27 7 31 15 4-8 16-15 31-15 34 0 61 25 61 60 0 42-32 78-92 124Z" />
        </clipPath>
      </defs>

      {/* контактная тень */}
      <ellipse cx="120" cy="216" rx="70" ry="12" fill="#050713" opacity="0.55" filter="url(#hh-blur)" />

      {/* тело */}
      <path
        d="M120 212C60 166 28 130 28 88c0-35 27-60 61-60 15 0 27 7 31 15 4-8 16-15 31-15 34 0 61 25 61 60 0 42-32 78-92 124Z"
        fill="url(#hh-body)"
      />

      {/* контровой холодный свет снизу-справа */}
      <g clipPath="url(#hh-clip)">
        <path d="M120 212C60 166 28 130 28 88c0-35 27-60 61-60 15 0 27 7 31 15 4-8 16-15 31-15 34 0 61 25 61 60 0 42-32 78-92 124Z" fill="url(#hh-rim)" />
        {/* мягкий внутренний градиент снизу */}
        <ellipse cx="128" cy="176" rx="86" ry="54" fill="#221A66" opacity="0.5" filter="url(#hh-blur)" />
        {/* основной блик */}
        <ellipse cx="82" cy="72" rx="40" ry="24" fill="#fff" opacity="0.5" filter="url(#hh-soft)" transform="rotate(-27 82 72)" />
        <ellipse cx="70" cy="60" rx="13" ry="7" fill="#fff" opacity="0.85" filter="url(#hh-soft)" transform="rotate(-27 70 60)" />
        {/* отражение от окружения */}
        <ellipse cx="164" cy="52" rx="16" ry="9" fill="#B9E9FF" opacity="0.28" filter="url(#hh-soft)" transform="rotate(24 164 52)" />
      </g>

      {/* контур с объёмом */}
      <path
        d="M120 212C60 166 28 130 28 88c0-35 27-60 61-60 15 0 27 7 31 15 4-8 16-15 31-15 34 0 61 25 61 60 0 42-32 78-92 124Z"
        stroke="url(#hh-edge)"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Светящаяся сфера с реалистичным материалом. */
export function Sphere({
  className,
  hue = "violet",
  glow = true,
}: {
  className?: string;
  hue?: "violet" | "aqua" | "light";
  glow?: boolean;
}) {
  const id = `sp-${hue}`;
  const stops: Record<string, [string, string, string, string]> = {
    violet: ["#EDE9FF", "#A08FFF", "#6A57E8", "#2A2274"],
    aqua: ["#F0FDFF", "#8EE2FA", "#36C9F2", "#12547A"],
    light: ["#FFFFFF", "#C9CEFF", "#8A93C9", "#3A4170"],
  };
  const [s0, s1, s2, s3] = stops[hue];

  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" role="img" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-b`} cx="0.3" cy="0.2" r="0.95">
          <stop offset="0" stopColor={s0} />
          <stop offset="0.22" stopColor={s1} />
          <stop offset="0.55" stopColor={s2} />
          <stop offset="1" stopColor={s3} />
        </radialGradient>
        <radialGradient id={`${id}-r`} cx="0.75" cy="0.82" r="0.6">
          <stop offset="0" stopColor="#36C9F2" stopOpacity="0.8" />
          <stop offset="1" stopColor="#36C9F2" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-f`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id={`${id}-c`}>
          <circle cx="60" cy="60" r="52" />
        </clipPath>
      </defs>
      {glow && <circle cx="60" cy="60" r="54" fill={s2} opacity="0.28" filter={`url(#${id}-f)`} />}
      <circle cx="60" cy="60" r="52" fill={`url(#${id}-b)`} />
      <g clipPath={`url(#${id}-c)`}>
        <circle cx="60" cy="60" r="52" fill={`url(#${id}-r)`} />
        <ellipse cx="40" cy="34" rx="17" ry="10" fill="#fff" opacity="0.6" filter={`url(#${id}-f)`} transform="rotate(-24 40 34)" />
        <ellipse cx="30" cy="26" rx="5" ry="3" fill="#fff" opacity="0.9" transform="rotate(-24 30 26)" />
        <ellipse cx="84" cy="74" rx="10" ry="6" fill="#CFEFFF" opacity="0.22" filter={`url(#${id}-f)`} transform="rotate(20 84 74)" />
      </g>
    </svg>
  );
}

/** Стеклянный пузырь (пустой, объёмный). */
export function GlassBubble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" role="img" aria-hidden="true">
      <defs>
        <radialGradient id="gb-body" cx="0.34" cy="0.26" r="0.9">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#8B7BFF" stopOpacity="0.16" />
          <stop offset="1" stopColor="#36C9F2" stopOpacity="0.22" />
        </radialGradient>
        <linearGradient id="gb-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#B6C4FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#36C9F2" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="48" fill="url(#gb-body)" />
      <circle cx="60" cy="60" r="48" stroke="url(#gb-stroke)" strokeWidth="1.6" />
      <ellipse cx="42" cy="34" rx="16" ry="8" fill="#fff" opacity="0.5" transform="rotate(-26 42 34)" />
      <path d="M28 72a34 34 0 0 0 24 22" stroke="#36C9F2" strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Аватар-«шар» с инициалами: объёмная градиентная поверхность. */
export function AvatarOrb({
  initials,
  hue = 0,
  className,
}: {
  initials: string;
  hue?: number;
  className?: string;
}) {
  const palettes: [string, string, string][] = [
    ["#B9A7FF", "#7967FF", "#4133A0"],
    ["#8FE6FB", "#36C9F2", "#1A6D94"],
    ["#FFC7DE", "#F472B6", "#9D2F63"],
    ["#FFE1A7", "#F5A524", "#9A5C0C"],
    ["#C3B5FF", "#6E8BFF", "#2C3C96"],
  ];
  const [a, b, c] = palettes[hue % palettes.length];
  return (
    <span
      className={cn(
        "relative grid place-items-center rounded-full font-display font-extrabold text-white/95",
        className,
      )}
      style={{
        background: `radial-gradient(120% 120% at 30% 22%, ${a} 0%, ${b} 46%, ${c} 100%)`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -6px 14px rgba(0,0,0,0.35), 0 10px 24px -12px ${b}bb`,
      }}
      aria-hidden="true"
    >
      <span
        className="pointer-events-none absolute left-[22%] top-[16%] h-[22%] w-[32%] -rotate-[24deg] rounded-full opacity-70"
        style={{ background: "linear-gradient(180deg, #fff, rgba(255,255,255,0))" }}
      />
      <span className="relative">{initials}</span>
    </span>
  );
}

/** Каркас парящего объекта: параллакс снаружи, плавание внутри. */
export function Floater({
  children,
  depth = 20,
  className,
  style,
  dur = 9,
  delay = 0,
  dx = 0,
  dy = -16,
  r0 = "0deg",
  r1 = "0deg",
}: {
  children: ReactNode;
  depth?: number;
  className?: string;
  style?: React.CSSProperties;
  dur?: number;
  delay?: number;
  dx?: number;
  dy?: number;
  r0?: string;
  r1?: string;
}) {
  return (
    <div
      className={cn("absolute will-change-transform", className)}
      style={{
        transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth * 0.7}px), 0)`,
        transition: "transform .9s cubic-bezier(.22,1,.36,1)",
        ...style,
      }}
    >
      <div
        className="floaty"
        style={
          {
            "--dur": `${dur}s`,
            "--delay": `${delay}s`,
            "--dx": `${dx}px`,
            "--dy": `${dy}px`,
            "--r0": r0,
            "--r1": r1,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}
