export const Footer = () => {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-12 border-t border-hairline" data-testid="footer">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-display font-bold text-xl text-white tracking-tight">JAMISON PARKER</div>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-600 mt-2">
            Brand Principal · <span className="font-brand normal-case tracking-normal text-zinc-400">cdxi</span> ventures · Perth WA · 2026
          </div>
        </div>
        <div className="text-accent text-2xl"><span className="font-brand">cdxi</span><span className="text-white">.</span></div>
      </div>
    </footer>
  );
};
