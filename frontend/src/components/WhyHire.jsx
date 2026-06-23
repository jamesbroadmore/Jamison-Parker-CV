import { Reveal, SectionLabel } from "@/components/Reveal";
import { REASONS, NEONS } from "@/data/content";
import { Rocket, Layers, Crosshair, Sparkles, TrendingUp, Network } from "lucide-react";

const ICONS = [Rocket, Layers, Crosshair, Sparkles, TrendingUp, Network];

export const WhyHire = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-dotgrid" data-testid="why-hire-section">
      <SectionLabel index="01" testid="label-why-hire">Why Hire Me</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          Six reasons. <span className="text-zinc-600">No fluff.</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline mt-14 border border-hairline">
        {REASONS.map((r, i) => {
          const Icon = ICONS[i];
          const c = NEONS[i % NEONS.length];
          return (
            <Reveal key={r.n} delay={(i % 3) * 0.08}>
              <div
                data-testid={`reason-card-${r.n}`}
                className="group relative bg-surface h-full p-8 md:p-10 hover:bg-surface2 transition-[transform,background-color] duration-200 hover:-translate-y-1 overflow-hidden"
              >
                <span className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500" style={{ background: c }} />
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="inline-flex items-center justify-center w-12 h-12 border border-hairline transition-colors group-hover:border-transparent"
                    style={{ color: c }}
                  >
                    <Icon size={24} strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-sm" style={{ color: c }}>{r.n}</span>
                </div>
                <h3 className="font-display text-2xl text-white mb-3">{r.title}</h3>
                <p className="font-body text-zinc-400 leading-relaxed text-[15px]">{r.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
