import { Lightbulb, PenTool, FlaskConical, Rocket } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    icon: <Lightbulb size={20} strokeWidth={2.2} />,
    title: "Идея и принципы",
    text: "Формулируем, каким должно быть пространство для общения без оценок, баллов и сравнения людей.",
    status: "в процессе",
  },
  {
    icon: <PenTool size={20} strokeWidth={2.2} />,
    title: "Проектирование продукта",
    text: "Собираем концепты экранов, продумываем сценарии знакомства и правила сообществ.",
    status: "в процессе",
  },
  {
    icon: <FlaskConical size={20} strokeWidth={2.2} />,
    title: "Прототип и проверка",
    text: "Показываем прототип первым группам пользователей и дорабатываем по обратной связи.",
    status: "далее",
  },
  {
    icon: <Rocket size={20} strokeWidth={2.2} />,
    title: "Запуск в Новосибирске",
    text: "Открываем платформу для первого города и расширяем её шаг за шагом.",
    status: "далее",
  },
];

/**
 * Вертикальный таймлайн с прогресс-линией, которая заполняется
 * по мере прокрутки. Без дат: сроки ещё не объявлены.
 */
export default function Roadmap() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const node = wrapRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const anchor = window.innerHeight * 0.72;
      const total = rect.height;
      const passed = anchor - rect.top;
      const next = Math.max(0, Math.min(1, passed / total));
      setProgress((prev) => (Math.abs(prev - next) > 0.005 ? next : prev));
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
    <section id="roadmap" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="roadmap-title">
      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="roadmap-title"
          eyebrow="Этапы запуска"
          title={
            <>
              Как появится <span className="text-gradient">ТУСА</span>
            </>
          }
          lead="Мы движемся по понятным шагам и не объявляем дату раньше времени. Вот как выглядит путь проекта."
        />

        <div ref={wrapRef} className="relative mx-auto mt-14 max-w-3xl sm:mt-16">
          {/* линия */}
          <span
            aria-hidden="true"
            className="absolute left-[1.4rem] top-3 bottom-3 w-px bg-white/[0.09] sm:left-[1.9rem]"
          />
          <span
            aria-hidden="true"
            className="absolute left-[1.4rem] top-3 w-px origin-top bg-gradient-to-b from-brand via-brand to-aqua shadow-[0_0_12px_rgba(121,103,255,0.8)] transition-[height] duration-200 ease-out sm:left-[1.9rem]"
            style={{ height: `calc(${(progress * 100).toFixed(2)}% - 1.5rem)` }}
          />

          <ol className="flex flex-col gap-6 sm:gap-8">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="relative flex gap-5 sm:gap-7">
                  <span
                    className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full sm:h-[3.8rem] sm:w-[3.8rem]"
                    style={{
                      background: "linear-gradient(180deg, #1c2238, #12172a)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.14), 0 14px 28px -18px rgba(3,5,14,1), 0 0 0 6px rgba(9,11,20,1)",
                      color: "var(--color-aqua)",
                    }}
                  >
                    {step.icon}
                  </span>

                  <div className="card-3d flex-1 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-[1.12rem] font-bold leading-snug text-light">
                        <span className="mr-2 text-muted/50">0{i + 1}</span>
                        {step.title}
                      </h3>
                      <span
                        className="ml-auto rounded-full px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-[0.1em]"
                        style={
                          step.status === "в процессе"
                            ? {
                                background: "rgba(54,201,242,0.1)",
                                border: "1px solid rgba(54,201,242,0.3)",
                                color: "#8FE6FB",
                              }
                            : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--color-muted)" }
                        }
                      >
                        {step.status}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-10 max-w-xl text-center text-[0.85rem] leading-relaxed text-muted/70">
            Этапы описаны как план работы над продуктом. Конкретные даты будут объявлены, когда мы убедимся в
            готовности ключевых механик.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
