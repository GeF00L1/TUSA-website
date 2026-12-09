import { ArrowRight, ArrowDown, Sparkles } from "lucide-react";
import HeroScene from "@/components/hero/HeroScene";
import { Button, Reveal } from "@/components/ui";
import { useScrollTo } from "@/lib/hooks";

export default function Hero() {
  const scrollTo = useScrollTo();

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-10 sm:pt-32 lg:pt-40 lg:pb-24"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid w-full max-w-[84rem] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-8 lg:px-10">
        {/* левая колонка */}
        <div className="relative z-10 flex flex-col items-start gap-7">
          <Reveal>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.045] py-2 pl-2 pr-4 backdrop-blur-md">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-brand to-brand-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_14px_-6px_rgba(121,103,255,0.9)]">
                <Sparkles size={13} className="text-white" strokeWidth={2.6} />
              </span>
              <span className="text-[0.78rem] font-semibold tracking-[0.02em] text-muted">
                Новое пространство для общения
              </span>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={80}>
              <h1
                id="hero-title"
                className="text-balance font-display text-[clamp(2.35rem,8.6vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em]"
              >
                <span className="text-light">Надоели </span>
                <span className="text-gradient">оценки</span>
                <span className="text-light"> к анкете?</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="max-w-xl text-pretty text-[clamp(1rem,2.2vw,1.2rem)] leading-[1.6] text-muted">
                Бесконечные оценки, баллы и соревнования за внимание? Может, пора по-другому?
              </p>
            </Reveal>

            <Reveal delay={220}>
              <p className="max-w-xl text-pretty text-[clamp(1rem,1.9vw,1.1rem)] leading-[1.65] text-light/80">
                <strong className="font-display font-bold text-light">ТУСА</strong> — место, где можно найти
                своих людей, общаться по интересам и знакомиться без необходимости кому-то что-то доказывать.
              </p>
            </Reveal>
          </div>

          <Reveal delay={300}>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button
                className="btn-block sm:w-auto"
                onClick={() => scrollTo("launch")}
                icon={<ArrowRight size={17} strokeWidth={2.4} />}
              >
                Скоро здесь будет ТУСА
              </Button>
              <Button
                variant="glass"
                className="btn-block sm:w-auto"
                onClick={() => scrollTo("about")}
                icon={<ArrowDown size={17} strokeWidth={2.4} />}
              >
                Узнать о проекте
              </Button>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.8rem] text-muted/80">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_8px_#7967FF]" />
                Первый запуск — Новосибирск
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_8px_#36C9F2]" />
                Проект в разработке
              </span>
            </div>
          </Reveal>
        </div>

        {/* правая колонка — 3D-композиция */}
        <Reveal delay={120} className="relative">
          <HeroScene />
        </Reveal>
      </div>
    </section>
  );
}
