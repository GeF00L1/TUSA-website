import { Compass, MessagesSquare, UsersRound, CalendarHeart, ShieldCheck, HeartOff, Bell, UserPlus } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";

/**
 * Проектируемые возможности продукта.
 * Формулировки честные: это планы, а не работающие функции.
 */
const ITEMS: { title: string; text: string; icon: React.ReactNode }[] = [
  {
    title: "Знакомства по интересам",
    text: "Поиск людей не по внешности, а по темам, увлечениям и тому, чем хочется заниматься.",
    icon: <Compass size={18} strokeWidth={2.3} />,
  },
  {
    title: "Спокойные диалоги",
    text: "Чаты без рейтинга сообщений и без гонки за ответом — разговор в своём темпе.",
    icon: <MessagesSquare size={18} strokeWidth={2.3} />,
  },
  {
    title: "Сообщества по темам",
    text: "Группы вокруг музыки, спорта, учёбы, настолок и других общих занятий.",
    icon: <UsersRound size={18} strokeWidth={2.3} />,
  },
  {
    title: "Совместные планы",
    text: "Возможность собрать компанию для прогулки, мероприятия или совместной учёбы.",
    icon: <CalendarHeart size={18} strokeWidth={2.3} />,
  },
  {
    title: "Без оценок анкет",
    text: "Никаких баллов, очков и сортировки людей по «популярности».",
    icon: <HeartOff size={18} strokeWidth={2.3} />,
  },
  {
    title: "Забота о комфорте",
    text: "Уважительные правила сообщества, жалобы, блокировка и контроль приватности.",
    icon: <ShieldCheck size={18} strokeWidth={2.3} />,
  },
];

export default function Capabilities() {
  return (
    <section id="features" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="features-title">
      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="features-title"
          eyebrow="Возможности"
          title={
            <>
              Что появится <span className="text-gradient">внутри ТУСА</span>
            </>
          }
          lead="Мы проектируем набор простых инструментов для общения — без лишних механик, которые превращают знакомство в соревнование."
        />

        <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.055] sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 80} className="h-full">
              <div className="group relative flex h-full flex-col gap-4 bg-[#101423] p-6 transition-colors duration-500 hover:bg-[#161C30] sm:p-7">
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(121,103,255,0.75), rgba(54,201,242,0.55), transparent)",
                  }}
                />
                <span className="grid h-11 w-11 place-items-center rounded-[0.85rem] border border-white/[0.09] bg-gradient-to-b from-brand/25 to-aqua/10 text-aqua shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  {item.icon}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-[1.08rem] font-bold leading-snug text-light">{item.title}</h3>
                  <p className="text-[0.92rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={140}>
          <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[0.85rem] bg-gradient-to-b from-brand to-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_22px_-10px_rgba(121,103,255,0.9)]">
              <UserPlus size={20} strokeWidth={2.3} />
            </span>
            <p className="text-[0.92rem] leading-relaxed text-muted">
              <span className="font-semibold text-light/90">Как попасть в число первых?</span> Регистрация ещё не
              открыта: мы не собираем заранее адреса и телефоны. О старте в Новосибирске объявим публично —
              следите за этой страницей.
            </p>
            <span className="flex shrink-0 items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.04] px-3.5 py-2 text-[0.78rem] font-semibold text-muted sm:ml-auto">
              <Bell size={14} strokeWidth={2.4} className="text-aqua" />
              анонс будет позже
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
