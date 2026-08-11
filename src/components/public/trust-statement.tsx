import { ShieldCheck } from "lucide-react";

export function TrustStatement({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="rounded-lg border border-pine/14 bg-prairie/24 p-7 sm:p-10">
      <ShieldCheck aria-hidden="true" className="text-pine" size={28} />
      <p className="mt-6 text-xs font-bold tracking-[0.12em] text-pine/55 uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 max-w-[18ch] text-3xl sm:text-4xl">{title}</h2>
      <div className="mt-5 max-w-2xl leading-7 text-ink/68">{children}</div>
    </aside>
  );
}
