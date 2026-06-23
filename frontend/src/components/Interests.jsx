import { Reveal, SectionLabel } from "@/components/Reveal";
import { INTERESTS, NEONS } from "@/data/content";
import { BrandText } from "@/components/Brand";
import { Globe, Cpu, FlaskConical, Disc3, AudioWaveform, Boxes } from "lucide-react";

const ICONS = [Globe, Cpu, FlaskConical, Disc3, AudioWaveform, Boxes];

export const Interests = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-surface/40" data-testid="interests-section">
      <SectionLabel index="06" testid="label-interests" color="#00f0ff">Points of Interest</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          The person beyond the brief.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline mt-14 border border-hairline">
        {INTERESTS.map((it, i) => {
          const Icon = ICONS[i];
          const c = NEONS[i % NEONS.length];
          return (
            <Reveal key={it.title} delay={(i % 3) * 0.07}>
              <div className="group bg-surface h-full p-8 hover:bg-surface2 transition-[transform,background-color] duration-200 hover:-translate-y-1" data-testid={`interest-${i}`}>
                <Icon size={26} strokeWidth={1.6} className="mb-4 group-hover:scale-110 transition-transform" style={{ color: c }} />
                <h3 className="font-display text-xl text-white mb-2">{it.title}</h3>
                <p className="font-body text-zinc-400 text-[15px] leading-relaxed"><BrandText>{it.body}</BrandText></p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
