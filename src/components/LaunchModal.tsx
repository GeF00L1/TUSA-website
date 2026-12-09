import { MapPin, CalendarClock, Smartphone, Bell, Compass, Users, Check } from "lucide-react";
import { Modal } from "@/components/ui";

const FACTS = [
  { icon: <MapPin size={17} strokeWidth={2.3} />, title: "География первого запуска", text: "Новосибирск" },
  { icon: <Users size={17} strokeWidth={2.3} />, title: "Для кого", text: "Молодёжь и студенты" },
  { icon: <Compass size={17} strokeWidth={2.3} />, title: "Фокус продукта", text: "Дружба, интересы и сообщества" },
  { icon: <Smartphone size={17} strokeWidth={2.3} />, title: "Платформы", text: "Мобильное приложение" },
  { icon: <CalendarClock size={17} strokeWidth={2.3} />, title: "Статус", text: "В разработке, дата не объявлена" },
];

export default function LaunchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="О запуске ТУСА">
      <p className="eyebrow !text-[0.68rem]">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-aqua" />
        Скоро запуск
      </p>
      <h3 className="mt-4 font-display text-[1.6rem] font-extrabold leading-tight text-light">
        ТУСА пока в разработке
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
        Мы не открываем регистрацию заранее и не собираем адреса — так честнее. Когда платформа будет готова,
        мы объявим о запуске публично.
      </p>

      <ul className="mt-6 flex flex-col gap-2.5">
        {FACTS.map((f) => (
          <li
            key={f.title}
            className="flex items-center gap-3.5 rounded-[1rem] border border-white/[0.07] bg-white/[0.035] px-4 py-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[0.7rem] bg-gradient-to-b from-brand/40 to-aqua/15 text-aqua ring-1 ring-inset ring-white/10">
              {f.icon}
            </span>
            <span className="min-w-0">
              <span className="block text-[0.7rem] uppercase tracking-[0.1em] text-muted/60">{f.title}</span>
              <span className="block text-[0.9rem] font-semibold text-light/90">{f.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3 rounded-[1.15rem] border border-aqua/20 bg-aqua/[0.07] p-4">
        <p className="flex items-center gap-2 font-display text-[0.9rem] font-bold text-light">
          <Bell size={15} strokeWidth={2.4} className="text-aqua" />
          Что планируется к запуску
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {["поиск людей по интересам", "профиль без оценок", "сообщества по темам", "планы и встречи"].map((t) => (
            <li key={t} className="flex items-start gap-2 text-[0.82rem] leading-snug text-muted">
              <Check size={14} strokeWidth={3} className="mt-0.5 shrink-0 text-aqua" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="btn btn-glass btn-block mt-6"
      >
        Понятно, жду запуск
      </button>
    </Modal>
  );
}
