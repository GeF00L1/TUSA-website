import { OrbHeart } from "@/components/hero/objects";
import { Reveal } from "@/components/ui";

/**
 * Крупная типографическая пауза между смысловыми блоками —
 * главная фраза бренда.
 */
export default function Philosophy() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28" aria-labelledby="philosophy-title">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 opacity-45 blur-[80px]"
        style={{
          background: "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(121,103,255,0.45), transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="absolute inset-0 opacity-70"
              style={{
                background:
                  "linear-gradient(160deg, rgba(121,103,255,0.16), rgba(54,201,242,0.08) 55%, rgba(16,20,35,0.6))",
              }}
            />

            {/* декоративные сердца по краям */}
            <OrbHeart
              className="pointer-events-none absolute -left-8 top-1/2 hidden w-40 -translate-y-1/2 opacity-30 lg:block"
              aria-hidden="true"
            />
            <OrbHeart
              className="pointer-events-none absolute -right-10 top-1/2 hidden w-44 -translate-y-1/2 opacity-25 lg:block"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-center gap-6">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-aqua shadow-[0_0_10px_rgba(121,103,255,0.9)]" />
                Философия бренда
              </span>

              <h2
                id="philosophy-title"
                className="text-balance font-display text-[clamp(1.7rem,5.6vw,3.2rem)] font-extrabold leading-[1.08]"
              >
                <span className="text-light">Здесь не оценивают.</span>{" "}
                <span className="text-gradient">Здесь знакомятся</span>
              </h2>

              <p className="max-w-xl text-pretty text-[0.98rem] leading-relaxed text-muted">
                Один принцип, на котором строится всё остальное: интересы, сообщества и живое общение вместо
                баллов и сравнения людей между собой.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
