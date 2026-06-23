import { useState } from "react";

// Brand names that must always render in the Righteous display font.
// Longer tokens first so "fourtee2digital" matches before "fourtee2".
const SPLIT_RE = /(fourtee2digital|fourtee2travel|4music2|4you2|fourtee2|fleshsesh|cdxi)/g;
const TOKENS = new Set(["fourtee2digital", "fourtee2travel", "4music2", "4you2", "fourtee2", "fleshsesh", "cdxi"]);

export const BrandText = ({ children, className = "" }) => {
  if (typeof children !== "string") return <span className={className}>{children}</span>;
  const parts = children.split(SPLIT_RE);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        TOKENS.has(p) ? (
          <span key={i} className="font-brand">{p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </span>
  );
};

// Official company / institution logos via Clearbit, with graceful fallback.
export const Logo = ({ domain, alt = "", className = "" }) => {
  const [ok, setOk] = useState(true);
  if (!ok || !domain) return null;
  return (
    <img
      src={`https://logo.clearbit.com/${domain}`}
      alt={alt}
      onError={() => setOk(false)}
      loading="lazy"
      className={className}
    />
  );
};

// Official tech-brand marks via Simple Icons CDN.
const SKILL_ICONS = {
  "React 18 + Vite": "react",
  "Next.js": "nextdotjs",
  "TypeScript": "typescript",
  "Node.js": "nodedotjs",
  "Supabase": "supabase",
  "Tailwind CSS": "tailwindcss",
  "Vercel": "vercel",
  "Anthropic Claude API": "anthropic",
  "LLM Integration": "openai",
  "Signal Protocol": "signal",
};

export const SkillIcon = ({ name }) => {
  const slug = SKILL_ICONS[name];
  const [ok, setOk] = useState(true);
  if (!slug || !ok) return null;
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/a1a1aa`}
      alt=""
      onError={() => setOk(false)}
      loading="lazy"
      className="w-3.5 h-3.5 mr-2 align-[-2px] inline-block"
    />
  );
};
