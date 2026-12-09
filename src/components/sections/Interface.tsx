import { Info, ChevronRight } from "lucide-react";
import Phone from "@/components/phone/Phone";
import { ChatScreen, CommunityScreen, DiscoverScreen, EventsScreen, ProfileScreen } from "@/components/phone/Screens";
import { Reveal, SectionHeading } from "@/components/ui";

function Stage({
  children,
  title,
  text,
  tilt = 0,
  raised = false,
  alt,
  delay = 0,
}: {
  children: React.ReactNode;
  title: string;
  text: string;
  tilt?: number;
  raised?: boolean;
  alt: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="flex w-[16.5rem] shrink-0 snap-center flex-col items-center sm:w-auto sm:shrink"
    >
      <Phone tilt={tilt} raised={raised} alt={alt} className="w-full max-w-[14.5rem] sm:max-w-[15.5rem]">
        {children}
      </Phone>
      <div className="mt-7 max-w-[17rem] text-center">
        <h3 className="font-display text-[1.05rem] font-bold text-light">{title}</h3>
        <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">{text}</p>
      </div>
    </Reveal>
  );
}

function ConceptBadge() {
  return (
    <Reveal delay={260}>
      <p className="mx-auto mt-12 flex max-w-2xl items-start justify-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-5 py-4 text-center text-[0.85rem] leading-relaxed text-muted">
        <Info size={16} strokeWidth={2.3} className="mt-0.5 shrink-0 text-aqua" />
        <span>
          <span className="font-semibold text-light/90">Концепция интерфейса.</span> Экраны показывают
          направление продукта — финальный вид интерфейса может измениться к запуску.
        </span>
      </p>
    </Reveal>
  );
}

export default function Interface() {
  return (
    <section id="interface" className="relative overflow-hidden py-20 sm:py-28 lg:py-32" aria-labelledby="interface-title">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/4 h-[36rem] opacity-50 blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(121,103,255,0.3), transparent 70%), radial-gradient(ellipse 40% 40% at 20% 70%, rgba(54,201,242,0.22), transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          titleId="interface-title"
          eyebrow="Интерфейс"
          title={
            <>
              Твоя новая <span className="text-gradient">точка общения</span>
            </>
          }
          lead="Никаких рейтингов и оценок анкет — только интересы, разговоры и планы. Ниже — представление того, как ТУСА может выглядеть внутри."
        />

        {/* подсказка о горизонтальной прокрутке на мобильных */}
        <p className="mt-12 flex items-center justify-center gap-2 text-[0.78rem] uppercase tracking-[0.16em] text-muted/60 sm:hidden">
          листайте макеты
          <ChevronRight size={14} strokeWidth={2.4} className="animate-pulse" />
        </p>

        {/* первая линия макетов */}
        <div className="no-bar -mx-4 mt-8 flex snap-x snap-mandatory gap-10 overflow-x-auto px-4 pb-4 sm:mx-0 sm:mt-20 sm:grid sm:grid-cols-2 sm:items-end sm:justify-items-center sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          <Stage
            tilt={-4}
            delay={0}
            alt="Концепция экрана поиска людей по интересам в приложении ТУСА"
            title="Поиск людей"
            text="Люди рядом с общими интересами — без оценок и баллов."
          >
            <DiscoverScreen />
          </Stage>

          <Stage
            raised
            delay={120}
            alt="Концепция карточки профиля в приложении ТУСА"
            title="Карточка профиля"
            text="О человеке рассказывает то, что он любит, а не цифра рейтинга."
          >
            <ProfileScreen />
          </Stage>

          <Stage
            tilt={4}
            delay={240}
            alt="Концепция экрана переписки в приложении ТУСА"
            title="Переписка"
            text="Спокойный живой диалог, с которого начинается знакомство."
          >
            <ChatScreen />
          </Stage>
        </div>

        {/* вторая линия макетов */}
        <div className="no-bar -mx-4 mt-12 flex snap-x snap-mandatory gap-10 overflow-x-auto px-4 pb-4 sm:mx-0 sm:mt-20 sm:grid sm:grid-cols-2 sm:items-end sm:justify-items-center sm:gap-10 sm:overflow-visible sm:px-0 lg:mx-auto lg:max-w-[62%]">
          <Stage
            tilt={-3}
            delay={60}
            alt="Концепция экрана сообщества в приложении ТУСА"
            title="Сообщество"
            text="Темы, обсуждения и совместные планы в одном месте."
          >
            <CommunityScreen />
          </Stage>

          <Stage
            tilt={3}
            delay={180}
            alt="Концепция экрана мероприятий в приложении ТУСА"
            title="Мероприятия"
            text="Компания для прогулки, кино или квиза собирается в пару касаний."
          >
            <EventsScreen />
          </Stage>
        </div>

        <ConceptBadge />
      </div>
    </section>
  );
}
