import { HeartHandshake, Flag, Ban, Lock, ShieldCheck, UserCheck, ShieldAlert } from "lucide-react";
import IconTile, { type Palette } from "@/components/IconTile";
import { Reveal, SectionHeading } from "@/components/ui";

const PRINCIPLES: { title: string; text: string; icon: React.ReactNode; palette: Palette }[] = [
  {
    title: "Уважительное общение",
    text: "В ТУСА ценится бережное отношение друг к другу: без оценок внешности, давления и унижений.",
    icon: <HeartHandshake size={22} strokeWidth={2.2} />,
    palette: "violet",
  },
  {
    title: "Жалоба на поведение",
    text: "Возможность сообщить о неподходящем поведении — базовый принцип комфортного пространства.",
    icon: <Flag size={22} strokeWidth={2.2} />,
    palette: "aqua",
  },
  {
    title: "Блокировка контактов",
    text: "Нежелательные контакты можно остановить — без объяснений и без необходимости доказывать что-либо.",
    icon: <Ban size={22} strokeWidth={2.2} />,
    palette: "blend",
  },
  {
    title: "Контроль приватности",
    text: "Кто видит ваш профиль и что о вас доступно другим — решаете вы сами.",
    icon: <Lock size={22} strokeWidth={2.2} />,
    palette: "violet",
  },
];

export default function Safety() {
  return (
    <section id="safety" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="safety-title">
      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="safety-title"
          eyebrow="Безопасность"
          title={
            <>
              Общение должно быть <span className="text-gradient">комфортным</span>
            </>
          }
          lead="Уважение и безопасность — важная часть сообщества ТУСА."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100} className="h-full">
              <article className="card-3d group h-full p-6">
                <IconTile icon={p.icon} palette={p.palette} />
                <h3 className="mt-5 font-display text-[1.1rem] font-bold leading-tight text-light">{p.title}</h3>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* защита личных данных и возрастные границы */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal delay={80}>
            <article
              className="relative h-full overflow-hidden rounded-[1.75rem] p-7 sm:p-9"
              style={{
                background:
                  "linear-gradient(150deg, rgba(54,201,242,0.16), rgba(121,103,255,0.14) 45%, rgba(20,24,41,0.9))",
                border: "1px solid rgba(54,201,242,0.26)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.16), 0 34px 70px -42px rgba(3,5,14,1), 0 16px 60px -34px rgba(54,201,242,0.45)",
              }}
            >
              <div className="relative flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <IconTile icon={<ShieldCheck size={24} strokeWidth={2.2} />} palette="aqua" size="lg" />
                  <h3 className="font-display text-[1.25rem] font-bold leading-tight text-light">
                    Защита личной информации
                  </h3>
                </div>
                <p className="max-w-2xl text-[0.95rem] leading-relaxed text-light/75">
                  Личные данные — не контент для всеобщего просмотра. Мы исходим из того, что в ТУСА
                  публикуется только то, чем человек готов делиться, а остальное остаётся приватным.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="chip !text-aqua/90" style={{ borderColor: "rgba(54,201,242,0.3)", background: "rgba(54,201,242,0.09)" }}>
                    минимизация данных
                  </span>
                  <span className="chip">прозрачные настройки</span>
                  <span className="chip">без продажи данных</span>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={160}>
            <article className="card-3d h-full p-7 sm:p-9">
              <div className="flex items-center gap-4">
                <IconTile icon={<UserCheck size={24} strokeWidth={2.2} />} palette="warm" size="lg" />
                <h3 className="font-display text-[1.25rem] font-bold leading-tight text-light">
                  Возрастные границы
                </h3>
              </div>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
                ТУСА рассчитана на молодёжную аудиторию, поэтому возрастные ограничения закладываются с самого
                начала:
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {[
                  "возрастное ограничение на вход в платформу",
                  "разделение возрастных групп при поиске людей",
                  "защита несовершеннолетних от нежелательных контактов со взрослыми",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[0.92rem] leading-relaxed text-light/80">
                    <ShieldAlert size={17} strokeWidth={2.3} className="mt-0.5 shrink-0 text-aqua" />
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[0.85rem] leading-relaxed text-muted/70">
            Всё описанное выше — проектируемые принципы продукта. Мы честно указываем: механики безопасности
            находятся в разработке и будут доработаны до запуска.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
