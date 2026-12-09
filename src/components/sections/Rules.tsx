import { Check, X, TrendingDown, TrendingUp } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

const OLD = [
  { t: "Оценки анкет", d: "Анкета превращается в объект для оценивания" },
  { t: "Бесконечное сравнение", d: "Люди конкурируют друг с другом за внимание" },
  { t: "Погоня за баллами", d: "Важно выглядеть хорошо, а не быть собой" },
  { t: "Поверхностное внимание", d: "Первое впечатление решает всё — и на этом всё заканчивается" },
];

const NEW = [
  { t: "Общие интересы", d: "Знакомство начинается с того, что вас объединяет" },
  { t: "Живое общение", d: "Разговоры, обсуждения и совместные планы" },
  { t: "Новые друзья", d: "Знакомства без цели кому-то понравиться" },
  { t: "Сообщества", d: "Темы, активности и совместные занятия" },
];

function Row({
  item,
  variant,
}: {
  item: { t: string; d: string };
  variant: "old" | "new";
}) {
  const isNew = variant === "new";
  return (
    <div className="group/item flex gap-3.5 rounded-2xl p-3 transition-colors duration-400 sm:p-3.5">
      <span
        className={cn(
          "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full transition-transform duration-400 group-hover/item:scale-110",
          isNew
            ? "bg-gradient-to-b from-brand to-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_18px_-10px_rgba(121,103,255,0.9)]"
            : "bg-white/[0.06] text-muted/70 ring-1 ring-inset ring-white/[0.06]",
        )}
      >
        {isNew ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
      </span>
      <span className="block">
        <span
          className={cn(
            "block font-display text-[1rem] font-bold leading-snug sm:text-[1.05rem]",
            isNew ? "text-light" : "text-light/70",
          )}
        >
          {item.t}
        </span>
        <span className={cn("mt-1 block text-[0.86rem] leading-relaxed", isNew ? "text-muted" : "text-muted/75")}>
          {item.d}
        </span>
      </span>
    </div>
  );
}

export default function Rules() {
  return (
    <section id="rules" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="rules-title">
      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="rules-title"
          eyebrow="Пора менять правила"
          title={
            <>
              Люди — <span className="text-gradient">не оценки</span>
            </>
          }
          lead="Знакомство не должно начинаться с соревнования за баллы. Важнее то, что у вас общего, о чём вы можете поговорить и чем хотите заниматься."
        />

        <div className="relative mt-12 grid gap-5 sm:mt-16 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-6">
          {/* старый подход */}
          <Reveal className="lg:max-w-none">
            <article className="card-dim h-full overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-[0.9rem] bg-white/[0.05] text-muted/70 ring-1 ring-inset ring-white/[0.08]">
                    <TrendingDown size={18} strokeWidth={2.4} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-light/65 sm:text-xl">Старый подход</h3>
                </div>
                <span className="chip !text-[0.65rem] uppercase tracking-[0.12em]">как обычно</span>
              </div>

              {/* приглушённый «рейтинг» */}
              <div className="mt-6 rounded-2xl border border-white/[0.05] bg-[#0d101c]/70 p-4">
                <div className="flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-muted/70">
                  <span>Анкета</span>
                  <span>Оценка</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full w-1/2 rounded-full bg-muted/25" />
                  </div>
                  <span className="font-display text-sm font-bold text-muted/40">6.4</span>
                </div>
                <p className="mt-3 text-[0.78rem] leading-relaxed text-muted/45">
                  Число вместо человека. Дальше — сравнение, тревога и усталость.
                </p>
              </div>

              <ul className="mt-6 flex flex-col gap-1.5">
                {OLD.map((item, i) => (
                  <Reveal as="li" key={item.t} delay={i * 70}>
                    <Row item={item} variant="old" />
                  </Reveal>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* разделитель */}
          <Reveal delay={140} className="hidden items-center lg:flex">
            <div className="flex h-full flex-col items-center justify-center gap-3 px-1">
              <span className="h-16 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
              <span className="grid h-12 w-12 place-items-center rounded-full border border-brand/30 bg-gradient-to-b from-brand/25 to-aqua/10 font-display text-xs font-extrabold uppercase tracking-[0.08em] text-light shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                vs
              </span>
              <span className="h-16 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
            </div>
          </Reveal>

          {/* подход ТУСА */}
          <Reveal delay={200} className="lg:max-w-none">
            <article
              className="relative h-full overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02) 45%, rgba(255,255,255,0) 100%), linear-gradient(180deg, #1d2340, #141929)",
                border: "1px solid rgba(139,123,255,0.3)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.14), 0 34px 70px -40px rgba(3,5,14,1), 0 16px 60px -34px rgba(121,103,255,0.6)",
              }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-[60px]"
                style={{ background: "radial-gradient(circle, rgba(121,103,255,0.55), transparent 70%)" }}
              />

              <div className="relative flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-[0.9rem] text-white"
                    style={{
                      background: "linear-gradient(180deg, #8B7BFF, #5A48E0)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.4), 0 10px 22px -10px rgba(121,103,255,0.9)",
                    }}
                  >
                    <TrendingUp size={18} strokeWidth={2.4} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-light sm:text-xl">Подход ТУСА</h3>
                </div>
                <span
                  className="chip !text-[0.65rem] uppercase tracking-[0.12em] !text-aqua"
                  style={{ borderColor: "rgba(54,201,242,0.3)", background: "rgba(54,201,242,0.09)" }}
                >
                  по-новому
                </span>
              </div>

              {/* живая сеть интересов */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f1322]/80 p-4">
                <div className="flex flex-wrap gap-2">
                  {["настольные игры", "музыка", "город", "спорт", "кино", "учёба"].map((tag, i) => (
                    <span
                      key={tag}
                      className="rounded-full px-3 py-1.5 text-[0.75rem] font-semibold text-light/85"
                      style={{
                        background: `linear-gradient(165deg, rgba(139,123,255,${0.28 - i * 0.02}), rgba(54,201,242,${0.14 - i * 0.01}))`,
                        border: "1px solid rgba(255,255,255,0.14)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-3.5 text-[0.78rem] leading-relaxed text-muted">
                  Интересы вместо рейтинга: с них начинается разговор.
                </p>
              </div>

              <ul className="relative mt-6 flex flex-col gap-1.5">
                {NEW.map((item, i) => (
                  <Reveal as="li" key={item.t} delay={i * 70}>
                    <Row item={item} variant="new" />
                  </Reveal>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[0.95rem] leading-relaxed text-muted/80">
            ТУСА не спорит с другими сервисами — она просто предлагает другой путь: знакомиться, а не
            соревноваться.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
