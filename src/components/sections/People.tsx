import { Footprints, Compass, MessagesSquare } from "lucide-react";
import NetworkCanvas from "@/components/NetworkCanvas";
import { Reveal } from "@/components/ui";

const MOTIVES = [
  { icon: <Footprints size={16} strokeWidth={2.3} />, text: "Кто-то ищет компанию для прогулки" },
  { icon: <Compass size={16} strokeWidth={2.3} />, text: "Кто-то хочет найти единомышленников" },
  { icon: <MessagesSquare size={16} strokeWidth={2.3} />, text: "А кому-то просто не хватает интересного общения" },
];

export default function People() {
  return (
    <section id="people" className="relative overflow-hidden py-20 sm:py-28 lg:py-36" aria-labelledby="people-title">
      {/* фоновая 3D-сеть точек и линий */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.85]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(9,11,20,0) 0%, rgba(9,11,20,0.85) 62%, #090b14 100%)",
            maskImage: "linear-gradient(180deg, transparent, #000 22%, #000 78%, transparent)",
          }}
        />
        <NetworkCanvas className="absolute inset-0" />
      </div>

      <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-aqua shadow-[0_0_10px_rgba(121,103,255,0.9)]" />
              Для тех, кто хочет найти своих
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h2
              id="people-title"
              className="text-balance font-display text-[clamp(2rem,6.4vw,4rem)] font-extrabold leading-[1.03] text-light"
            >
              Твои люди <span className="text-gradient">где-то рядом</span>
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <p className="text-pretty text-[clamp(1rem,1.9vw,1.18rem)] leading-[1.65] text-muted">
              Кто-то ищет компанию для прогулки. Кто-то хочет найти единомышленников. А кому-то просто не
              хватает интересного общения. Возможно, вы ищете друг друга.
            </p>
          </Reveal>

          <ul className="mt-4 grid w-full gap-3 sm:grid-cols-3">
            {MOTIVES.map((m, i) => (
              <Reveal as="li" key={m.text} delay={i * 110}>
                <div className="glass flex h-full items-center gap-3 rounded-[1.25rem] px-4 py-3.5 text-left">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[0.75rem] bg-gradient-to-b from-brand/40 to-aqua/15 text-aqua ring-1 ring-inset ring-white/10">
                    {m.icon}
                  </span>
                  <span className="text-[0.85rem] font-medium leading-snug text-light/85">{m.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={280}>
            <p className="text-[0.8rem] leading-relaxed text-muted/60">
              Схема выше — абстрактная визуализация связей, а не карта реальных людей.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
