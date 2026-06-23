// All site content for Jamison Parker portfolio

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Career", href: "#career" },
  { label: "Skills", href: "#skills" },
  { label: "Ventures", href: "#ventures" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 14, suffix: "+", label: "Years Experience" },
  { value: 12, suffix: "+", label: "Ventures & Clients" },
  { value: 4, suffix: "", label: "IGBA Cities" },
  { value: 2011, suffix: "", label: "Est. IGBA Charity" },
];

export const REASONS = [
  {
    n: "01",
    title: "Founder Mindset",
    body: "Every brief gets evaluated through ROI, positioning, and long-term leverage — not just delivered. I take ownership of outcomes, not just outputs.",
  },
  {
    n: "02",
    title: "Brand + Engineering",
    body: "Decade-plus spanning brand strategy and full-stack architecture. The rare operator who can lead the identity and build the infrastructure it runs on.",
  },
  {
    n: "03",
    title: "Clarity Under Pressure",
    body: "Vague briefs become airtight specs. Investor-ready documentation, structured fast, no hand-holding. The less defined the problem, the more value I add.",
  },
  {
    n: "04",
    title: "Aesthetic Conviction",
    body: "Industrial Chic meets Neon Noir. A distinctive visual sensibility applied at every layer — products look premium before a single feature is experienced.",
  },
  {
    n: "05",
    title: "Proven at Scale",
    body: "Founded a nationally registered Australian charity, secured BT Financial Group sponsorship, headlined national events — not a side project, a movement.",
  },
  {
    n: "06",
    title: "Operator + Communicator",
    body: "Mass Communication graduate. Equally fluent with boards, engineers, press, and creative directors. No translator needed between any two rooms.",
  },
];

export const CAREER = [
  {
    period: "2010 — Present",
    org: "cdxi ventures",
    brand: true,
    role: "Brand Principal",
    place: "Perth, WA",
    points: [
      "Boutique brand and technical studio — strategy, identity, and full-stack product delivery across health tech, fintech, creator economy, and hardware sectors",
      "Architects AI-integrated applications via Anthropic Claude with custom multi-agent workflows and structured prompt engineering",
      "Privacy-first infrastructure: Signal Protocol E2E encryption, stateless relay mesh, zero-trust communications architecture",
      "Standardised 'Agency Pack' system for rapid prototyping and investor-ready documentation",
      "Full-lifecycle delivery across React, Next.js, Node.js, Supabase, and Vercel",
    ],
  },
  {
    period: "2011 — 2016",
    org: "It Gets Better Australia",
    logo: "itgetsbetter.org",
    role: "Chief Executive & Board Member",
    place: "Perth, WA · National",
    points: [
      "Founded and led Australia's affiliate of Dan Savage's global It Gets Better Project — LGBTI youth anti-bullying movement registered as national charity with the ACNC in 2011",
      "Secured BT Financial Group as major corporate sponsor (announced May 2014) and built partnerships with Australia's leading LGBTI media",
      "Established chapters across Perth, Melbourne, Newcastle, and Murdoch University",
      "Produced 'It Gets Better Live' at ARQ Nightclub, Sydney (May 2015) — headlined by international pop act GRL",
      "Grew the movement into a nationally recognised voice for LGBTI youth wellbeing over five years",
    ],
  },
  {
    period: "Graduated",
    org: "Murdoch University",
    role: "Bachelor of Mass Communication",
    place: "Major: Public Relations · Minors: Political Science & Journalism",
    points: [
      "Bachelor of Mass Communication with a Public Relations major and minors in Political Science and Journalism",
    ],
  },
];

export const SKILLS = [
  {
    group: "Brand & Strategy",
    items: ["Brand Architecture", "PR & Communications", "Go-to-Market", "Technical Documentation", "Investor Presentations", "Fundraising & Sponsorship"],
  },
  {
    group: "Development",
    items: ["React 18 + Vite", "Next.js", "TypeScript", "Node.js", "Supabase", "Tailwind CSS", "Vercel", "SaaS Architecture"],
  },
  {
    group: "AI & Automation",
    items: ["Anthropic Claude API", "Multi-Agent Systems", "Prompt Engineering", "LLM Integration", "Agentic Workflows", "System Personas"],
  },
  {
    group: "Security & Infrastructure",
    items: ["Signal Protocol", "Zero-Trust Mesh", "E2E Encryption", "Privacy-First Eng.", "Stateless Relay", "NDIS Compliance"],
  },
  {
    group: "Leadership & Ops",
    items: ["Technical PM", "Executive Leadership", "NFP Governance", "Team Building", "National Campaigns", "Stakeholder Comms"],
  },
  {
    group: "Hardware & Specialist",
    items: ["EV Firmware Patching", "Off-Grid Solar", "High-Fidelity UI", "Archimedes Verification", "CAD Prototyping", "Metallurgy Methods"],
  },
];

