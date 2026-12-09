import { Search, SlidersHorizontal, Plus, Send, MapPin, Bell, ChevronRight, Heart, CalendarDays, CheckCheck } from "lucide-react";
import { AvatarOrb } from "@/components/hero/objects";
import { cn } from "@/utils/cn";

/* Малые примитивы интерфейса — единый стиль */

function ScreenTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 pt-1.5 pb-3">
      <h4 className="font-display text-[0.95rem] font-extrabold tracking-tight text-light">{children}</h4>
      {right}
    </div>
  );
}

function IconBtn({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-8 w-8 place-items-center rounded-full border border-white/[0.09] bg-white/[0.06] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Tag({ children, active = false }: { children: string; active?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[0.6rem] font-semibold whitespace-nowrap",
        active
          ? "bg-gradient-to-b from-brand to-brand-deep text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
          : "border border-white/[0.09] bg-white/[0.05] text-muted",
      )}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Поиск людей                                                     */
/* ------------------------------------------------------------------ */

const PEOPLE = [
  { n: "Лена", a: "ЛК", hue: 0, tags: ["музыка", "фото"], place: "смотрит концерты" },
  { n: "Артём", a: "АР", hue: 1, tags: ["настолки", "город"], place: "ищет компанию в поход" },
  { n: "Соня", a: "СН", hue: 3, tags: ["кино", "кафе"], place: "обсуждает новинки" },
];

export function DiscoverScreen() {
  return (
    <div className="flex min-h-full flex-col">
      <ScreenTitle
        right={
          <IconBtn>
            <SlidersHorizontal size={14} strokeWidth={2.3} />
          </IconBtn>
        }
      >
        Люди по интересам
      </ScreenTitle>

      <div className="mx-4 flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.05] px-3 py-2.5">
        <Search size={14} strokeWidth={2.4} className="text-muted" />
        <span className="text-[0.68rem] text-muted">Поиск по интересам…</span>
      </div>

      <div className="no-bar mt-3 flex gap-1.5 overflow-x-auto px-4 pb-1">
        <Tag active>Интересы</Tag>
        <Tag>Сообщества</Tag>
        <Tag>Планы</Tag>
      </div>

      <div className="mt-2 flex flex-1 flex-col gap-2.5 px-4 pt-2">
        {PEOPLE.map((p) => (
          <div
            key={p.n}
            className="rounded-[1.1rem] border border-white/[0.07] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-3"
          >
            <div className="flex items-center gap-2.5">
              <AvatarOrb initials={p.a} hue={p.hue} className="h-9 w-9 text-[0.62rem]" />
              <div className="min-w-0 flex-1">
                <p className="text-[0.78rem] font-bold leading-tight text-light">{p.n}</p>
                <p className="truncate text-[0.6rem] text-muted">{p.place}</p>
              </div>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-brand to-brand-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                <Send size={11} strokeWidth={2.6} className="text-white" />
              </span>
            </div>
            <div className="mt-2.5 flex gap-1.5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/[0.08] bg-white/[0.05] px-2 py-[3px] text-[0.56rem] font-semibold text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Карточка профиля                                                */
/* ------------------------------------------------------------------ */

export function ProfileScreen() {
  return (
    <div className="flex min-h-full flex-col">
      <ScreenTitle right={<IconBtn><Bell size={14} strokeWidth={2.3} /></IconBtn>}>Профиль</ScreenTitle>

      <div className="relative mx-4 overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-gradient-to-b from-[#1b2140] to-[#12172a] p-4">
        <div
          className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full blur-2xl"
          style={{ background: "radial-gradient(circle, rgba(121,103,255,0.6), transparent 70%)" }}
        />
        <div className="relative flex items-center gap-3">
          <AvatarOrb initials="ЛК" hue={0} className="h-14 w-14 text-[1rem]" />
          <div className="min-w-0">
            <p className="font-display text-[1rem] font-extrabold leading-tight text-light">Лена</p>
            <p className="mt-0.5 flex items-center gap-1 text-[0.62rem] text-muted">
              <MapPin size={10} strokeWidth={2.4} /> Новосибирск
            </p>
          </div>
        </div>

        <p className="relative mt-3 text-[0.68rem] leading-relaxed text-light/75">
          Люблю живые концерты, плёночные фото и долгие прогулки по городу.
        </p>

        <p className="mt-3.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted/60">Интересы</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["музыка", "фото", "настолки", "кафе", "бег"].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <span
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[0.68rem] font-bold text-white"
            style={{
              background: "linear-gradient(180deg,#8B7BFF,#5A48E0)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 18px -8px rgba(121,103,255,0.9)",
            }}
          >
            Написать
          </span>
          <span className="flex items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.06] px-3.5 py-2.5 text-[0.68rem] font-bold text-light/90">
            <Heart size={12} strokeWidth={2.6} className="text-brand" /> Общее
          </span>
        </div>
      </div>

      <div className="mx-4 mt-3 rounded-[1.1rem] border border-white/[0.07] bg-white/[0.03] p-3">
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted/60">Сообщества</p>
        <div className="mt-2 flex flex-col gap-2">
          {["Прогулки по городу", "Настольные игры"].map((c) => (
            <div key={c} className="flex items-center gap-2 text-[0.68rem] text-light/85">
              <span className="h-6 w-6 rounded-lg bg-gradient-to-br from-brand/45 to-aqua/25" />
              <span className="flex-1 truncate">{c}</span>
              <ChevronRight size={12} className="text-muted/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Сообщество                                                      */
/* ------------------------------------------------------------------ */

export function CommunityScreen() {
  return (
    <div className="flex min-h-full flex-col">
      <div className="relative h-24 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(150deg,#5A48E0 0%,#7967FF 45%,#36C9F2 100%)" }}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.4), transparent 45%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2), transparent 50%)",
          }}
        />
        <ScreenTitle right={<IconBtn className="!bg-white/15 !text-white/80"><Bell size={14} strokeWidth={2.3} /></IconBtn>}>
          <span className="text-white">Сообщество</span>
        </ScreenTitle>
        <div className="relative px-4 pb-3">
          <p className="font-display text-[1.02rem] font-extrabold leading-tight text-white">
            Настольные игры
          </p>
          <p className="mt-1 text-[0.62rem] text-white/75">встречи, обсуждения, новые игроки</p>
        </div>
      </div>

      <div className="no-bar flex gap-1.5 overflow-x-auto px-4 py-3">
        <Tag active>Обсуждения</Tag>
        <Tag>Планы</Tag>
        <Tag>Участники</Tag>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-4">
        <div className="rounded-[1.1rem] border border-white/[0.07] bg-white/[0.04] p-3">
          <div className="flex items-center gap-2">
            <AvatarOrb initials="АР" hue={1} className="h-7 w-7 text-[0.5rem]" />
            <p className="text-[0.7rem] font-bold text-light">Артём</p>
            <span className="ml-auto text-[0.55rem] text-muted/60">2 ч</span>
          </div>
          <p className="mt-2 text-[0.66rem] leading-relaxed text-light/80">
            В субботу собираем партию. Кто хочет присоединиться?
          </p>
          <div className="mt-2.5 flex gap-1.5">
            <span className="rounded-full border border-white/[0.08] bg-white/[0.05] px-2 py-[3px] text-[0.55rem] font-semibold text-muted">
              играть
            </span>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.05] px-2 py-[3px] text-[0.55rem] font-semibold text-muted">
              суббота
            </span>
          </div>
        </div>

        <div
          className="rounded-[1.1rem] p-3"
          style={{
            background: "linear-gradient(160deg, rgba(139,123,255,0.28), rgba(54,201,242,0.12))",
            border: "1px solid rgba(255,255,255,0.14)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/15">
              <CalendarDays size={13} strokeWidth={2.4} className="text-white" />
            </span>
            <p className="text-[0.7rem] font-bold text-white">Встреча сообщества</p>
          </div>
          <p className="mt-2 text-[0.64rem] leading-relaxed text-white/80">
            Суббота, 18:00 · антикафе в центре
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Переписка                                                       */
/* ------------------------------------------------------------------ */

export function ChatScreen() {
  return (
    <div className="flex min-h-full flex-col">
      <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 pb-3 pt-1">
        <AvatarOrb initials="МД" hue={1} className="h-9 w-9 text-[0.62rem]" />
        <div className="min-w-0 flex-1">
          <p className="text-[0.78rem] font-bold leading-tight text-light">Марина</p>
          <p className="flex items-center gap-1 text-[0.58rem] text-aqua">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_6px_#36C9F2]" />
            в сети
          </p>
        </div>
        <IconBtn>
          <Search size={14} strokeWidth={2.3} />
        </IconBtn>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-2 px-4 py-3">
        <div className="max-w-[78%] rounded-[1rem] rounded-bl-[0.3rem] border border-white/[0.09] bg-white/[0.06] px-3 py-2 text-[0.66rem] leading-snug text-light/85">
          Привет! Ты тоже идёшь на встречу сообщества?
        </div>
        <div
          className="ml-auto max-w-[80%] rounded-[1rem] rounded-br-[0.3rem] px-3 py-2 text-[0.66rem] leading-snug text-white"
          style={{
            background: "linear-gradient(160deg,#8B7BFF,#5A48E0)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 16px -8px rgba(121,103,255,0.9)",
          }}
        >
          Да! Давно хотела познакомиться с ребятами
        </div>
        <div className="max-w-[86%] rounded-[1rem] rounded-bl-[0.3rem] border border-white/[0.09] bg-white/[0.06] px-3 py-2 text-[0.66rem] leading-snug text-light/85">
          Отлично, встретимся там. Может, сначала погуляем?
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="text-[0.52rem] text-muted/60">12:04</span>
          <CheckCheck size={11} strokeWidth={2.6} className="text-brand" />
        </div>
      </div>

      <div className="mx-4 mb-2 flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.05] px-2 py-1.5">
        <IconBtn className="!h-7 !w-7">
          <Plus size={12} strokeWidth={2.6} />
        </IconBtn>
        <span className="flex-1 text-[0.64rem] text-muted">Сообщение…</span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-brand to-brand-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
          <Send size={11} strokeWidth={2.6} className="text-white" />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Мероприятия                                                     */
/* ------------------------------------------------------------------ */

const EVENTS = [
  { d: "14", m: "МАР", t: "Прогулка по набережной", p: ["ЛК", "АР", "СН"], tag: "прогулка" },
  { d: "18", m: "МАР", t: "Кино-вечер: обсуждение", p: ["МД", "СН"], tag: "кино" },
  { d: "22", m: "МАР", t: "Квиз для новых знакомых", p: ["АР", "МД", "ЛК"], tag: "квиз" },
];

export function EventsScreen() {
  return (
    <div className="flex min-h-full flex-col">
      <ScreenTitle right={<IconBtn><SlidersHorizontal size={14} strokeWidth={2.3} /></IconBtn>}>Планы рядом</ScreenTitle>

      <div className="no-bar mx-4 flex gap-1.5 overflow-x-auto pb-1">
        <Tag active>Все</Tag>
        <Tag>Сегодня</Tag>
        <Tag>Выходные</Tag>
      </div>

      <div className="mt-2 flex flex-1 flex-col gap-2.5 px-4 pt-2">
        {EVENTS.map((e) => (
          <div
            key={e.t}
            className="flex items-stretch gap-3 overflow-hidden rounded-[1.1rem] border border-white/[0.07] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-3"
          >
            <div
              className="flex w-11 shrink-0 flex-col items-center justify-center rounded-[0.8rem] py-1.5"
              style={{
                background: "linear-gradient(180deg,#8B7BFF,#5A48E0)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4)",
              }}
            >
              <span className="font-display text-[0.85rem] font-extrabold leading-none text-white">{e.d}</span>
              <span className="mt-0.5 text-[0.48rem] font-bold tracking-wider text-white/75">{e.m}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[0.72rem] font-bold leading-snug text-light">{e.t}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="flex -space-x-1.5">
                  {e.p.map((p, i) => (
                    <AvatarOrb
                      key={p}
                      initials={p}
                      hue={i}
                      className="h-5 w-5 text-[0.4rem] ring-2 ring-[#12172a]"
                    />
                  ))}
                </span>
                <span className="text-[0.56rem] text-muted">компания</span>
                <span className="ml-auto rounded-full bg-brand/20 px-2 py-[3px] text-[0.54rem] font-semibold text-brand">
                  {e.tag}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
