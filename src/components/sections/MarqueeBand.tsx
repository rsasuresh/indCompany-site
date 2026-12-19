import { services } from "@/content/services";

/** Two crossed bands of moving text, like tape across the page. Purely decorative. */
export function MarqueeBand() {
  const words = services.map((s) => s.title.replace(/ (Development|Solutions)$/, ""));
  const row = (tone: string, reverse = false) => (
    <div className={`overflow-hidden border-y-[1.5px] border-fg py-4 ${tone}`}>
      <ul className={`${reverse ? "animate-marquee-reverse" : "animate-marquee"} flex w-max items-center`}>
        {[...words, ...words].map((w, i) => (
          <li key={i} className="display flex items-center whitespace-nowrap text-3xl sm:text-4xl">
            <span className="px-6">{w}</span>
            <span className="text-2xl">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div aria-hidden="true" className="relative isolate overflow-hidden py-12">
      <div className="-mx-4 rotate-[2deg]">{row("bg-lime text-fg", true)}</div>
      <div className="relative -mx-4 -mt-3 -rotate-[2deg]">{row("bg-electric text-page")}</div>
    </div>
  );
}
