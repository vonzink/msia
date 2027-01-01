import { CalendarClock } from "lucide-react";

export function AppointmentCard({ slot }: { slot: string }) {
  return (
    <article className="border border-pine/14 bg-white p-5 shadow-[5px_5px_0_var(--prairie)]">
      <CalendarClock aria-hidden="true" className="text-pine" size={23} />
      <p className="mt-5 text-xs font-bold tracking-[0.09em] text-wheat-ink uppercase">
        Sample availability
      </p>
      <h2 className="mt-2 text-xl">{slot}</h2>
      <p className="mt-3 text-sm leading-6 text-ink/60">
        Fictional time only. No person or calendar has confirmed availability.
      </p>
    </article>
  );
}
