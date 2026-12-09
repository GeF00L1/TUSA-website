import { type ButtonHTMLAttributes, type ElementType, type ReactNode, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useBodyLock, useInView } from "@/lib/hooks";

/* ------------------------------------------------------------------ */
/* Логотип                                                            */
/* ------------------------------------------------------------------ */

export function Logo({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Логотип ТУСА"
      fill="none"
    >
      <defs>
        <linearGradient id="tusa-mark" x1="2" y1="1" x2="30" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B7BFF" />
          <stop offset="0.5" stopColor="#7967FF" />
          <stop offset="1" stopColor="#36C9F2" />
        </linearGradient>
        <linearGradient id="tusa-gloss" x1="16" y1="1" x2="16" y2="16" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9.5" fill="url(#tusa-mark)" />
      <rect width="32" height="15" rx="9" fill="url(#tusa-gloss)" opacity="0.55" />
      {/* сердце-дружба с хвостиком сообщения */}
      <path
        d="M16.6 22.9c-.34 0-.66-.12-.9-.36C10.9 18.2 8.7 15.2 8.7 12.4c0-2.72 2.08-4.8 4.68-4.8 1.3 0 2.42.55 3.22 1.45.8-.9 1.92-1.45 3.22-1.45 2.6 0 4.68 2.08 4.68 4.8 0 2.8-2.2 5.8-7 10.14-.24.24-.56.36-.9.36Z"
        fill="#F5F6FF"
        fillOpacity="0.96"
      />
      <path
        d="M19.2 20.9c.6 1.36 1.78 2.2 3.28 2.2 1.5 0 2.68-.84 3.28-2.2.1-.24-.16-.44-.4-.3-.9.5-1.86.7-2.88.7-1.02 0-1.98-.2-2.88-.7-.24-.14-.5.06-.4.3Z"
        fill="#F5F6FF"
        fillOpacity="0.55"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.03em] text-light",
        className,
      )}
    >
      ТУСА
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Кнопки                                                             */
/* ------------------------------------------------------------------ */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "glass";
  size?: "md" | "sm";
  icon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "btn",
        variant === "primary" ? "btn-primary" : "btn-glass",
        size === "sm" && "btn-sm",
        className,
      )}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
        {icon}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Обёртка для появления при скролле                                  */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header" | "article" | "span";
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", inView && "is-in", className)}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Заголовок секции                                                   */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
  titleId,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  className?: string;
  /** id заголовка — на него ссылается aria-labelledby у секции */
  titleId?: string;
}) {
  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-5",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Reveal>
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-aqua shadow-[0_0_10px_rgba(121,103,255,0.9)]" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={90}>
        <h2
          id={titleId}
          className="text-balance text-[clamp(1.9rem,5.2vw,3.4rem)] font-extrabold leading-[1.06] text-light"
        >
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={170}>
          <p className="text-pretty text-[clamp(1rem,1.6vw,1.15rem)] leading-relaxed text-muted">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Модальное окно                                                     */
/* ------------------------------------------------------------------ */

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => panelRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-[#05060c]/80 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="glass relative w-full max-w-lg rounded-[1.75rem] p-7 outline-none sm:p-9"
      >
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(121,103,255,0.55), transparent 70%)" }}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-brand/40 hover:text-light"
        >
          <X size={16} strokeWidth={2.2} />
        </button>
        {children}
      </div>
    </div>
  );
}
