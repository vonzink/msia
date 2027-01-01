import { CircleAlert } from "lucide-react";

export function ErrorState({ message }: { message: string }) {
  return (
    <section
      role="alert"
      className="grid min-h-64 place-items-center border border-[#b85a4f]/35 bg-[#fff7f5] p-8 text-center"
    >
      <div>
        <CircleAlert
          aria-hidden="true"
          className="mx-auto text-[#9d3f35]"
          size={32}
        />
        <h2 className="mt-5 text-2xl">Unable to load this demo view</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/68">{message}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink/58">
          Try the page again. No submitted value was retained.
        </p>
      </div>
    </section>
  );
}
