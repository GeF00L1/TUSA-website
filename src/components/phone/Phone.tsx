import { type ReactNode } from "react";
import { Compass, MessageCircle, Users, User } from "lucide-react";
import { cn } from "@/utils/cn";

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[0.62rem] font-semibold text-light/85">
      <span className="font-display tracking-tight">9:41</span>
      <span className="flex items-center gap-1">
        {/* сигнал */}
        <svg width="13" height="9" viewBox="0 0 13 9" fill="none" aria-hidden="true">
          <rect x="0" y="6" width="2.2" height="3" rx="0.7" fill="currentColor" />
          <rect x="3.4" y="4.4" width="2.2" height="4.6" rx="0.7" fill="currentColor" />
          <rect x="6.8" y="2.6" width="2.2" height="6.4" rx="0.7" fill="currentColor" />
          <rect x="10.2" y="0.6" width="2.2" height="8.4" rx="0.7" fill="currentColor" opacity="0.45" />
        </svg>
        {/* wi-fi */}
        <svg width="12" height="9" viewBox="0 0 13 10" fill="none" aria-hidden="true">
          <path
            d="M1 3.6a8 8 0 0 1 11 0M3.2 5.8a5 5 0 0 1 6.6 0M5.4 8a2 2 0 0 1 2.2 0"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
        {/* батарея */}
        <svg width="20" height="10" viewBox="0 0 23 11" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="19" height="10" rx="3" stroke="currentColor" strokeOpacity="0.5" />
          <rect x="2" y="2" width="13" height="7" rx="2" fill="currentColor" />
          <path d="M21.5 3.8v3.4c1-.4 1-3 0-3.4Z" fill="currentColor" fillOpacity="0.6" />
        </svg>
      </span>
    </div>
  );
}

const TABS = [
  { icon: Compass, label: "Обзор" },
  { icon: MessageCircle, label: "Чаты" },
  { icon: Users, label: "Люди" },
  { icon: User, label: "Профиль" },
];

function TabBar({ active = 0 }: { active?: number }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-[4] border-t border-white/[0.07] bg-[#0d1120]/92 px-4 pb-4 pt-2.5 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        {TABS.map((t, i) => {
          const Icon = t.icon;
          const on = i === active;
          return (
            <span key={t.label} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "grid h-8 w-11 place-items-center rounded-xl transition",
                  on && "bg-gradient-to-b from-brand/35 to-brand/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
                )}
              >
                <Icon size={16} strokeWidth={2.3} className={on ? "text-brand" : "text-muted/60"} />
              </span>
              <span className={cn("text-[0.55rem] font-semibold", on ? "text-light/85" : "text-muted/45")}>
                {t.label}
              </span>
            </span>
          );
        })}
      </div>
      <span className="mx-auto mt-2 block h-1 w-24 rounded-full bg-white/20" />
    </div>
  );
}

/**
 * Макет смартфона с реалистичными пропорциями, рамкой,
 * боковыми кнопками и мягкой тенью.
 */
export default function Phone({
  children,
  tab = 0,
  className,
  tilt = 0,
  raised = false,
  alt,
}: {
  children: ReactNode;
  tab?: number;
  className?: string;
  tilt?: number;
  raised?: boolean;
  alt: string;
}) {
  return (
    <figure
      className={cn("relative m-0", className)}
      style={{
        transform: `rotate(${tilt}deg) translateY(${raised ? -18 : 0}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* отражение под устройством */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-1/2 h-10 w-[86%] -translate-x-1/2 rounded-[50%] opacity-70 blur-2xl"
        style={{ background: "radial-gradient(ellipse at center, rgba(121,103,255,0.45), transparent 72%)" }}
      />

      <div className="device relative">
        {/* боковые кнопки */}
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[18%] h-9 w-[3px] rounded-l bg-gradient-to-r from-[#3b4260] to-[#20263c]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[30%] h-14 w-[3px] rounded-l bg-gradient-to-r from-[#3b4260] to-[#20263c]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-[24%] h-16 w-[3px] rounded-r bg-gradient-to-l from-[#3b4260] to-[#20263c]"
        />

        <div className="device-screen aspect-[9/19]">
          <div className="island" />
          <div className="flex h-full flex-col">
            <StatusBar />
            <div className="no-bar relative flex-1 overflow-y-auto overscroll-contain pb-[4.2rem]">{children}</div>
            <TabBar active={tab} />
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}
