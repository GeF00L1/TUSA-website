import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

const FAQ = [
  {
    q: "ТУСА — это сервис для свиданий?",
    a: "Нет. ТУСА — пространство для дружбы, общения и общих интересов. Мы сознательно не строим продукт вокруг романтического анкетирования и не ставим цель «найти пару» как основную.",
  },
  {
    q: "Будут ли оценки анкет и баллы?",
    a: "Нет. Это принципиальная позиция проекта: человек не превращается в цифру. Вместо рейтингов в ТУСА работают интересы, сообщества и живые разговоры.",
  },
  {
    q: "Когда появится приложение?",
    a: "Дата запуска пока не объявлена. Первый город — Новосибирск. Мы сообщим о старте публично, когда убедимся, что ключевые механики и правила безопасности готовы.",
  },
  {
    q: "Сколько это будет стоить?",
    a: "Модель монетизации ещё проектируется. О решении мы расскажем до запуска — заранее и открыто, без скрытых условий.",
  },
  {
    q: "Кому подходит ТУСА?",
    a: "В первую очередь молодёжи и студентам, которые ищут новых друзей и единомышленников. Платформа предполагает возрастные ограничения и разделение возрастных групп для безопасности несовершеннолетних.",
  },
  {
    q: "Как узнать о запуске первым?",
    a: "Регистрация ещё не открыта, и мы не собираем заранее телефоны и адреса. Следите за этой страницей — здесь появится актуальная информация о старте.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="faq-title">
      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="faq-title"
          eyebrow="Вопросы"
          title={
            <>
              Коротко <span className="text-gradient">о главном</span>
            </>
          }
          lead="Отвечаем честно — в том числе на вопросы, на которые у нас пока нет окончательного ответа."
        />

        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3 sm:mt-16">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 70}>
                <div
                  className={cn(
                    "overflow-hidden rounded-[1.4rem] border transition-colors duration-500",
                    isOpen
                      ? "border-brand/35 bg-gradient-to-b from-[#1a2040] to-[#131829] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_26px_50px_-38px_rgba(3,5,14,1)]"
                      : "border-white/[0.08] bg-white/[0.03]",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-400",
                          isOpen
                            ? "bg-gradient-to-b from-brand to-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                            : "border border-white/[0.09] bg-white/[0.05] text-muted",
                        )}
                      >
                        {isOpen ? <Minus size={15} strokeWidth={2.6} /> : <Plus size={15} strokeWidth={2.6} />}
                      </span>
                      <span
                        className={cn(
                          "flex-1 font-display text-[1.02rem] font-bold leading-snug transition-colors duration-300 sm:text-[1.1rem]",
                          isOpen ? "text-light" : "text-light/80",
                        )}
                      >
                        {item.q}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-5 pb-5 pl-[4.25rem] text-[0.94rem] leading-relaxed text-muted sm:px-6 sm:pb-6 sm:pl-[4.75rem]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
