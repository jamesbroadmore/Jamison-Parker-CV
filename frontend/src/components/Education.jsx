import { Reveal, SectionLabel } from "@/components/Reveal";
import { EDUCATION } from "@/data/content";
import { Logo } from "@/components/Brand";

const ORANGE = "#ff7a00";

export const Education = () => {
  return (
    <section id="education" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-dotgrid" data-testid="education-section">
      <SectionLabel index="05" testid="label-education" color={ORANGE}>Education</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          The academic foundation.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline mt-14 border border-hairline">
        {EDUCATION.map((e, i) => (
          <Reveal key={e.school} delay={(i % 2) * 0.08}>
            <div className="bg-surface h-full p-8 md:p-10 hover:bg-surface2 transition-colors duration-200" data-testid={`education-item-${i}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500">{e.kind}</div>
                <div className="font-mono text-sm" style={{ color: ORANGE }}>{e.detail}</div>
              </div>
              <div className="flex items-center gap-3 mt-5">
                {e.logo && <Logo domain={e.logo} alt={e.school} className="w-8 h-8 object-contain rounded bg-white/90 p-1" />}
                <h3 className="font-display text-2xl text-white">{e.school}</h3>
              </div>
              <p className="font-body text-zinc-400 text-[15px] mt-2 leading-relaxed">{e.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
