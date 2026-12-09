import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/ui";
import { cn } from "@/utils/cn";

/**
 * Компактная плашка с призывом к действию для мобильных экранов.
 * Появляется после первого экрана и скрывается у финальной секции,
 * чтобы не перекрывать содержание.
 */
export default function MobileCta({ onLaunch }: { onLaunch: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const launch = document.getElementById("launch");
      const past = window.scrollY > window.innerHeight * 0.9;
      let nearEnd = false;
      if (launch) {
        const rect = launch.getBoundingClientRect();
        nearEnd = rect.top < window.innerHeight * 0.75;
      }
      setVisible(past && !nearEnd);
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

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 lg:hidden">
      <div
        className="glass flex items-center gap-3 rounded-[1.35rem] px-4 py-3"
        style={{ boxShadow: "0 22px 44px -22px rgba(3,5,12,1)" }}
      >
        <Logo size={30} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[0.82rem] font-bold leading-tight text-light">
            Скоро здесь будет ТУСА
          </p>
          <p className="truncate text-[0.68rem] text-muted">Первый запуск — Новосибирск</p>
        </div>
        <button
          type="button"
          onClick={onLaunch}
          className={cn("btn btn-primary btn-sm shrink-0 !px-3.5")}
        >
          <span className="relative z-10 flex items-center gap-1.5">
            <Sparkles size={14} strokeWidth={2.5} />
            Подробно
          </span>
        </button>
      </div>
    </div>
  );
}
