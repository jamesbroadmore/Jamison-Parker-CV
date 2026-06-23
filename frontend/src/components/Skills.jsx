import { Reveal, SectionLabel } from "@/components/Reveal";
import { SKILLS, NEONS } from "@/data/content";
import { SkillIcon } from "@/components/Brand";
import { Megaphone, Code2, Bot, ShieldCheck, Users, Cpu } from "lucide-react";

const GROUP_ICONS = [Megaphone, Code2, Bot, ShieldCheck, Users, Cpu];

export const Skills = () => {
  return (
    <section id="skills" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-dotgrid" data-testid="skills-section">
      <SectionLabel index="03" testid="label-skills" color="#ff2e97">Skills</SectionLabel>
      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          A toolkit built to <span style={{ color: "#ff2e97" }}>ship anything.</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline mt-14 border border-hairline">
        {SKILLS.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 0.06}>
            <div className="bg-surface h-full p-8 hover:bg-surface2 transition-colors duration-200" data-testid={`skill-group-${i}`}>
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500 mb-5 flex items-center gap-2.5">
                {(() => { const Icon = GROUP_ICONS[i]; return <Icon size={16} strokeWidth={1.8} style={{ color: NEONS[i % NEONS.length] }} />; })()}
                {s.group}
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    data-testid="skill-tag"
                    className="inline-flex items-center border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-[13px] font-mono text-zinc-300 hover:border-accent/60 hover:text-accent transition-colors duration-150 cursor-default"
                  >
                    <SkillIcon name={item} />{item}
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
