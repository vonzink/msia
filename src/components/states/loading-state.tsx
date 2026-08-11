import { LoaderCircle } from "lucide-react";

export function LoadingState({
  label = "Loading sample records",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="grid min-h-72 place-items-center border border-pine/14 bg-white p-8 text-center"
    >
      <div>
        <LoaderCircle
          aria-hidden="true"
          className="mx-auto animate-spin text-pine motion-reduce:animate-none"
          size={30}
        />
        <p className="mt-4 font-bold text-pine">{label}</p>
        <p className="mt-2 text-sm text-ink/62">Fictional demo data only.</p>
      </div>
    </div>
  );
}