export const OWNED_VENTURES = [
  {
    tag: "Brand & Venture Studio",
    name: "cdxi",
    body: "Multi-brand incubator and boutique technical agency. Strategy, identity, and full-stack product delivery — the engine behind every project in this portfolio.",
  },
  {
    tag: "Creator Economy Platform",
    name: "fleshsesh",
    body: "Adult creator ecosystem built on multi-agent AI infrastructure. Creator OS for tooling and automation, Academy for education, full content delivery stack.",
  },
  {
    tag: "Lifestyle Group",
    name: "fourtee2",
    body: "Perth-rooted multi-brand lifestyle group spanning digital, travel, music, and community.",
    subs: ["fourtee2digital", "fourtee2travel", "4music2", "4you2"],
  },
  {
    tag: "NFP · Social Movement",
    name: "It Gets Better Australia",
    logo: "itgetsbetter.org",
    body: "Australian affiliate of Dan Savage's global It Gets Better Project. Nationally registered ACNC charity (2011–2016). BT Financial Group sponsor. Chapters across Perth, Melbourne, Newcastle, and Murdoch University.",
  },
];

export const CLIENT_BUILDS = [
  {
    tag: "NDIS & Aged Care SaaS",
    name: "Enterprise Platform",
    body: "Enterprise NDIS-compliant platform — rostering, billing, scheduling, and incident reporting. React + Supabase.",
  },
  {
    tag: "Privacy Infrastructure",
    name: "Xenon Messenger",
    body: "Signal Protocol + stateless relay mesh. Zero-trust E2E encrypted communications built for high-security environments.",
  },
  {
    tag: "AI Cinema OS",
    name: "CINEVO",
    body: "AI-native cinema operating system. Server engineering pack and interactive blueprint for digital media streaming.",
  },
  {
    tag: "Talent · Creator Economy",
    name: "Influencer Management",
    body: "End-to-end talent strategy — positioning, brand partnership negotiation, and creator-led campaign execution for emerging and established talent.",
  },
];

export const EDUCATION = [
  {
    kind: "Undergraduate",
    school: "Murdoch University",
    logo: "murdoch.edu.au",
    detail: "Bachelor of Mass Communication",
    sub: "Major: Public Relations · Minor: Political Science · Minor: Journalism",
  },
  {
    kind: "Post-Secondary",
    school: "Murdoch Institute of Technology",
    logo: "murdochuniversity.edu.au",
    detail: "93 TER",
    sub: "Perth, Western Australia · Alumni",
  },
  {
    kind: "Secondary",
    school: "Rossmoyne Senior High School",
    logo: "rossmoyneshs.wa.edu.au",
    detail: "Alumni",
    sub: "Perth, Western Australia",
  },
  {
    kind: "Self-Directed",
    school: "Self-Taught · Ongoing",
    detail: "Software Engineering",
    sub: "Decades of self-directed mastery in software, protocols, and infrastructure",
  },
];

export const INTERESTS = [
  { title: "UK Origin", body: "Global perspective and cross-cultural instinct across every engagement." },
  { title: "Hardware & EV", body: "High-performance EV modification, firmware patching, off-grid solar power autonomy." },
  { title: "Analytical Precision", body: "Archimedes density testing for asset verification. Scientific rigour applied across domains." },
  { title: "Nightlife & Culture", body: "Nightclub operations and lifestyle consulting — audience psychology at human scale." },
  { title: "Music Production", body: "Sound, culture, and sonic identity through the 4music2 arm of fourtee2." },
  { title: "Polymathic Builder", body: "Secure messaging → plumbing → AI cinema. First-principles wherever the problem lands." },
];

export const MARQUEE_TAGS = [
  "Signal Protocol", "React + Next.js", "Brand Strategy", "AI Architecture", "SaaS Design",
  "NFP Leadership", "Neon Noir UI", "Supabase", "Prompt Engineering", "Zero-Trust Mesh",
  "Creator Economy", "EV Hardware", "Public Relations", "NDIS Compliance",
];

export const NEONS = ["#ccff00", "#00f0ff", "#ff2e97", "#b026ff", "#ff7a00"];
