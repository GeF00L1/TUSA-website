import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Logo, Wordmark, Button } from "@/components/ui";
import { useBodyLock, useScrolled, useScrollTo } from "@/lib/hooks";
import { cn } from "@/utils/cn";

/** Тонкая линия прогресса чтения по нижней кромке шапки. */
function ScrollProgress({ visible }: { visible: boolean }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setProgress((prev) => (Math.abs(prev - next) > 0.004 ? next : prev));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none block h-[2px] w-full origin-left rounded-full"
      style={{
        transform: `scaleX(${progress.toFixed(3)})`,
        background: "linear-gradient(90deg, #7967FF, #36C9F2)",
        boxShadow: "0 0 12px rgba(121,103,255,0.8)",
        opacity: visible ? 1 : 0,
        transition: "opacity .5s ease",
      }}
    />
  );
}

const NAV = [
  { id: "about", label: "О проекте" },
  { id: "features", label: "Возможности" },
  { id: "interface", label: "Интерфейс" },
  { id: "safety", label: "Безопасность" },
];

export default function Header({ onLaunch }: { onLaunch: () => void }) {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const scrollTo = useScrollTo();
  useBodyLock(open);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollTo(id), open ? 180 : 0);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color,padding] duration-500",
        scrolled
          ? "border-b border-white/[0.07] bg-[#090b14]/72 pt-2 pb-2 backdrop-blur-xl supports-[backdrop-filter]:bg-[#090b14]/62"
          : "border-b border-transparent pt-4 pb-4",
      )}
    >
      <div className="mx-auto flex w-full max-w-[84rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* логотип */}
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-2.5 rounded-2xl pr-2"
          aria-label="ТУСА — на главную"
        >
          <span className="relative">
            <Logo size={38} className="drop-shadow-[0_8px_18px_rgba(121,103,255,0.45)]" />
            <span className="absolute inset-0 rounded-[9.5px] ring-1 ring-inset ring-white/15 transition group-hover:ring-brand/50" />
          </span>
          <span className="flex flex-col items-start leading-none">
            <Wordmark />
            <span className="mt-1 hidden text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted/70 sm:block">
              Novosibirsk
            </span>
          </span>
        </button>

        {/* навигация */}
        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.035] p-1.5 backdrop-blur-md">
            {NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors duration-300",
                    active === item.id ? "text-light" : "text-muted hover:text-light",
                  )}
                >
                  {active === item.id && (
                    <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.14] to-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" />
                  )}
                  <span className="relative" aria-current={active === item.id ? "true" : undefined}>
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={onLaunch}
            icon={<Sparkles size={15} strokeWidth={2.4} />}
          >
            Скоро запуск
          </Button>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-light transition hover:border-brand/40 lg:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
          </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <ScrollProgress visible={scrolled} />
      </div>

      {/* мобильное меню */}
      <div
        id="mobile-nav"
        className={cn(
          "grid overflow-hidden px-4 transition-[grid-template-rows,opacity] duration-400 lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <nav
            aria-label="Мобильная навигация"
            className="glass mt-3 rounded-[1.5rem] p-3 pb-5"
          >
            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    style={{ transitionDelay: `${open ? 90 + i * 55 : 0}ms` }}
                    className={cn(
                      "flex w-full items-center justify-between border-b border-white/[0.06] py-4 text-left font-display text-lg font-bold text-light transition-all duration-500 last:border-0",
                      open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                    )}
                  >
                    {item.label}
                    <span className="text-muted/60">0{i + 1}</span>
                  </button>
                </li>
              ))}
            </ul>
            <Button className="btn-block mt-4" onClick={onLaunch} icon={<Sparkles size={16} />}>
              Скоро запуск
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
