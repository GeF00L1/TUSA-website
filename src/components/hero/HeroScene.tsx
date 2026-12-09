import { MessageCircle, Sparkles, Users, Heart, MapPin } from "lucide-react";
import { AvatarOrb, Floater, GlassBubble, OrbHeart, Sphere } from "@/components/hero/objects";
import { usePointerParallax, useReducedMotion } from "@/lib/hooks";

/**
 * Композиция первого экрана: 3D-сердце в центре, вокруг — парящие
 * карточки профилей, пузырьки сообщений, светящиеся сферы.
 * Все объекты собраны в одну сцену и реагируют на курсор.
 */
export default function HeroScene() {
  const reduced = useReducedMotion();
  const ref = usePointerParallax<HTMLDivElement>(!reduced);

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-[36rem] select-none sm:aspect-[5/5.4] lg:max-w-[38rem]"
      aria-hidden="true"
    >
      {/* мягкий свет сцены */}
      <div
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(circle at 45% 40%, rgba(121,103,255,0.5), rgba(54,201,242,0.16) 52%, transparent 72%)",
        }}
      />
      <div className="mesh-grid opacity-60" />

      {/* орбиты */}
      <div
        className="spin-slow absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
        style={{ boxShadow: "inset 0 0 60px rgba(121,103,255,0.12)" }}
      >
        <span className="absolute left-[8%] top-[46%] h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_12px_#36C9F2]" />
      </div>
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/15"
        style={{ transform: "translate(-50%,-50%) rotate(18deg) scaleY(0.42)" }}
      />

      {/* сферы фона */}
      <Floater depth={9} className="left-[6%] top-[16%] w-[15%]" dur={11} dy={-10}>
        <Sphere className="w-full opacity-80" hue="light" />
      </Floater>
      <Floater depth={12} className="right-[4%] top-[6%] w-[19%]" dur={13} delay={1.2} dy={-14}>
        <Sphere className="w-full opacity-90" hue="aqua" />
      </Floater>
      <Floater depth={7} className="right-[10%] bottom-[10%] w-[12%]" dur={10} delay={0.6} dy={-12}>
        <GlassBubble className="w-full opacity-70" />
      </Floater>
      <Floater depth={6} className="left-[16%] bottom-[14%] w-[9%]" dur={9.5} delay={2}>
        <GlassBubble className="w-full opacity-50" />
      </Floater>

      {/* центральный объект — сердце */}
      <Floater depth={26} className="left-1/2 top-[46%] w-[46%]" dur={9} dy={-18} r1="3deg">
        <div className="relative -translate-x-1/2 -translate-y-1/2">
          <OrbHeart className="w-full drop-shadow-[0_30px_60px_rgba(90,72,224,0.5)]" />
        </div>
      </Floater>

      {/* связи между объектами (за карточками) */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 400 400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="link" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7967FF" stopOpacity="0.7" />
            <stop offset="1" stopColor="#36C9F2" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path d="M110 130C160 170 250 210 320 170" stroke="url(#link)" strokeWidth="1.4" strokeDasharray="3 7" />
        <path d="M120 300C170 270 210 250 250 235" stroke="url(#link)" strokeWidth="1.4" strokeDasharray="3 7" />
      </svg>

      {/* карточка профиля (слева сверху) */}
      <Floater depth={38} className="left-[-2%] top-[7%] w-[54%] sm:w-[52%]" dur={10.5} dy={-14} r0="-7deg" r1="-9deg">
        <div className="glass rounded-[1.4rem] p-3.5 sm:p-4">
          <div className="flex items-center gap-3">
            <AvatarOrb initials="ЛК" hue={0} className="h-9 w-9 text-[0.65rem] sm:h-12 sm:w-12 sm:text-[0.8rem]" />
            <div className="min-w-0">
              <p className="truncate font-display text-[0.9rem] font-bold text-light">Лена</p>
              <p className="flex items-center gap-1 text-[0.7rem] text-muted">
                <MapPin size={11} strokeWidth={2.4} /> Новосибирск
              </p>
            </div>
            <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-brand to-brand-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
              <Heart size={13} className="text-white" strokeWidth={2.4} />
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="chip !text-[0.65rem] !text-light/80">музыка</span>
            <span className="chip !text-[0.65rem] !text-light/80">настолки</span>
            <span className="chip !text-[0.65rem] !text-light/80">фото</span>
          </div>
        </div>
      </Floater>

      {/* карточка сообщества (справа) */}
      <Floater
        depth={34}
        className="right-[-4%] top-[36%] w-[50%] sm:w-[46%]"
        dur={12}
        delay={0.8}
        dy={-16}
        r0="6deg"
        r1="8deg"
      >
        <div className="glass rounded-[1.4rem] p-3.5 sm:p-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-[0.8rem] bg-gradient-to-br from-aqua/25 to-brand/25 ring-1 ring-inset ring-white/15">
              <Users size={16} className="text-aqua" strokeWidth={2.3} />
            </span>
            <p className="font-display text-[0.85rem] font-bold leading-tight text-light">
              Сообщество
              <span className="block text-[0.7rem] font-semibold text-muted">по интересам</span>
            </p>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-3/5 rounded-full bg-white/[0.07]" />
          </div>
        </div>
      </Floater>

      {/* переписка (слева снизу) */}
      <Floater depth={30} className="bottom-[6%] left-[-4%] w-[62%] sm:w-[58%]" dur={11.5} delay={1.6} dy={-12} r0="-4deg" r1="-6deg">
        <div className="space-y-2.5">
          <div
            className="max-w-[86%] rounded-[1.1rem] rounded-bl-[0.35rem] px-3.5 py-2.5 text-[0.78rem] leading-snug text-light/90 backdrop-blur-md"
            style={{
              background: "linear-gradient(165deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22), 0 16px 32px -22px rgba(3,5,12,1)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            Пойдём гулять в пятницу?
          </div>
          <div
            className="ml-auto max-w-[78%] rounded-[1.1rem] rounded-br-[0.35rem] px-3.5 py-2.5 text-[0.78rem] leading-snug text-white"
            style={{
              background: "linear-gradient(160deg, #8B7BFF, #5A48E0)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 0 rgba(31,22,92,0.5), 0 16px 30px -16px rgba(121,103,255,0.8)",
            }}
          >
            Я за! Во сколько?
          </div>
          <div className="flex items-center gap-2 pl-1">
            <AvatarOrb initials="МД" hue={1} className="h-6 w-6 text-[0.5rem]" />
            <span className="flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-aqua" />
              ))}
            </span>
          </div>
        </div>
      </Floater>

      {/* плавающий бейдж «без оценок» */}
      <Floater depth={44} className="right-[2%] top-[16%] w-[46%] sm:w-[40%]" dur={8.5} delay={0.4} dy={-10} r0="4deg" r1="6deg">
        <div
          className="flex items-center gap-2 rounded-full px-3 py-2 backdrop-blur-md"
          style={{
            background: "linear-gradient(165deg, rgba(54,201,242,0.22), rgba(121,103,255,0.16))",
            border: "1px solid rgba(255,255,255,0.16)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25), 0 14px 30px -18px rgba(54,201,242,0.7)",
          }}
        >
          <Sparkles size={13} className="shrink-0 text-aqua" strokeWidth={2.4} />
          <span className="truncate font-display text-[0.7rem] font-bold uppercase tracking-[0.1em] text-light">
            Без оценок
          </span>
        </div>
      </Floater>

      {/* бейдж «живое общение» */}
      <Floater depth={18} className="bottom-[2%] right-[6%] hidden sm:block" dur={9.8} delay={1.1} dy={-9}>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#111525]/80 px-3 py-2 backdrop-blur-md">
          <MessageCircle size={13} className="text-brand" strokeWidth={2.4} />
          <span className="text-[0.7rem] font-semibold text-muted">живое общение</span>
        </div>
      </Floater>

    </div>
  );
}
