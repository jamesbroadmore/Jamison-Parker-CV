import { Reveal, SectionLabel } from "@/components/Reveal";
import { REASONS, NEONS } from "@/data/content";

export const WhyHire = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32" data-testid="why-hire-section">
      <SectionLabel index="01" testid="label-why-hire">Why Hire Me</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          Six reasons. <span className="text-zinc-600">No fluff.</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline mt-14 border border-hairline">
        {REASONS.map((r, i) => (
          <Reveal key={r.n} delay={(i % 3) * 0.08}>
            <div
              data-testid={`reason-card-${r.n}`}
              className="group relative bg-surface h-full p-8 md:p-10 hover:bg-surface2 transition-[transform,background-color] duration-200 hover:-translate-y-1"
            >
              <span className="font-mono text-sm" style={{ color: NEONS[i % NEONS.length] }}>{r.n}</span>
              <span className="absolute top-8 right-8 md:right-10 h-px w-0 group-hover:w-10 transition-all duration-300" style={{ background: NEONS[i % NEONS.length] }} />
              <h3 className="font-display text-2xl text-white mt-6 mb-4">{r.title}</h3>
              <p className="font-body text-zinc-400 leading-relaxed text-[15px]">{r.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
