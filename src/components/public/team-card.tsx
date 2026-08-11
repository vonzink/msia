export function TeamCard({
  name,
  role,
  description,
}: {
  name: string;
  role: string;
  description: string;
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <article className="grid gap-7 rounded-lg border border-pine/14 bg-white p-7 shadow-[0_18px_50px_rgba(18,63,55,0.07)] sm:grid-cols-[auto_1fr] sm:p-10">
      <div className="grid size-24 place-items-center rounded-md bg-pine font-display text-3xl font-bold text-white shadow-[6px_6px_0_var(--wheat)]">
        {initials}
      </div>
      <div>
        <p className="text-xs font-bold tracking-[0.12em] text-pine/78 uppercase">
          {role}
        </p>
        <h2 className="mt-2 text-3xl">{name}</h2>
        <p className="mt-5 max-w-2xl leading-7 text-ink/68">{description}</p>
      </div>
    </article>
  );
}
