import { Reveal, SectionLabel } from "@/components/Reveal";
import { SKILLS } from "@/data/content";

export const Skills = () => {
  return (
    <section id="skills" className="px-6 md:px-12 lg:px-24 py-24 md:py-32" data-testid="skills-section">
      <SectionLabel index="03" testid="label-skills">Skills</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          A toolkit built to <span className="text-accent">ship anything.</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline mt-14 border border-hairline">
        {SKILLS.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 0.06}>
            <div className="bg-surface h-full p-8" data-testid={`skill-group-${i}`}>
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500 mb-5 flex items-center gap-2">
                <span className="text-accent">◆</span>
                {s.group}
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    data-testid="skill-tag"
                    className="border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-[13px] font-mono text-zinc-300 hover:border-accent/60 hover:text-accent transition-colors duration-150 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
