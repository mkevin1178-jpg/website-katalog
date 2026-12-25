import { OpeningHour } from "@/data/site";

export default function OpeningHours({ hours }: { hours: readonly OpeningHour[] }) {
  return (
    <ul className="divide-y divide-white/20 rounded-2xl border border-brand-red bg-brand-red text-white shadow-sm">
      {hours.map((item) => (
        <li
          key={item.day}
          className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
        >
          <span className="font-bold text-white">{item.day}</span>
          <span className="font-medium tabular-nums text-white/95">
            {item.hours}
          </span>
        </li>
      ))}
    </ul>
  );
}
