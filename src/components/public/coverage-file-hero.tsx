const coverageFiles = [
  {
    label: "Home coverage file",
    category: "HOME + PROPERTY",
    status: "Review ready",
    topics: ["Residence", "Belongings", "Personal liability"],
    className: "md:left-0 md:top-24 md:z-10 md:w-[62%] md:-rotate-[5deg]",
    tabClassName: "bg-prairie text-pine",
    delay: "80ms",
  },
  {
    label: "Auto coverage file",
    category: "AUTO + RECREATION",
    status: "Household view",
    topics: ["Drivers", "Vehicles", "Everyday use"],
    className: "md:left-[19%] md:top-5 md:z-20 md:w-[62%] md:rotate-[1.5deg]",
    tabClassName: "bg-wheat text-pine",
    delay: "210ms",
  },
  {
    label: "Business coverage file",
    category: "BUSINESS",
    status: "Operations first",
    topics: ["Property", "People", "Liability"],
    className: "md:left-[37%] md:top-36 md:z-30 md:w-[62%] md:rotate-[6deg]",
    tabClassName: "bg-white text-pine",
    delay: "340ms",
  },
] as const;

export function CoverageFileHero() {
  return (
    <div
      aria-label="Home, auto, and business coverage files"
      className="relative mx-auto grid w-full max-w-3xl gap-0 pb-2 md:block md:min-h-[34rem]"
    >
      {coverageFiles.map((file, index) => (
        <article
          key={file.label}
          className={`relative md:absolute ${index > 0 ? "-mt-4 md:mt-0" : ""} ${file.className}`}
        >
          <div
            className="coverage-file-enter group overflow-hidden rounded-md border border-pine/15 bg-paper text-ink shadow-[0_24px_55px_rgba(4,20,17,0.28)] transition-transform duration-300 hover:-translate-y-2"
            style={{ animationDelay: file.delay }}
          >
            <div
              className={`ml-5 w-fit rounded-b-md px-4 py-2 text-[0.68rem] font-extrabold tracking-[0.14em] ${file.tabClassName}`}
            >
              {file.category}
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-pine/15 pb-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] text-pine/52 uppercase">
                    Mountain State Insurance Agency
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.035em] text-pine">
                    {file.label}
                  </h2>
                </div>
                <span className="size-3 shrink-0 rounded-full bg-pine ring-4 ring-prairie/35" />
              </div>

              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
                <dt className="font-bold text-pine/52">Desk status</dt>
                <dd className="font-bold text-pine">{file.status}</dd>
                <dt className="font-bold text-pine/52">Review focus</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {file.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-pine/6 px-2 py-0.5 font-semibold text-pine"
                    >
                      {topic}
                    </span>
                  ))}
                </dd>
              </dl>
              <p className="mt-5 border-l-2 border-wheat pl-3 text-xs leading-5 text-ink/58">
                Conversation guide only. No coverage is bound or changed here.
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
