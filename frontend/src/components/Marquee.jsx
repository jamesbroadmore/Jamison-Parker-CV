import { MARQUEE_TAGS, NEONS } from "@/data/content";

export const Marquee = () => {
  const row = [...MARQUEE_TAGS, ...MARQUEE_TAGS];
  return (
    <div className="marquee-pause border-y border-hairline py-6 overflow-hidden bg-ink" data-testid="skills-marquee">
      <div className="flex w-max animate-marquee">
        {row.map((tag, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-mono text-sm uppercase tracking-[0.15em] text-zinc-400 px-6">{tag}</span>
            <span style={{ color: NEONS[i % NEONS.length] }}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
