import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      data-testid="scroll-progress"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#ccff00] via-[#00f0ff] to-[#ff2e97]"
    />
  );
};

export const Reveal = ({ children, delay = 0, className = "", y = 26 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionLabel = ({ index, children, testid, color = "#ccff00" }) => (
  <div className="flex items-center gap-4 mb-10 md:mb-14" data-testid={testid}>
    <span className="font-mono text-sm font-medium" style={{ color }}>{index}</span>
    <motion.span
      initial={{ width: 0 }}
      whileInView={{ width: 40 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="h-px"
      style={{ background: color, opacity: 0.7 }}
    />
    <span className="font-mono text-xs tracking-[0.25em] uppercase text-zinc-500">
      {children}
    </span>
  </div>
);
