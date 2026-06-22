import { Reveal, SectionLabel } from "@/components/Reveal";
import { OWNED_VENTURES, CLIENT_BUILDS } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

const Card = ({ item, marker, testid }) => (
  <div
    data-testid={testid}
    className="group relative bg-surface border border-hairline p-8 md:p-10 hover:border-accent/50 transition-colors duration-200 h-full"
  >
    <div className="flex items-center justify-between mb-6">
      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">{marker}</span>
      <ArrowUpRight size={18} className="text-zinc-600 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
    </div>
    <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent mb-2">{item.tag}</div>
    <h3 className="font-display text-2xl sm:text-3xl text-white mb-4">{item.name}</h3>
    <p className="font-body text-zinc-400 leading-relaxed text-[15px]">{item.body}</p>
  </div>
);

export const Ventures = () => {
  return (
    <section id="ventures" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-surface/40" data-testid="ventures-section">
      <SectionLabel index="04" testid="label-ventures">Ventures & Clients</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          Projects that prove the range.
        </h2>
      </Reveal>

      <div className="flex items-center gap-3 mt-12 mb-8 font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400">
        <span className="text-accent">◆</span> Owned Ventures
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {OWNED_VENTURES.map((v, i) => (
          <Reveal key={v.name} delay={(i % 2) * 0.08}>
            <Card item={v} marker="◆ Owned Venture" testid={`owned-venture-${i}`} />
          </Reveal>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-16 mb-8 font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400">
        <span className="text-accent">◇</span> Client Builds
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLIENT_BUILDS.map((v, i) => (
          <Reveal key={v.name} delay={(i % 2) * 0.08}>
            <Card item={v} marker="◇ Client Build" testid={`client-build-${i}`} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
