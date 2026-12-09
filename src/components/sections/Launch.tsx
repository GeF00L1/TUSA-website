import { ArrowUpRight, MapPin, Rocket } from "lucide-react";
import { Floater, GlassBubble, OrbHeart, Sphere } from "@/components/hero/objects";
import { Button, Reveal } from "@/components/ui";
import { usePointerParallax, useReducedMotion } from "@/lib/hooks";

export default function Launch({ onLaunch }: { onLaunch: () => void }) {
  const reduced = useReducedMotion();
  const ref = usePointerParallax<HTMLDivElement>(!reduced);

  return (
    <section
      id="launch"
      ref={ref}
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="launch-title"
    >
      {/* фоновая 3D-композиция */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute left-1/2 top-1/2 h-[46rem] w-[80rem] max-w-[110vw] -translate-x-1/2 -translate-y-1/2 blur-[90px]"
          style={{
            background:
              "radial-gradient(ellipse at 30% 40%, rgba(121,103,255,0.42), transparent 60%), radial-gradient(ellipse at 72% 60%, rgba(54,201,242,0.3), transparent 62%)",
          }}
        />
        <div className="mesh-grid opacity-40" />

        <Floater depth={14} className="left-[2%] top-[14%] w-[18%] max-w-[9rem]" dur={12} dy={-18}>
          <Sphere className="w-full opacity-90" hue="violet" />
        </Floater>
        <Floater depth={20} className="right-[3%] top-[10%] w-[13%] max-w-[6rem]" dur={14} delay={1} dy={-20}>
          <Sphere className="w-full opacity-80" hue="aqua" />
        </Floater>
        <Floater depth={10} className="left-[12%] bottom-[12%] w-[16%] max-w-[7rem]" dur={11} delay={0.6} dy={-14}>
          <GlassBubble className="w-full opacity-70" />
        </Floater>
        <Floater depth={16} className="right-[14%] bottom-[16%] w-[10%] max-w-[5rem]" dur={9.5} delay={1.4} dy={-12}>
          <Sphere className="w-full opacity-70" hue="light" />
        </Floater>
        <Floater depth={24} className="left-[38%] top-[8%] w-[8%] max-w-[4rem] opacity-90" dur={13} delay={0.3} dy={-16}>
          <OrbHeart className="w-full drop-shadow-[0_16px_30px_rgba(90,72,224,0.5)]" />
        </Floater>
      </div>

      <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-aqua shadow-[0_0_10px_rgba(121,103,255,0.9)]" />
              Скоро запуск
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h2
              id="launch-title"
              className="mt-6 text-balance font-display text-[clamp(2.1rem,7vw,4.4rem)] font-extrabold leading-[1.02] text-light"
            >
              Хватит оценивать.
              <br />
              <span className="text-gradient">Пора знакомиться</span>
            </h2>
          </Reveal>

          <Reveal delay={170}>
            <p className="mx-auto mt-7 max-w-xl text-pretty text-[clamp(1rem,1.9vw,1.18rem)] leading-[1.65] text-muted">
              ТУСА создаётся для тех, кто хочет находить людей, общаться и проводить время вместе.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                className="btn-block sm:w-auto"
                onClick={onLaunch}
                icon={<ArrowUpRight size={17} strokeWidth={2.4} />}
              >
                Следи за запуском
              </Button>
              <span className="flex items-center gap-2 text-[0.85rem] text-muted/80">
                <MapPin size={14} strokeWidth={2.4} className="text-brand" />
                Первый запуск — Новосибирск
              </span>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="glass mx-auto mt-12 flex max-w-xl flex-col items-center gap-4 rounded-[1.75rem] px-6 py-6 text-left sm:flex-row sm:gap-5 sm:px-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[1rem] bg-gradient-to-b from-brand to-brand-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_26px_-12px_rgba(121,103,255,0.9)]">
                <Rocket size={22} strokeWidth={2.2} className="text-white" />
              </span>
              <p className="text-[0.9rem] leading-relaxed text-muted">
                Регистрация пока не открыта — мы не собираем адреса и обещания. Когда ТУСА будет готова к
                запуску, мы объявим об этом публично.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
