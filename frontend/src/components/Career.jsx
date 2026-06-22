import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/Reveal";
import { CAREER } from "@/data/content";

export const Career = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="career" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-surface/40" data-testid="career-section">
      <SectionLabel index="02" testid="label-career">Career</SectionLabel>

      <Reveal>
        <h2 className="font-display font-bold uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl leading-[0.95]">
          Built to last. <span className="text-zinc-600">Backed by receipts.</span>
        </h2>
      </Reveal>

      <div className="mt-14 border-l border-hairline" data-testid="career-timeline">
        {CAREER.map((job, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={job.org} delay={i * 0.06}>
              <div className="relative pl-8 md:pl-12 pb-2" data-testid={`career-item-${i}`}>
                <span className={`absolute -left-[5px] top-7 w-2.5 h-2.5 ${isOpen ? "bg-accent shadow-[0_0_10px_#ccff00]" : "bg-zinc-600"} transition-colors`} />
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  data-testid={`career-toggle-${i}`}
                  className="w-full text-left py-6 border-b border-hairline flex items-start justify-between gap-6 group"
                >
                  <div>
                    <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-2">{job.period}</div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white group-hover:text-accent transition-colors">{job.org}</h3>
                    <div className="font-body text-zinc-400 mt-1">{job.role}</div>
                    <div className="font-mono text-[11px] tracking-wider uppercase text-zinc-600 mt-1">{job.place}</div>
                  </div>
                  <span className="shrink-0 mt-1 text-zinc-500 group-hover:text-accent transition-colors">
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>

                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}>
                  <ul className="py-6 space-y-4">
                    {job.points.map((p, j) => (
                      <li key={j} className="flex gap-3 font-body text-zinc-400 text-[15px] leading-relaxed">
                        <span className="text-accent shrink-0 mt-1.5 text-xs">▸</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
