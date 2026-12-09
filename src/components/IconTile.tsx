import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

const PALETTES = {
  violet: ["#9C8CFF", "#7967FF", "#4A39B8"],
  aqua: ["#8FE6FB", "#36C9F2", "#14719A"],
  blend: ["#B0A3FF", "#6E8BFF", "#2B3C8F"],
  warm: ["#FFC9E2", "#F478C0", "#8E2C5E"],
} as const;

export type Palette = keyof typeof PALETTES;

/**
 * Объёмная 3D-иконка: градиентная «пьедестальная» плитка со скосом,
 * блеском сверху, мягкой тенью и светящимся ореолом.
 */
export default function IconTile({
  icon,
  palette = "violet",
  className,
  size = "md",
}: {
  icon: ReactNode;
  palette?: Palette;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const [light, mid, deep] = PALETTES[palette];
  const box = size === "lg" ? "h-16 w-16" : size === "sm" ? "h-11 w-11" : "h-14 w-14";
  const radius = size === "lg" ? "rounded-[1.4rem]" : size === "sm" ? "rounded-[0.9rem]" : "rounded-[1.15rem]";

  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center", box, radius, className)}
      style={{
        background: `linear-gradient(158deg, ${light} 0%, ${mid} 44%, ${deep} 100%)`,
        boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.55), inset 0 -3px 8px rgba(0,0,0,0.35), 0 14px 30px -12px ${mid}cc, 0 3px 8px -4px rgba(5,7,18,0.9)`,
      }}
    >
      {/* блик */}
      <span
        className="pointer-events-none absolute inset-[2px] rounded-[inherit] opacity-70"
        style={{
          background: `linear-gradient(180deg, rgba(255,255,255,0.42), rgba(255,255,255,0) 58%)`,
          borderRadius: "inherit",
        }}
      />
      {/* нижняя фаска */}
      <span
        className="pointer-events-none absolute inset-x-[6%] bottom-[3px] h-[26%] rounded-full opacity-45"
        style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.25), transparent)` }}
      />
      <span className="relative text-white drop-shadow-[0_2px_4px_rgba(20,10,60,0.5)]">{icon}</span>
    </span>
  );
}
