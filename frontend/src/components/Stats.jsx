import { useEffect, useRef, useState } from "react";
import { STATS, NEONS } from "@/data/content";

const Counter = ({ value, suffix }) => {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const dur = 1400;
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
};

export const Stats = () => {
  return (
    <section id="about" data-testid="stats-section" className="px-6 md:px-12 lg:px-24 py-16 border-y border-hairline">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            data-testid={`stat-${i}`}
            className={`px-2 py-6 lg:py-2 ${i !== 0 ? "lg:border-l border-hairline lg:pl-10" : ""}`}
          >
            <div
              className="font-display font-bold text-5xl sm:text-6xl tracking-tighter transition-transform duration-300 hover:scale-105"
              style={{ color: NEONS[i % NEONS.length], textShadow: `0 0 26px ${NEONS[i % NEONS.length]}55` }}
            >
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500 mt-3">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
