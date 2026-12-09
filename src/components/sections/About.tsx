import { UserSearch, MessagesSquare, UsersRound, CalendarHeart, ArrowUpRight } from "lucide-react";
import IconTile, { type Palette } from "@/components/IconTile";
import { Reveal, SectionHeading } from "@/components/ui";

const FEATURES: {
  title: string;
  text: string;
  icon: React.ReactNode;
  palette: Palette;
  tags: string[];
}[] = [
  {
    title: "Находи своих",
    text: "Находи людей со схожими интересами и увлечениями — тех, с кем действительно есть о чём поговорить.",
    icon: <UserSearch size={26} strokeWidth={2.2} />,
    palette: "violet",
    tags: ["интересы", "увлечения"],
  },
  {
    title: "Общайся",
    text: "Заводи новые знакомства и поддерживай интересные разговоры — легко, без напряжения и без оценок.",
    icon: <MessagesSquare size={26} strokeWidth={2.2} />,
    palette: "aqua",
    tags: ["диалоги", "знакомства"],
  },
  {
    title: "Вступай в сообщества",
    text: "Объединяйся с людьми, которым интересны те же темы, что и тебе — от музыки до совместных прогулок.",
    icon: <UsersRound size={26} strokeWidth={2.2} />,
    palette: "blend",
    tags: ["сообщества", "темы"],
  },
  {
    title: "Проводите время вместе",
    text: "Находи компанию для прогулок, мероприятий, учёбы и других совместных занятий.",
    icon: <CalendarHeart size={26} strokeWidth={2.2} />,
    palette: "warm",
    tags: ["планы", "досуг"],
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="about-title">
      {/* мягкий фоновый свет */}
      <div
        className="pointer-events-none absolute left-1/2 top-10 h-[28rem] w-[70rem] max-w-[92vw] -translate-x-1/2 opacity-40 blur-[80px]"
        style={{ background: "radial-gradient(ellipse at center, rgba(121,103,255,0.35), transparent 70%)" }}
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="about-title"
          eyebrow="Что такое ТУСА"
          title={
            <>
              Больше, чем <span className="text-gradient">просто знакомство</span>
            </>
          }
          lead="ТУСА собирает вокруг общения: интересы, сообщества и совместные планы. Без рейтингов, лайков к анкете и гонки за вниманием."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 110} className="h-full">
              <article className="card-3d group relative h-full overflow-hidden p-6 sm:p-7">
                {/* ореол при наведении */}
                <div
                  className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full opacity-0 blur-[42px] transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle, rgba(121,103,255,0.7), transparent 70%)" }}
                />
                <div className="relative flex h-full flex-col gap-5">
                  <div className="flex items-start justify-between">
                    <IconTile icon={f.icon} palette={f.palette} size="lg" />
                    <ArrowUpRight
                      size={18}
                      strokeWidth={2.2}
                      className="text-muted/40 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-aqua"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="font-display text-[1.3rem] font-bold leading-tight text-light">{f.title}</h3>
                    <p className="text-[0.95rem] leading-relaxed text-muted">{f.text}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-1">
                    {f.tags.map((t) => (
                      <span key={t} className="chip !py-1 !text-[0.7rem]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
