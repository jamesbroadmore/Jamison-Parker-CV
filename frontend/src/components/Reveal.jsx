import { motion } from "framer-motion";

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

export const SectionLabel = ({ index, children, testid }) => (
  <div className="flex items-center gap-4 mb-10 md:mb-14" data-testid={testid}>
    <span className="font-mono text-accent text-sm font-medium">{index}</span>
    <span className="h-px w-10 bg-accent/60" />
    <span className="font-mono text-xs tracking-[0.25em] uppercase text-zinc-500">
      {children}
    </span>
  </div>
);
