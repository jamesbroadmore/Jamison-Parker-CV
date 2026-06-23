import { Reveal, SectionLabel } from "@/components/Reveal";
import { OWNED_VENTURES, CLIENT_BUILDS, NEONS } from "@/data/content";
import { BrandText, Logo } from "@/components/Brand";
import { ArrowUpRight } from "lucide-react";

const VIOLET = "#b026ff";

const Card = ({ item, marker, testid, color }) => (
  <div
    data-testid={testid}
    className="group relative bg-surface border border-hairline p-8 md:p-10 transition-[transform,border-color] duration-200 hover:-translate-y-1.5 hover:border-white/15 h-full overflow-hidden"
  >
    <span className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500" style={{ background: color }} />
    <div className="flex items-center justify-between mb-6">
      <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">{marker}</span>
      {item.logo ? (
        <Logo domain={item.logo} alt={item.name} className="w-9 h-9 object-contain rounded bg-white/90 p-1" />
      ) : (
        <ArrowUpRight size={18} className="opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" style={{ color }} />
      )}
    </div>
    <div className="font-mono text-[11px] tracking-[0.18em] uppercase mb-2" style={{ color }}>{item.tag}</div>
    <h3 className="font-display text-2xl sm:text-3xl text-white mb-4"><BrandText>{item.name}</BrandText></h3>
    <p className="font-body text-zinc-400 leading-relaxed text-[15px]"><BrandText>{item.body}</BrandText></p>
    {item.subs && (
      <div className="flex flex-wrap gap-2 mt-6">
        {item.subs.map((sub) => (
          <span
            key={sub}
            data-testid={`subbrand-${sub}`}
            className="font-brand text-sm px-3 py-1 border text-zinc-200 transition-colors"
            style={{ borderColor: `${color}55` }}
          >
            {sub}
          </span>
        ))}
      </div>
    )}
  </div>
);

export const Ventures = () => {
  return (
    <section id="ventures" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-surface/40" data-testid="ventures-section">
      <SectionLabel index="04" testid="label-ventures" color={VIOLET}>Ventures & Clients</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          Projects that prove the range.
        </h2>
      </Reveal>

      <div className="flex items-center gap-3 mt-12 mb-8 font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400">
        <span style={{ color: VIOLET }}>◆</span> Owned Ventures
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {OWNED_VENTURES.map((v, i) => (
          <Reveal key={v.name} delay={(i % 2) * 0.08}>
            <Card item={v} marker="◆ Owned Venture" testid={`owned-venture-${i}`} color={NEONS[i % NEONS.length]} />
          </Reveal>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-16 mb-8 font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400">
        <span style={{ color: VIOLET }}>◇</span> Client Builds
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLIENT_BUILDS.map((v, i) => (
          <Reveal key={v.name} delay={(i % 2) * 0.08}>
            <Card item={v} marker="◇ Client Build" testid={`client-build-${i}`} color={NEONS[(i + 2) % NEONS.length]} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
