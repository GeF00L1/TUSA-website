import { ArrowUp } from "lucide-react";
import { Logo, Wordmark } from "@/components/ui";
import { useScrollTo } from "@/lib/hooks";

const NAV = [
  { id: "about", label: "О проекте" },
  { id: "features", label: "Возможности" },
  { id: "interface", label: "Интерфейс" },
  { id: "safety", label: "Безопасность" },
  { id: "roadmap", label: "Этапы запуска" },
  { id: "faq", label: "Вопросы" },
];

export default function Footer({ onLaunch }: { onLaunch: () => void }) {
  const scrollTo = useScrollTo();

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#080a12]/80 pt-16 pb-28 backdrop-blur-xl sm:pb-10">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(121,103,255,0.55), rgba(54,201,242,0.4), transparent)" }}
      />

      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:gap-10">
          {/* бренд */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Logo size={40} />
              <Wordmark />
            </div>
            <p className="mt-5 text-[0.92rem] leading-relaxed text-muted">
              ТУСА — пространство для новых знакомств, общения и общих интересов.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-[0.75rem] text-muted/80">
              <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_8px_#7967FF]" />
              Проект в разработке · первый запуск в Новосибирске
            </p>
          </div>

          {/* навигация */}
          <nav aria-label="Навигация в подвале">
            <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.16em] text-light/70">
              Разделы
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(n.id)}
                    className="text-[0.92rem] text-muted transition-colors hover:text-light"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* контакты-заглушки */}
          <div>
            <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.16em] text-light/70">
              Контакты
            </h3>
            <p className="mt-5 text-[0.92rem] leading-relaxed text-muted">
              Контакты команды появятся ближе к запуску. Пока о проекте можно узнать на этой странице.
            </p>
            <button
              type="button"
              onClick={onLaunch}
              className="mt-5 text-[0.92rem] font-semibold text-aqua transition-colors hover:text-light"
            >
              О запуске →
            </button>
          </div>

          {/* наверх */}
          <div className="flex items-start justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Наверх"
              className="grid h-12 w-12 place-items-center rounded-[1rem] border border-white/[0.09] bg-white/[0.04] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:text-light"
            >
              <ArrowUp size={18} strokeWidth={2.3} />
            </button>
          </div>
        </div>

        <div className="hair my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-[0.8rem] text-muted/70">© 2026 ТУСА. Все права на бренд защищены.</p>
          <p className="text-[0.8rem] text-muted/50">
            Здесь не оценивают. Здесь знакомятся.
          </p>
        </div>
      </div>
    </footer>
  );
}
