import { FolderOpen } from "lucide-react";

export function EmptyState({
  title,
  description = "There are no fictional records in this demonstration state.",
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="grid min-h-64 place-items-center border border-dashed border-pine/25 bg-white p-8 text-center">
      <div>
        <FolderOpen
          aria-hidden="true"
          className="mx-auto text-wheat-ink"
          size={32}
        />
        <h2 className="mt-5 text-2xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/64">{description}</p>
      </div>
    </section>
  );
}
