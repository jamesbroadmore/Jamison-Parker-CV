import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { BrandText } from "@/components/Brand";

const CONCRETE = "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwyfHxpbmR1c3RyaWFsJTIwZGFyayUyMGNvbmNyZXRlJTIwdGV4dHVyZXxlbnwwfHx8fDE3ODIxNjc4ODZ8MA&ixlib=rb-4.1.0&q=85";
const HERO_FIGURE = "https://static.prod-images.emergentagent.com/jobs/98d6ffe0-1cd6-4ecf-987b-e5dcc0305f7d/images/c4761360ef1a8d8d873f1f9194548a293fab279fc3b5463e01cfa9085ab96e93.png";

export const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img src={CONCRETE} alt="" className="w-full h-full object-cover opacity-[0.18]" />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="absolute inset-0 grain opacity-[0.07] mix-blend-overlay" />
        <div
          className="absolute -top-40 -right-40 w-[55rem] h-[55rem] rounded-full blur-[160px] opacity-20"
          style={{ background: "radial-gradient(circle, #ccff00 0%, transparent 65%)" }}
        />
        <div
          className="absolute bottom-0 -left-40 w-[42rem] h-[42rem] rounded-full blur-[150px] opacity-[0.16] animate-floaty"
          style={{ background: "radial-gradient(circle, #00f0ff 0%, transparent 65%)" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[30rem] h-[30rem] rounded-full blur-[140px] opacity-[0.10] animate-floaty"
          style={{ background: "radial-gradient(circle, #ff2e97 0%, transparent 65%)", animationDelay: "2s" }}
        />
      </div>

      <div className="px-6 md:px-12 lg:px-24 w-full pt-28 pb-20 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">
        <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          data-testid="status-pill"
          className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_#ccff00] animate-pulse" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-300">
            Open to Opportunity · Perth, WA
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="font-display font-bold uppercase leading-[0.86] tracking-tighter text-white text-6xl sm:text-8xl lg:text-[10rem]"
        >
          Jamison
          <br />
          <span className="text-neon-flow">Parker</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-zinc-500 mt-8"
        >
          <BrandText>Brand Principal · cdxi ventures · Perth WA</BrandText>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="font-display text-2xl sm:text-3xl text-accent italic mt-5 max-w-2xl"
        >
          Brand strategy. Technical architecture. One person.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="font-body text-base sm:text-lg text-zinc-400 leading-relaxed mt-7 max-w-2xl"
        >
          A decade-plus building things that cut through — from founding Australia's LGBTI youth
          charity and headlining events at ARQ Sydney, to shipping AI-integrated platforms and
          zero-trust communications infrastructure. Murdoch University, Bachelor of Mass Communication.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.44 }}
          className="flex flex-col sm:flex-row gap-4 mt-12"
        >
          <a
            href="#contact"
            data-testid="hero-engage-btn"
            className="group inline-flex items-center justify-center gap-2 bg-accent text-black font-mono font-bold uppercase tracking-widest text-sm px-7 py-4 hover:bg-[#b3e600] transition-colors duration-150"
          >
            Engage Me
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#career"
            data-testid="hero-career-btn"
            className="inline-flex items-center justify-center gap-2 border border-zinc-700 text-white font-mono uppercase tracking-widest text-sm px-7 py-4 hover:border-accent hover:text-accent transition-colors duration-150"
          >
            View Career
          </a>
        </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <div
            className="absolute inset-0 blur-[90px] opacity-40 animate-floaty"
            style={{ background: "radial-gradient(circle at 50% 40%, rgba(0,240,255,0.45), transparent 60%)" }}
          />
          <img
            src={HERO_FIGURE}
            alt="Neon wireframe figure representing brand strategy meeting engineering"
            className="relative w-full max-w-[440px] mx-auto object-contain drop-shadow-[0_0_45px_rgba(0,240,255,0.25)]"
          />
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-600 hover:text-accent transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
};
