import { MessageSquareText } from "lucide-react";

type DemoMessage = Readonly<{
  id: string;
  sender: string;
  body: string;
  sentAt: string;
}>;

export function MessageThread({
  messages,
}: {
  messages: readonly DemoMessage[];
}) {
  return (
    <div className="border border-pine/14 bg-white p-5 sm:p-7">
      <div className="flex items-center gap-3 border-b border-pine/12 pb-5">
        <MessageSquareText aria-hidden="true" className="text-pine" size={22} />
        <div>
          <h2 className="text-xl">Sample service conversation</h2>
          <p className="mt-1 text-xs font-bold tracking-[0.08em] text-ink/48 uppercase">
            Fictional messages only
          </p>
        </div>
      </div>
      <ol className="mt-6 grid gap-4">
        {messages.map((message, index) => (
          <li
            key={message.id}
            className={`max-w-[88%] border p-4 ${
              index % 2 === 0
                ? "justify-self-start border-pine/14 bg-paper"
                : "justify-self-end border-prairie bg-prairie/22"
            }`}
          >
            <p className="text-xs font-bold text-pine">{message.sender}</p>
            <p className="mt-2 leading-6 text-ink/68">{message.body}</p>
            <p className="mt-3 font-mono text-[0.68rem] text-ink/45">
              <time dateTime={message.sentAt}>{message.sentAt}</time> ·{" "}
              {message.id}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
