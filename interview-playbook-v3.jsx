import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════
// DESIGN SYSTEM — Student Study Tool
// ═══════════════════════════════════════

const C = {
  primary: "#6C5CE7",
  primaryDark: "#5A4BD1",
  primaryLight: "#A29BFE",
  primaryBg: "#F0EEFF",
  green: "#00B894",
  greenBg: "#E6FAF5",
  greenDark: "#00997A",
  red: "#E17055",
  redBg: "#FDEEEA",
  orange: "#FDCB6E",
  orangeBg: "#FFF8E7",
  orangeDark: "#E0A800",
  blue: "#0984E3",
  blueBg: "#E8F4FD",
  cyan: "#00CEC9",
  pink: "#E84393",
  pinkBg: "#FDE8F3",
  bg: "#F4F5F7",
  card: "#FFFFFF",
  text: "#2D3436",
  textMid: "#555E68",
  textLight: "#8395A7",
  border: "#E1E5EA",
  borderLight: "#EEF0F3",
};

// ═══════════════════════════════════════
// SECTIONS
// ═══════════════════════════════════════

const SECTIONS = [
  { id: "science", emoji: "🧠", label: "The Science", title: "Why Your First 7 Seconds Decide Everything", group: "Foundation", color: C.primary },
  { id: "brain", emoji: "🔬", label: "Interviewer's Brain", title: "Inside the Evaluator's Mind", group: "Foundation", color: C.primary },
  { id: "formula", emoji: "⚡", label: "The Formula", title: "Hook → Anchor → Gap", group: "Framework", color: C.blue },
  { id: "signals", emoji: "🧬", label: "Signal Theory", title: "Reputation Signals in 20 Words", group: "Framework", color: C.blue },
  { id: "archetypes", emoji: "🎭", label: "Brand Archetypes", title: "Choose Your Interview Identity", group: "Framework", color: C.blue },
  { id: "transforms", emoji: "💥", label: "Before → After", title: "The Transformation Lab", group: "Practice", color: C.orange },
  { id: "coldopen", emoji: "🎬", label: "Cold Opens", title: "Adapt to Any Question", group: "Practice", color: C.orange },
  { id: "delivery", emoji: "🎙️", label: "Delivery", title: "Voice & Performance", group: "Performance", color: C.green },
  { id: "format", emoji: "🖥️", label: "Formats", title: "Panel vs 1:1 vs Virtual", group: "Performance", color: C.green },
  { id: "confidence", emoji: "⚖️", label: "Confidence Matrix", title: "Calibrate Your Energy", group: "Performance", color: C.green },
  { id: "pressure", emoji: "🔥", label: "Stress Test", title: "Pressure-Proofing", group: "Performance", color: C.green },
  { id: "coaches", emoji: "🎯", label: "Expert Playbooks", title: "Top Career Coaches", group: "Intel", color: C.pink },
  { id: "industry", emoji: "🏢", label: "Industry Intel", title: "Amazon, Google, McKinsey", group: "Intel", color: C.pink },
  { id: "mistakes", emoji: "🚫", label: "Fatal Mistakes", title: "12 Errors That Kill Interviews", group: "Intel", color: C.pink },
  { id: "examples", emoji: "💎", label: "Role Examples", title: "Templates by Role", group: "Templates", color: C.cyan },
  { id: "triggers", emoji: "🔮", label: "Curiosity Triggers", title: "\"Tell Me More\" Science", group: "Templates", color: C.cyan },
  { id: "followup", emoji: "🚀", label: "90s Follow-Up", title: "After They Say Tell Me More", group: "Templates", color: C.cyan },
  { id: "builder", emoji: "🛠️", label: "Build Yours", title: "Craft Your 20-Word Intro", group: "Tools", color: C.primaryDark },
  { id: "audit", emoji: "📊", label: "Scorecard", title: "Score Your Introduction", group: "Tools", color: C.primaryDark },
];

const GROUPS = [
  { name: "Foundation", emoji: "📚", color: C.primary },
  { name: "Framework", emoji: "🧩", color: C.blue },
  { name: "Practice", emoji: "🏋️", color: C.orangeDark },
  { name: "Performance", emoji: "🎤", color: C.green },
  { name: "Intel", emoji: "🕵️", color: C.pink },
  { name: "Templates", emoji: "📋", color: C.cyan },
  { name: "Tools", emoji: "⚙️", color: C.primaryDark },
];

// ═══════════════════════════════════════
// ALL DATA
// ═══════════════════════════════════════

const STATS = [
  { value: "7s", label: "First Impression", emoji: "⏱️" },
  { value: "33%", label: "Decide in 90 sec", emoji: "⚡" },
  { value: "80%", label: "Done in 10 min", emoji: "🔒" },
  { value: "22×", label: "Stories vs Facts", emoji: "📖" },
];

const PSYCHOLOGY = [
  { name: "Primacy Effect", emoji: "1️⃣", year: "Asch, 1946", desc: "First info creates the lens for everything after. Same traits in different order = completely different rating.", impact: "Your opening sentence filters all follow-up answers." },
  { name: "Anchoring Bias", emoji: "⚓", year: "Tversky & Kahneman, 1974", desc: "First data point = benchmark. ~30% of hiring decisions are swayed by anchoring effects.", impact: "Lead with your strongest number. It becomes the bar." },
  { name: "Halo Effect", emoji: "😇", year: "Thorndike, 1920", desc: "One positive trait → assumed intelligence, reliability, collaboration. 42% of hiring managers admit to it.", impact: "One impressive statement upgrades your whole profile." },
  { name: "Curiosity Gap", emoji: "🕳️", year: "Loewenstein, 1994", desc: "Peak curiosity = partial info. fMRI shows reward circuit activation when you have SOME but not ALL info.", impact: "Half-reveal your achievement. Never complete the story." },
  { name: "Pattern Interrupt", emoji: "💡", year: "Erickson / NLP", desc: "Unexpected input → prediction error → attention recruited → deeper memory encoding.", impact: "Don't open with what they've heard 15 times today." },
  { name: "Warmth → Competence", emoji: "🤝", year: "Cuddy, Fiske & Glick", desc: "People judge warmth FIRST, weight it MORE. These 2 dimensions = 80-90% of total evaluation.", impact: "Show passion before proving credentials." },
];

const BRAIN_TL = [
  { time: "0-3s", label: "Visual Scan", desc: "Posture, dress, eye contact. Brain categorizes: safe or threatening?", tag: "System 1" },
  { time: "3-7s", label: "Voice Check", desc: "Pace, pitch, warmth. Brain asks: confident or uncertain?", tag: "System 1" },
  { time: "7-15s", label: "Content Hit", desc: "First sentence decoded. Binary: generic or interesting?", tag: "Transition" },
  { time: "15-30s", label: "Pattern Match", desc: "Comparing you to 'successful hire' mental template.", tag: "System 2" },
  { time: "30-90s", label: "Decision Lock", desc: "Impression solidifies. Rest = confirmation bias.", tag: "Locked" },
];

const CASE_A = {
  label: "❌ Candidate A — Generic",
  intro: "Hi, I'm Priya. I'm a software engineer with 4 years of experience in full-stack. I've worked at two companies...",
  thoughts: [
    { t: "3s", msg: "Okay, software engineer. Standard.", mood: "😐" },
    { t: "7s", msg: "4 years full-stack... heard this 15 times today.", mood: "😴" },
    { t: "12s", msg: "She's reading her resume to me.", mood: "👎" },
    { t: "20s", msg: "I'll jump to technical questions.", mood: "😐" },
  ],
  verdict: "No Hire Signal",
  pass: false,
};

const CASE_B = {
  label: "✅ Candidate B — Hook/Anchor/Gap",
  intro: "I reduced our deployment failures by 62% through one automated process nobody else considered — happy to walk you through the surprising part.",
  thoughts: [
    { t: "3s", msg: "62%? That's specific. She measured it.", mood: "👀" },
    { t: "7s", msg: "One process nobody considered — what was it?", mood: "🤔" },
    { t: "12s", msg: "\"Surprising part\"? Now I HAVE to ask.", mood: "😮" },
    { t: "20s", msg: "This person thinks differently. Tell me more.", mood: "✅" },
  ],
  verdict: "Strong Hire Signal 🚀",
  pass: true,
};

const FORMULA = [
  { n: "01", emoji: "⚡", name: "Hook", sub: "Pattern Interrupt", color: C.orange, desc: "Break the boring pattern. Lead with an achievement, a contrast, or a micro-story. Stories stick 22× more than facts alone.", tip: "\"I reduced churn by 40% with a single product change\" beats \"I'm a product manager\" every time." },
  { n: "02", emoji: "⚓", name: "Anchor", sub: "Identity + Impact", color: C.blue, desc: "Replace every adjective with a metric. \"Hard worker\" = dismissed. \"Grew conversion from 2.1% to 7.8%\" = demands engagement.", tip: "Specific numbers signal: you measured your work, the result was real, and there's a HOW story behind it." },
  { n: "03", emoji: "🔮", name: "Gap", sub: "Curiosity Trigger", color: C.primary, desc: "Zeigarnik Effect: unfinished tasks stick in memory. Leave your intro slightly incomplete — hint at method without revealing.", tip: "\"Give 9/10ths of what they need, keep the last bit.\" Too vague = boring. Too complete = no curiosity." },
];

const SIGNALS = [
  { name: "Specificity", emoji: "🎯", bad: "I worked on a machine learning project.", good: "I built a churn model that reduced cancellations by 18% in 6 weeks.", rule: "Specific = credible. Vague = hiding weak results." },
  { name: "Ownership", emoji: "👑", bad: "The team launched a new feature.", good: "I led the feature launch that drove 23% engagement lift.", rule: "\"I\" with evidence = ownership. Default \"we\" = no agency." },
  { name: "Scarcity", emoji: "💎", bad: "I have experience in data analysis.", good: "Companies bring me in when their analytics team plateaus.", rule: "Position: sought after, not available." },
  { name: "Market Value", emoji: "📈", bad: "I'm looking for a new challenge.", good: "I'm selective because I want to replicate the 3× growth I drove.", rule: "Frame: you're choosing, not being chosen." },
  { name: "Outcome > Effort", emoji: "🏆", bad: "I worked 80-hour weeks on the migration.", good: "The migration handles 10M daily transactions with zero downtime.", rule: "Nobody cares how hard. They care what it produced." },
];

const ARCHETYPES = [
  { name: "The Builder", emoji: "🔨", desc: "Creates from scratch. Sees gaps, fills them.", tone: "Direct, outcome-focused", hook: "\"I built [system] that handles [scale].\"", color: C.blue },
  { name: "The Analyst", emoji: "📊", desc: "Finds hidden patterns in data.", tone: "Precise, insight-driven", hook: "\"I found [insight] in [data] that saved [amount].\"", color: C.primary },
  { name: "The Operator", emoji: "⚙️", desc: "Makes broken systems work.", tone: "Calm authority, reliability", hook: "\"I took [broken process] → [smooth outcome].\"", color: C.green },
  { name: "The Visionary", emoji: "🔭", desc: "Sees what others don't.", tone: "Forward-looking, grounded", hook: "\"I predicted [trend] and positioned team to [win].\"", color: C.orange },
  { name: "The Fixer", emoji: "🔧", desc: "Called when things are on fire.", tone: "Calm under pressure, decisive", hook: "\"When [crisis hit], I [action] → [outcome].\"", color: C.red },
  { name: "The Closer", emoji: "🎯", desc: "Drives revenue. Every action → business outcome.", tone: "Results-obsessed, commercial", hook: "\"I generated [revenue] by [unconventional approach].\"", color: C.pink },
];

const TRANSFORMS = [
  { type: "Resume Repeater", emoji: "📄", bad: "Hi, I'm Rahul. B.Tech from IIT Delhi, 3 years at Infosys, Java microservices and cloud infrastructure.", whyBad: "Recites resume. No hook, no impact, no gap. Zero differentiation.", good: "I built a microservices migration that cut Infosys's API latency by 55% — the counterintuitive part was doing less, not more.", whyGood: "Specific metric, named impact, contrast, curiosity gap.", tags: ["Anchoring", "Curiosity Gap", "Pattern Interrupt"] },
  { type: "Overconfident Brag", emoji: "🦚", bad: "I'm basically the best data scientist you'll interview. ML, deep learning, NLP, CV — you name it.", whyBad: "No evidence. Listing skills ≠ proving impact. Triggers skepticism.", good: "My churn model saved $2.1M last year — built with a surprisingly simple approach most teams overlook.", whyGood: "Dollar impact replaces bravado. Humility + open loop.", tags: ["Warmth → Competence", "Cliffhanger", "Curiosity Gap"] },
  { type: "Low-Energy Deflector", emoji: "😶", bad: "Um, I don't really have much experience, but I did an internship where I helped with some data stuff...", whyBad: "Self-deprecation kills confidence. Vague language. Disqualifies self.", good: "During my internship, I built a dashboard that saved the sales team 12 hours/week — they still use it a year later.", whyGood: "Same experience, reframed. Quantified + sustainability signal.", tags: ["Positive Primacy", "Specificity", "Ownership"] },
  { type: "The Rambler", emoji: "🌀", bad: "So I graduated in 2019, joined TCS for banking, moved to Wipro for cloud, did AWS cert, now looking for product role...", whyBad: "Chronological dump. Cognitive overload. Key message buried.", good: "5 years turning messy banking systems into clean cloud architectures — last migration: 10M daily transactions, zero downtime.", whyGood: "Compressed identity. Contrast + specific scale + authority.", tags: ["Pattern Interrupt", "Anchoring", "Contrast"] },
];

const COLD_OPENS = [
  { q: "Tell me about yourself.", emoji: "👋", strategy: "Full Hook → Anchor → Gap. Home ground.", ex: "I reduced deployment failures by 62% through one automated process nobody else considered — happy to walk you through it." },
  { q: "Walk me through your resume.", emoji: "📋", strategy: "Chronological but COMPRESSED. 3 peaks, skip valleys.", ex: "Backend at [A] — cut latency 55%. Then [B] — scaled pipeline to 10M requests. Now here because your infra challenges are exactly what I solve." },
  { q: "Why should we hire you?", emoji: "🤝", strategy: "Mirror THEIR needs. Identity + value + proof.", ex: "Your posting mentions scaling real-time analytics — I've taken a system from 100K to 10M daily events with zero data loss." },
  { q: "What makes you unique?", emoji: "✨", strategy: "Contrast. What you do that most in your role DON'T.", ex: "Most data scientists optimize models. I optimize the business decision the model feeds — which is how a logistic regression beat our deep learning solution." },
];

const DELIVERY = {
  pace: [
    { label: "< 120 wpm", status: "❌ Too Slow", note: "Sounds uncertain" },
    { label: "140-160 wpm", status: "✅ Optimal", note: "Confident & clear" },
    { label: "> 180 wpm", status: "❌ Too Fast", note: "Sounds anxious" },
  ],
  pauses: [
    { when: "After Hook", dur: "0.5-1s", why: "Lets the claim land" },
    { when: "Before Gap", dur: "0.3s", why: "Signals importance" },
    { when: "After Finishing", dur: "1-2s", why: "Confidence = comfort with silence" },
  ],
  emphasis: [
    { word: "Metric / Number", how: "Vocal DROP + slower", why: "Authority" },
    { word: "Power Verb", how: "Crisp + slight emphasis", why: "Competence" },
    { word: "Curiosity Phrase", how: "Slight pitch rise", why: "Invites follow-up" },
  ],
  verbs: ["Built", "Reduced", "Generated", "Transformed", "Scaled", "Eliminated", "Discovered", "Launched", "Rescued", "Pioneered"],
};

const FORMATS_DATA = [
  { name: "In-Person 1:1", emoji: "🤝", energy: "7/10 — Warm, conversational", hookNote: "Slightly longer hooks work. Full attention.", tips: ["Strong handshake + smile before speaking", "Lean forward during hook delivery", "Match interviewer's energy in 5 seconds", "Natural eye contact — not staring"] },
  { name: "Panel Interview", emoji: "👥", energy: "8/10 — Projected, clear", hookNote: "SHORT and punchy. Multiple people = shorter spans.", tips: ["Address person who asked first", "Scan eye contact across all panelists", "Use names if introduced", "Anchor gap statement with senior person"] },
  { name: "Virtual / Zoom", emoji: "💻", energy: "8.5/10 — 15% MORE than natural", hookNote: "Slower pace. Audio compression eats fast speech.", tips: ["Look at CAMERA during hook (not screen)", "Ring light or window light on face", "Plain background, no virtual BG", "Nod slightly more (flat medium compensation)"] },
  { name: "HireVue / Recorded", emoji: "🎥", energy: "9/10 — Performance mode", hookNote: "First 5 seconds IS your interview. Reviewers skip ahead.", tips: ["Practice 5+ times before recording", "Smile before recording starts", "Under 15 seconds total intro", "End with confident nod (peak-end effect)"] },
];

const CONFIDENCE_DATA = [
  { trait: "Humility", low: { l: "Self-Deprecating", ex: "\"I'm not sure I'm qualified...\"", e: "Disqualifies yourself" }, opt: { l: "Grounded", ex: "\"I built X that achieved Y\"", e: "Facts speak" }, high: { l: "False Modesty", ex: "\"I ONLY saved $2M...\"", e: "Worse than bragging" } },
  { trait: "Assertiveness", low: { l: "Passive", ex: "\"I kind of helped...\"", e: "No ownership signal" }, opt: { l: "Ownership", ex: "\"I led the redesign → 15% lift\"", e: "Clear agency" }, high: { l: "Aggressive", ex: "\"I single-handedly...\"", e: "Nobody believes it" } },
  { trait: "Specificity", low: { l: "Vague", ex: "\"Improved things significantly\"", e: "Hiding weak results" }, opt: { l: "Precise", ex: "\"Reduced latency 800ms → 120ms\"", e: "Credible + curious" }, high: { l: "Over-Detailed", ex: "\"Python 3.11.2 with asyncio...\"", e: "Can't exec-communicate" } },
  { trait: "Energy", low: { l: "Flat", ex: "Monotone, no variation", e: "Filed as forgettable" }, opt: { l: "Engaged", ex: "Warm, natural emphasis", e: "Passion + cultural fit" }, high: { l: "Manic", ex: "\"SO EXCITED OMG!!!\"", e: "Signals desperation" } },
];

const PRESSURE_DATA = [
  { sc: "😰 Forget your intro mid-sentence", fix: "Pause. Breathe. \"Let me put that more clearly —\" then deliver anchor. Composed recovery > flawless delivery.", rule: "The pause is a power move, not weakness." },
  { sc: "✋ Interviewer interrupts", fix: "Stop. Listen. Their interruption = what they care about. Answer theirs, bridge back: \"That connects to what I was sharing —\"", rule: "Interruptions are buying signals." },
  { sc: "😐 They say \"Okay... and?\"", fix: "Don't panic. Deliver gap with more energy: \"The interesting part is HOW — want me to walk through that?\"", rule: "Usually means they want specifics." },
  { sc: "⏰ You go way over 20 words", fix: "Self-interrupt: \"Bottom line: [strongest metric] — happy to go deeper.\" Shows self-awareness.", rule: "Knowing when to stop = seniority signal." },
  { sc: "🫥 Mind goes completely blank", fix: "\"I want to give you the most relevant answer — what aspect of my background interests you most?\"", rule: "Legitimate redirect technique, not a crutch." },
  { sc: "📱 Interviewer seems distracted", fix: "Lower your voice slightly (forces lean-in), then deliver most specific metric. Volume drops > volume increases.", rule: "Contrast recaptures attention." },
];

const COACHES_DATA = [
  { name: "Jeff Su", emoji: "🎯", role: "Google PM", method: "Highlight Method", fw: "50% Present (+ metric) → 30% Past → 20% Future", insight: "Drop a small impressive data point early to prompt follow-up." },
  { name: "Andrew LaCivita", emoji: "🔄", role: "milewalk", method: "The Redirect", fw: "Answer with a Q: \"That's broad — which area is most helpful?\"", insight: "10 seconds. Prevents irrelevant info. Takes control." },
  { name: "Madeline Mann", emoji: "📸", role: "Self Made Millennial", method: "Pro Snapshot", fw: "Snapshot → 2-3 accomplishments → Why you're here", insight: "Every word: deliberate and role-related." },
  { name: "Liz Ryan", emoji: "🎯", role: "Forbes", method: "Pain-Point Pivot", fw: "Brief snapshot → Employer's pain → \"Can I solve this?\"", insight: "Shift: 'Am I good enough?' → 'Can I help?'" },
  { name: "Carla Harris", emoji: "👔", role: "Morgan Stanley", method: "Can Do, Will Do, Fit", fw: "Pick 3 words matching role → Prove each in intro", insight: "Real Q behind 'tell me about yourself' = 'Will you fit in?'" },
  { name: "Ramit Sethi", emoji: "💰", role: "IWTYB Rich", method: "Verbal Values", fw: "Specific result → \"Happy to talk about that\"", insight: "If 5,000 others could say it, it's worthless." },
];

const INDUSTRIES_DATA = [
  { name: "Amazon", emoji: "📦", color: "#FF9900", focus: "16 Leadership Principles", tip: "Lead with quantifiable customer-impact. Be concise & precise.", ex: "\"Reduced customer checkout friction by 30%, owning E2E from research to deployment.\"" },
  { name: "Google", emoji: "🔍", color: "#4285F4", focus: "Googleyness + Culture Add", tip: "Show curiosity. Signal what you ADD, not how you FIT.", ex: "\"Improved search relevance 18% by questioning an assumption everyone accepted.\"" },
  { name: "McKinsey/BCG/Bain", emoji: "💼", color: "#003B5C", focus: "Three Whys Framework", tip: "Story where consulting = logical next chapter. PEI = ~50% of decision.", ex: "\"After reducing hospital wait times 30%, I want to solve these across industries.\"" },
  { name: "Startups / YC", emoji: "🚀", color: "#F26522", focus: "Speed + Substance", tip: "<10 words on what you build. No buzzwords. Show scrappiness.", ex: "\"I build tools that automate outreach — last one tripled reply rates in 3 weeks.\"" },
  { name: "Investment Banking", emoji: "🏦", color: "#1A1A2E", focus: "Narrative Arc", tip: "GS asks this in ~13% of behavioral Qs. JP Morgan: 'without your resume.'", ex: "\"Modeled risk for $2B acquisition — the cross-border complexity excited me.\"" },
];

const MISTAKES_DATA = [
  { err: "Not tailoring to the role", fix: "Customize every intro to THIS job description", sev: 5 },
  { err: "Reciting resume chronologically", fix: "They read it. Frame the conversation your way.", sev: 5 },
  { err: "Starting with personal bio", fix: "Lead with professional impact, not birthplace.", sev: 4 },
  { err: "Rambling past 2 minutes", fix: "20-word hook + 60-second max expansion.", sev: 4 },
  { err: "Buzzwords without evidence", fix: "Replace 'hardworking team player' with a metric.", sev: 5 },
  { err: "No hook — 'I am a...'", fix: "Lead with achievement, contrast, or story.", sev: 4 },
  { err: "Being too humble", fix: "State facts confidently. Don't self-disqualify.", sev: 3 },
  { err: "Sounding robotic", fix: "Memorize bullets, not scripts. Practice naturally.", sev: 3 },
  { err: "Only talking about yourself", fix: "Connect every point to what THEY need.", sev: 4 },
  { err: "Badmouthing past employers", fix: "Frame exits as growth, never complaints.", sev: 5 },
  { err: "Education first (when experienced)", fix: "After 2+ years, education goes last.", sev: 2 },
  { err: "Listing everything", fix: "Pick 2 strongest. Quality > quantity.", sev: 3 },
];

const EXAMPLES_DATA = [
  { role: "Software Engineer", emoji: "👨‍💻", intro: "I build backend systems handling millions of daily requests — most recently cutting API response times by 40% using one architectural change.", h: "Millions (scale)", a: "40% improvement", g: "One change — what?" },
  { role: "Data Scientist", emoji: "📊", intro: "I turn messy datasets into business decisions — my last model reduced credit risk losses by 25%, and the approach was surprisingly simple.", h: "Messy→Decisions", a: "25% risk cut", g: "Surprisingly simple — how?" },
  { role: "Product Manager", emoji: "🎯", intro: "I spearheaded a checkout redesign driving 15% conversion increase and $1.2M revenue — the insight came from watching users, not analytics.", h: "Revenue grabs attention", a: "15% + $1.2M", g: "Users not analytics — why?" },
  { role: "Fresh Graduate", emoji: "🎓", intro: "During my capstone, I built a recommendation engine increasing engagement by 40% — I did it by talking to 50 real users first.", h: "40% (impressive for student)", a: "Rec engine", g: "50 real users — unusual" },
  { role: "Career Switcher", emoji: "🔄", intro: "After 8 years building financial models on Wall Street, I realized the interesting problems were in code — so I built 3 production apps.", h: "Wall Street→Code", a: "8 years credibility", g: "3 apps — what?" },
  { role: "Consultant", emoji: "💼", intro: "3 years solving healthcare ops — reducing hospital wait times by 30% through process redesign the team now runs without me.", h: "Healthcare specific", a: "30% reduction", g: "Without me — sustainable" },
];

const TRIGGERS_DATA = [
  { name: "Specificity", emoji: "🎯", desc: "\"Increased sales 34% in Q3\" > \"significantly improved sales\". Precise = credible = curious.", pwr: 5 },
  { name: "Open Loops", emoji: "🔄", desc: "\"A failing launch taught me the leadership lesson I use every day\" — brain MUST know.", pwr: 5 },
  { name: "Contrast", emoji: "⚖️", desc: "\"While most analysts report numbers, I translate data into decisions.\"", pwr: 4 },
  { name: "Quantified Cliffhanger", emoji: "📊", desc: "\"Saved $1.2M with a single change to one process.\" Scale + simplicity = irresistible.", pwr: 5 },
  { name: "Rhetorical Q", emoji: "❓", desc: "\"Ever merged 2 incompatible CRMs? That's what I solved.\" Shared context = instant rapport.", pwr: 3 },
];

const FOLLOWUP_DATA = [
  { layer: "Context", emoji: "🎬", dur: "10-15s", desc: "Set the scene. What was the problem?", ex: "Our platform was losing $200K/month to cart abandonment. 7-step checkout, 68% drop-off." },
  { layer: "Action + Insight", emoji: "⚡", dur: "20-30s", desc: "What did YOU do? What was the key insight?", ex: "Analyzed 200 user recordings. Found the killer: address verification. Eliminated it, used smart defaults." },
  { layer: "Result + Bridge", emoji: "🎯", dur: "10-15s", desc: "Quantified outcome → bridge to THEIR role.", ex: "Checkout: 32% → 51%. Recovered $130K/month. Your team faces similar challenges — which is why I'm here." },
];

const AUDIT_DATA = [
  { q: "Under 25 words?", tip: "Cut filler. Every word earns its place." },
  { q: "Contains a measurable outcome?", tip: "%, $, time saved, scale handled." },
  { q: "Creates a curiosity gap?", tip: "Does listener NEED to ask follow-up?" },
  { q: "Signals relevance to THIS role?", tip: "Mirror 1-2 JD keywords." },
  { q: "Signals ownership?", tip: "'I built/led' not 'I helped/assisted'." },
  { q: "Say it in one breath?", tip: "Read aloud. If you gasp, it's too long." },
  { q: "Free of buzzwords?", tip: "'Team player' = noise. Metric = signal." },
  { q: "Passes the 5,000 test?", tip: "Could 5,000 others say it? If yes, rewrite." },
  { q: "Has a pattern interrupt?", tip: "Would interviewer pause and think?" },
  { q: "Warmth before competence?", tip: "Human first, credentials second." },
];

// ═══════════════════════════════════════
// REUSABLE UI COMPONENTS
// ═══════════════════════════════════════

const Card = ({ children, style = {}, onClick, ...rest }) => (
  <div onClick={onClick} style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: "20px 24px", marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", cursor: onClick ? "pointer" : "default", transition: "all 0.15s ease", ...style }} {...rest}>{children}</div>
);

const Tag = ({ children, color = C.primary }) => (
  <span style={{ display: "inline-block", background: color + "18", color, fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 20, marginRight: 6, marginBottom: 4 }}>{children}</span>
);

const Callout = ({ children, emoji, color = C.primary }) => (
  <div style={{ background: color + "10", border: `1px solid ${color}25`, borderRadius: 12, padding: "16px 20px", marginBottom: 14, display: "flex", gap: 12, alignItems: "flex-start" }}>
    <span style={{ fontSize: 20, flexShrink: 0, lineHeight: 1.4 }}>{emoji}</span>
    <div style={{ fontSize: 15, color: C.text, lineHeight: 1.65 }}>{children}</div>
  </div>
);

const PwrDots = ({ n, max = 5, color = C.primary }) => (
  <div style={{ display: "flex", gap: 3 }}>{Array.from({ length: max }, (_, i) => <div key={i} style={{ width: 18, height: 5, borderRadius: 3, background: i < n ? color : C.borderLight }} />)}</div>
);

const SH = ({ children }) => <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, margin: "28px 0 14px", fontFamily: "'Nunito', sans-serif" }}>{children}</h3>;

const Body = ({ children }) => <p style={{ fontSize: 16, lineHeight: 1.7, color: C.textMid, marginBottom: 16 }}>{children}</p>;

// ═══════════════════════════════════════
// SECTION RENDERERS
// ═══════════════════════════════════════

function Sec_Science() {
  const [open, setOpen] = useState(null);
  return <>
    <Body>Research shows observers watching just the <strong>first 10-15 seconds</strong> of interviews predicted final outcomes. Your intro isn't just important — it IS the interview.</Body>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 10, marginBottom: 24 }}>
      {STATS.map((s, i) => (
        <Card key={i} style={{ textAlign: "center", padding: "18px 14px" }}>
          <div style={{ fontSize: 14, marginBottom: 4 }}>{s.emoji}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.primary }}>{s.value}</div>
          <div style={{ fontSize: 13, color: C.textLight, marginTop: 4 }}>{s.label}</div>
        </Card>
      ))}
    </div>
    <Callout emoji="💡" color={C.orange}>The first 7 seconds determine warmth + baseline competence. Everything after = confirmation bias.</Callout>
    <SH>🧠 Six Psychological Mechanisms</SH>
    {PSYCHOLOGY.map((p, i) => (
      <Card key={i} style={{ borderLeft: open === i ? `4px solid ${C.primary}` : `4px solid transparent` }} onClick={() => setOpen(open === i ? null : i)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{p.emoji} {p.name}</span>
          <span style={{ fontSize: 12, color: C.textLight }}>{p.year}</span>
        </div>
        {open === i && <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 14, color: C.textMid, lineHeight: 1.65, marginBottom: 12 }}>{p.desc}</div>
          <Callout emoji="🎯" color={C.green}><strong>Your move:</strong> {p.impact}</Callout>
        </div>}
      </Card>
    ))}
  </>;
}

function Sec_Brain() {
  const [cs, setCs] = useState("b");
  const c = cs === "a" ? CASE_A : CASE_B;
  return <>
    <Body>Understanding what happens inside the interviewer's head — second by second — gives you an unfair advantage.</Body>
    <SH>⏱️ Decision Timeline (0-90 seconds)</SH>
    {BRAIN_TL.map((t, i) => (
      <div key={i} style={{ display: "flex", gap: 14, marginBottom: 4 }}>
        <div style={{ width: 60, textAlign: "right", paddingTop: 8, flexShrink: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.primary }}>{t.time}</div>
          <div style={{ fontSize: 10, color: C.textLight }}>{t.tag}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 16, flexShrink: 0 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: C.primary, zIndex: 1 }} />
          {i < BRAIN_TL.length - 1 && <div style={{ width: 2, flex: 1, background: C.border }} />}
        </div>
        <Card style={{ flex: 1, padding: "12px 18px", marginBottom: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 2 }}>{t.label}</div>
          <div style={{ fontSize: 14, color: C.textMid, lineHeight: 1.5 }}>{t.desc}</div>
        </Card>
      </div>
    ))}
    <SH>🔬 Case Study: Internal Monologue</SH>
    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      {["a", "b"].map(k => {
        const d = k === "a" ? CASE_A : CASE_B;
        return <button key={k} onClick={() => setCs(k)} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${cs === k ? (d.pass ? C.green : C.red) : C.border}`, background: cs === k ? (d.pass ? C.greenBg : C.redBg) : C.card, color: cs === k ? (d.pass ? C.greenDark : C.red) : C.textLight, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{d.label}</button>;
      })}
    </div>
    <Card style={{ borderLeft: `4px solid ${c.pass ? C.green : C.red}` }}>
      <div style={{ background: c.pass ? C.greenBg : C.redBg, borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 14, color: c.pass ? C.greenDark : C.red, fontStyle: "italic", lineHeight: 1.6 }}>"{c.intro}"</div>
      {c.thoughts.map((t, i) => (
        <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: i < c.thoughts.length - 1 ? `1px solid ${C.borderLight}` : "none", alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: C.textLight, minWidth: 28 }}>{t.t}</span>
          <span style={{ fontSize: 14, color: C.textMid, flex: 1 }}>{t.msg}</span>
          <span style={{ fontSize: 18 }}>{t.mood}</span>
        </div>
      ))}
      <div style={{ marginTop: 14, padding: "10px", borderRadius: 10, background: c.pass ? C.greenBg : C.redBg, textAlign: "center", fontWeight: 700, fontSize: 15, color: c.pass ? C.greenDark : C.red }}>{c.verdict}</div>
    </Card>
    <Callout emoji="🔑" color={C.primary}>Interviewers justify to panels using your first sentence. Candidate B gives quotable ammunition: "She reduced failures by 62%." Candidate A gives nothing memorable.</Callout>
  </>;
}

function Sec_Formula() {
  return <>
    <Body>After analyzing 12+ career coaches, one universal formula emerged:</Body>
    {FORMULA.map(f => (
      <Card key={f.n} style={{ borderLeft: `4px solid ${f.color}`, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 24 }}>{f.emoji}</span>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: f.color, textTransform: "uppercase", letterSpacing: 1.5 }}>Part {f.n}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>{f.name} <span style={{ fontWeight: 400, color: C.textLight }}>— {f.sub}</span></div>
          </div>
        </div>
        <div style={{ fontSize: 15, color: C.textMid, lineHeight: 1.7, marginBottom: 12 }}>{f.desc}</div>
        <Callout emoji="💡" color={f.color}>{f.tip}</Callout>
      </Card>
    ))}
  </>;
}

function Sec_Signals() {
  return <>
    <Body>Advanced candidates send <strong>reputation signals</strong> that position them in the interviewer's mental hierarchy. Every word choice carries implicit meaning.</Body>
    {SIGNALS.map((s, i) => (
      <Card key={i}>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 12 }}>{s.emoji} {s.name}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
          <div style={{ background: C.redBg, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.red, marginBottom: 4 }}>❌ WEAK</div>
            <div style={{ fontSize: 13, color: C.textMid, fontStyle: "italic" }}>{s.bad}</div>
          </div>
          <div style={{ background: C.greenBg, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.greenDark, marginBottom: 4 }}>✅ POWER</div>
            <div style={{ fontSize: 13, color: C.textMid, fontStyle: "italic" }}>{s.good}</div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: C.primary, fontWeight: 600 }}>⚡ {s.rule}</div>
      </Card>
    ))}
  </>;
}

function Sec_Archetypes() {
  const [sel, setSel] = useState(null);
  return <>
    <Body>Your intro should reflect a <strong>strategic identity</strong>. Pick the archetype that fits your strengths:</Body>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 10, marginBottom: 16 }}>
      {ARCHETYPES.map((a, i) => (
        <Card key={i} style={{ textAlign: "center", padding: "16px 12px", border: sel === i ? `2px solid ${a.color}` : `1px solid ${C.border}`, background: sel === i ? a.color + "10" : C.card }} onClick={() => setSel(sel === i ? null : i)}>
          <div style={{ fontSize: 28, marginBottom: 6 }}>{a.emoji}</div>
          <div style={{ fontWeight: 700, fontSize: 14, color: sel === i ? a.color : C.text }}>{a.name}</div>
        </Card>
      ))}
    </div>
    {sel !== null && <Card style={{ borderLeft: `4px solid ${ARCHETYPES[sel].color}` }}>
      <div style={{ fontSize: 13, color: C.textMid, marginBottom: 8 }}>{ARCHETYPES[sel].desc}</div>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.textLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Tone</div>
      <div style={{ fontSize: 14, color: C.text, marginBottom: 12 }}>{ARCHETYPES[sel].tone}</div>
      <Callout emoji="🎤" color={ARCHETYPES[sel].color}><strong>Hook Template:</strong> {ARCHETYPES[sel].hook}</Callout>
    </Card>}
  </>;
}

function Sec_Transforms() {
  const [a, setA] = useState(0);
  const t = TRANSFORMS[a];
  return <>
    <Body>Watch the same candidate go from forgettable to unforgettable:</Body>
    <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
      {TRANSFORMS.map((tr, i) => <button key={i} onClick={() => setA(i)} style={{ padding: "8px 14px", borderRadius: 20, border: `1px solid ${a === i ? C.primary : C.border}`, background: a === i ? C.primaryBg : C.card, color: a === i ? C.primary : C.textLight, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{tr.emoji} {tr.type}</button>)}
    </div>
    <Card style={{ background: C.redBg, borderColor: "#F5D0C5" }}>
      <div style={{ fontWeight: 700, color: C.red, marginBottom: 8, fontSize: 13 }}>❌ BEFORE</div>
      <div style={{ fontSize: 15, fontStyle: "italic", color: "#7F1D1D", lineHeight: 1.6, marginBottom: 10 }}>"{t.bad}"</div>
      <div style={{ fontSize: 14, color: C.textMid }}>{t.whyBad}</div>
    </Card>
    <div style={{ textAlign: "center", fontSize: 24, padding: "4px 0" }}>⬇️</div>
    <Card style={{ background: C.greenBg, borderColor: "#A7E8CB" }}>
      <div style={{ fontWeight: 700, color: C.greenDark, marginBottom: 8, fontSize: 13 }}>✅ AFTER</div>
      <div style={{ fontSize: 15, fontStyle: "italic", color: "#14532D", lineHeight: 1.6, marginBottom: 10 }}>"{t.good}"</div>
      <div style={{ fontSize: 14, color: C.textMid, marginBottom: 10 }}>{t.whyGood}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{t.tags.map((tg, i) => <Tag key={i} color={C.green}>{tg}</Tag>)}</div>
    </Card>
  </>;
}

function Sec_ColdOpen() {
  return <>
    <Body>Same 20-word structure adapts to every question format:</Body>
    {COLD_OPENS.map((c, i) => (
      <Card key={i}>
        <div style={{ fontSize: 17, fontWeight: 700, color: C.primary, marginBottom: 8 }}>{c.emoji} "{c.q}"</div>
        <div style={{ fontSize: 14, color: C.textMid, marginBottom: 10 }}>🎯 <strong>Strategy:</strong> {c.strategy}</div>
        <Callout emoji="💬" color={C.blue}><em>"{c.ex}"</em></Callout>
      </Card>
    ))}
  </>;
}

function Sec_Delivery() {
  return <>
    <Body>Content = half. Delivery = the other half. These mechanics are trainable.</Body>
    <SH>⏱️ Pace Guide</SH>
    <Card>
      <div style={{ fontSize: 14, color: C.textMid, marginBottom: 12 }}>Your 20-word intro should take <strong>8-10 seconds</strong> to deliver.</div>
      {DELIVERY.pace.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: i < 2 ? `1px solid ${C.borderLight}` : "none" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: p.status.startsWith("✅") ? C.green : C.red, minWidth: 100 }}>{p.label}</span>
          <span style={{ fontSize: 13, fontWeight: 600, minWidth: 90 }}>{p.status}</span>
          <span style={{ fontSize: 13, color: C.textLight }}>{p.note}</span>
        </div>
      ))}
    </Card>
    <SH>⏸️ Strategic Pauses</SH>
    {DELIVERY.pauses.map((p, i) => (
      <Card key={i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 20px" }}>
        <div style={{ background: C.primaryBg, borderRadius: 10, padding: "8px 12px", minWidth: 60, textAlign: "center", fontWeight: 700, color: C.primary, fontSize: 14 }}>{p.dur}</div>
        <div><div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{p.when}</div><div style={{ fontSize: 13, color: C.textMid }}>{p.why}</div></div>
      </Card>
    ))}
    <SH>🗣️ Vocal Emphasis</SH>
    {DELIVERY.emphasis.map((e, i) => (
      <Card key={i} style={{ padding: "14px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{e.word}</span>
          <Tag>{e.why}</Tag>
        </div>
        <div style={{ fontSize: 13, color: C.textMid, marginTop: 4 }}>🎤 {e.how}</div>
      </Card>
    ))}
    <SH>💪 Power Verbs</SH>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{DELIVERY.verbs.map((v, i) => <Tag key={i} color={C.green}>{v}</Tag>)}</div>
  </>;
}

function Sec_Format() {
  const [a, setA] = useState(0);
  const f = FORMATS_DATA[a];
  return <>
    <Body>Different formats need different calibration:</Body>
    <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
      {FORMATS_DATA.map((fm, i) => <button key={i} onClick={() => setA(i)} style={{ padding: "8px 14px", borderRadius: 20, border: `1px solid ${a === i ? C.primary : C.border}`, background: a === i ? C.primaryBg : C.card, color: a === i ? C.primary : C.textLight, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{fm.emoji} {fm.name}</button>)}
    </div>
    <Card style={{ borderLeft: `4px solid ${C.primary}` }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 14 }}>{f.emoji} {f.name}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        <div style={{ background: C.primaryBg, borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 11, fontWeight: 700, color: C.primary, marginBottom: 4 }}>ENERGY</div><div style={{ fontSize: 14, color: C.text }}>{f.energy}</div></div>
        <div style={{ background: C.blueBg, borderRadius: 10, padding: "12px 14px" }}><div style={{ fontSize: 11, fontWeight: 700, color: C.blue, marginBottom: 4 }}>HOOK NOTE</div><div style={{ fontSize: 14, color: C.text }}>{f.hookNote}</div></div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.textLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>📋 Tips</div>
      {f.tips.map((tip, i) => <div key={i} style={{ display: "flex", gap: 8, padding: "6px 0", fontSize: 14, color: C.textMid }}><span style={{ color: C.primary, fontWeight: 700 }}>{i + 1}.</span> {tip}</div>)}
    </Card>
  </>;
}

function Sec_Confidence() {
  return <>
    <Body>Most students either undersell or oversell. Find the sweet spot:</Body>
    {CONFIDENCE_DATA.map((r, i) => (
      <Card key={i}>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 12 }}>⚖️ {r.trait}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[
            { d: r.low, bg: C.redBg, c: C.red, lb: "❌ Too Low" },
            { d: r.opt, bg: C.greenBg, c: C.greenDark, lb: "✅ Optimal" },
            { d: r.high, bg: C.orangeBg, c: C.orangeDark, lb: "⚠️ Too High" },
          ].map((col, j) => (
            <div key={j} style={{ background: col.bg, borderRadius: 10, padding: "12px 10px" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: col.c, marginBottom: 4 }}>{col.lb}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 4 }}>{col.d.l}</div>
              <div style={{ fontSize: 11, color: C.textMid, fontStyle: "italic", marginBottom: 4, lineHeight: 1.3 }}>{col.d.ex}</div>
              <div style={{ fontSize: 10, color: C.textLight, lineHeight: 1.3 }}>{col.d.e}</div>
            </div>
          ))}
        </div>
      </Card>
    ))}
  </>;
}

function Sec_Pressure() {
  return <>
    <Body>Most people freeze under pressure. These recovery scripts turn stumbles into power moves:</Body>
    {PRESSURE_DATA.map((s, i) => (
      <Card key={i}>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 12 }}>{s.sc}</div>
        <Callout emoji="🛡️" color={C.green}><strong>Recovery:</strong> {s.fix}</Callout>
        <div style={{ fontSize: 13, color: C.orange, fontWeight: 600 }}>💡 {s.rule}</div>
      </Card>
    ))}
  </>;
}

function Sec_Coaches() {
  const [o, setO] = useState(null);
  return <>
    <Body>Two schools: <strong>Present-Past-Future</strong> and <strong>Take Control</strong>. Tap to explore:</Body>
    {COACHES_DATA.map((c, i) => (
      <Card key={i} style={{ borderLeft: o === i ? `4px solid ${C.primary}` : `4px solid transparent` }} onClick={() => setO(o === i ? null : i)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 600, color: C.text, fontSize: 15 }}>{c.emoji} {c.name} <span style={{ fontWeight: 400, color: C.textLight, fontSize: 13 }}>— {c.role}</span></span>
          <Tag>{c.method}</Tag>
        </div>
        {o === i && <div style={{ marginTop: 12 }}>
          <div style={{ background: C.bg, borderRadius: 10, padding: "12px 16px", marginBottom: 10, fontSize: 14, color: C.textMid, lineHeight: 1.6 }}>{c.fw}</div>
          <Callout emoji="💡" color={C.orange}><em>"{c.insight}"</em></Callout>
        </div>}
      </Card>
    ))}
  </>;
}

function Sec_Industry() {
  const [o, setO] = useState(null);
  return <>
    <Body>Every company evaluates differently. Tap to see what they look for:</Body>
    {INDUSTRIES_DATA.map((ind, i) => (
      <Card key={i} style={{ borderLeft: o === i ? `4px solid ${ind.color}` : `4px solid transparent` }} onClick={() => setO(o === i ? null : i)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 600, color: C.text, fontSize: 15 }}>{ind.emoji} {ind.name}</span>
          <Tag color={ind.color}>{ind.focus}</Tag>
        </div>
        {o === i && <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 14, color: C.textMid, lineHeight: 1.6, marginBottom: 10 }}>🎯 {ind.tip}</div>
          <Callout emoji="💬" color={ind.color}><em>{ind.ex}</em></Callout>
        </div>}
      </Card>
    ))}
  </>;
}

function Sec_Mistakes() {
  const [h, setH] = useState(null);
  return <>
    <Body>Tap each mistake to see the fix. Dots = how damaging:</Body>
    {MISTAKES_DATA.map((m, i) => (
      <Card key={i} style={{ padding: "14px 20px", background: h === i ? C.redBg : C.card }} onClick={() => setH(h === i ? null : i)}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontWeight: 700, color: C.primary, fontSize: 14, minWidth: 24 }}>{String(i + 1).padStart(2, "0")}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{m.err}</div>
            {h === i && <div style={{ fontSize: 13, color: C.greenDark, marginTop: 6 }}>✅ {m.fix}</div>}
          </div>
          <PwrDots n={m.sev} color={C.red} />
        </div>
      </Card>
    ))}
  </>;
}

function Sec_Examples() {
  const [show, setShow] = useState({});
  return <>
    <Body>Each follows <strong>Hook → Anchor → Gap</strong>. Tap breakdown to see mechanics:</Body>
    {EXAMPLES_DATA.map((ex, i) => (
      <Card key={i}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <Tag color={C.primary}>{ex.emoji} {ex.role}</Tag>
          <button onClick={() => setShow({ ...show, [i]: !show[i] })} style={{ background: C.primaryBg, border: "none", color: C.primary, fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20, cursor: "pointer" }}>{show[i] ? "Hide" : "Breakdown"}</button>
        </div>
        <div style={{ fontSize: 15, fontStyle: "italic", color: C.text, lineHeight: 1.7 }}>"{ex.intro}"</div>
        {show[i] && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
          <div style={{ background: C.orangeBg, borderRadius: 10, padding: "10px 12px" }}><div style={{ fontSize: 10, fontWeight: 700, color: C.orangeDark }}>⚡ HOOK</div><div style={{ fontSize: 12, color: C.textMid, marginTop: 4 }}>{ex.h}</div></div>
          <div style={{ background: C.blueBg, borderRadius: 10, padding: "10px 12px" }}><div style={{ fontSize: 10, fontWeight: 700, color: C.blue }}>⚓ ANCHOR</div><div style={{ fontSize: 12, color: C.textMid, marginTop: 4 }}>{ex.a}</div></div>
          <div style={{ background: C.primaryBg, borderRadius: 10, padding: "10px 12px" }}><div style={{ fontSize: 10, fontWeight: 700, color: C.primary }}>🔮 GAP</div><div style={{ fontSize: 12, color: C.textMid, marginTop: 4 }}>{ex.g}</div></div>
        </div>}
      </Card>
    ))}
  </>;
}

function Sec_Triggers() {
  return <>
    <Body>Five techniques that trigger the "tell me more" response:</Body>
    {TRIGGERS_DATA.map((t, i) => (
      <Card key={i}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontWeight: 700, color: C.text, fontSize: 15 }}>{t.emoji} {t.name}</span>
          <PwrDots n={t.pwr} />
        </div>
        <div style={{ fontSize: 14, color: C.textMid, lineHeight: 1.6 }}>{t.desc}</div>
      </Card>
    ))}
    <Callout emoji="🔑" color={C.primary}>The goal is NOT to tell them about yourself. It's to make them <strong>want to ask</strong>. You're setting hooks, not delivering monologues.</Callout>
  </>;
}

function Sec_FollowUp() {
  return <>
    <Body>They say "Tell me more." Now what? Use the <strong>3-Layer Expansion</strong>:</Body>
    {FOLLOWUP_DATA.map((l, i) => (
      <div key={i} style={{ display: "flex", gap: 14, marginBottom: 4 }}>
        <div style={{ width: 60, textAlign: "right", paddingTop: 8, flexShrink: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.primary }}>{l.dur}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 16, flexShrink: 0 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: C.primary, zIndex: 1 }} />
          {i < 2 && <div style={{ width: 2, flex: 1, background: C.border }} />}
        </div>
        <Card style={{ flex: 1, padding: "16px 20px", marginBottom: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 6 }}>{l.emoji} Layer {i + 1}: {l.layer}</div>
          <div style={{ fontSize: 14, color: C.textMid, marginBottom: 10, lineHeight: 1.5 }}>{l.desc}</div>
          <Callout emoji="💬" color={C.blue}><em>"{l.ex}"</em></Callout>
        </Card>
      </div>
    ))}
    <SH>🚫 Don't Do This</SH>
    {["Don't repeat your intro", "Don't go chronological", "Don't add new achievements — deepen the teased one", "Don't exceed 60 seconds total", "Don't forget to bridge to their JD"].map((a, i) => <div key={i} style={{ display: "flex", gap: 8, padding: "5px 0", fontSize: 14, color: C.textMid }}><span style={{ color: C.red }}>✗</span> {a}</div>)}
  </>;
}

function Sec_Builder() {
  const [hook, setHook] = useState("");
  const [anchor, setAnchor] = useState("");
  const [gap, setGap] = useState("");
  const combined = [hook, anchor, gap].filter(Boolean).join(" — ");
  const wc = combined ? combined.split(/\s+/).length : 0;
  const inp = { width: "100%", background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: "14px 16px", color: C.text, fontSize: 15, outline: "none", boxSizing: "border-box", fontFamily: "inherit" };
  return <>
    <Body>Use the 3-part formula. Fill each field, watch your intro come together:</Body>
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {[
        { l: "⚡ Hook — Pattern Interrupt", v: hook, s: setHook, p: "e.g., I reduced deployment failures by 62%" },
        { l: "⚓ Anchor — Identity + Impact", v: anchor, s: setAnchor, p: "e.g., through one automated process nobody considered" },
        { l: "🔮 Gap — Curiosity Trigger", v: gap, s: setGap, p: "e.g., happy to walk you through the surprising part" },
      ].map(f => <div key={f.l}><label style={{ fontSize: 12, fontWeight: 700, color: C.primary, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 }}>{f.l}</label><input style={inp} placeholder={f.p} value={f.v} onChange={e => f.s(e.target.value)} /></div>)}
    </div>
    {combined && <Card style={{ marginTop: 20, borderLeft: `4px solid ${C.primary}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: C.primary, textTransform: "uppercase", letterSpacing: 1 }}>Your 20-Word Intro</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: wc <= 22 ? C.green : wc <= 28 ? C.orangeDark : C.red }}>{wc} words {wc <= 22 ? "✅" : wc <= 28 ? "⚠️" : "❌"}</span>
      </div>
      <div style={{ fontSize: 17, fontStyle: "italic", color: C.text, lineHeight: 1.7 }}>"{combined}"</div>
    </Card>}
  </>;
}

function Sec_Audit() {
  const [sc, setSc] = useState({});
  const total = Object.values(sc).filter(Boolean).length;
  const g = total >= 9 ? { l: "A+", c: C.green, bg: C.greenBg, m: "🔥 Elite. You'll stand out anywhere." } : total >= 7 ? { l: "B+", c: C.orangeDark, bg: C.orangeBg, m: "💪 Strong. Polish 1-2 weak spots." } : total >= 5 ? { l: "C", c: C.orange, bg: C.orangeBg, m: "⚠️ Needs work. Focus on specificity + gap." } : { l: "D", c: C.red, bg: C.redBg, m: "🔄 Rewrite needed. Use the formula from scratch." };
  return <>
    <Body>Score your intro against 10 criteria. Be honest — this is for YOU:</Body>
    {AUDIT_DATA.map((c, i) => (
      <Card key={i} style={{ padding: "12px 18px", background: sc[i] ? C.greenBg : C.card, borderColor: sc[i] ? "#A7E8CB" : C.border }} onClick={() => setSc({ ...sc, [i]: !sc[i] })}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${sc[i] ? C.green : C.border}`, background: sc[i] ? C.green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#fff", fontWeight: 700, flexShrink: 0 }}>{sc[i] ? "✓" : ""}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: sc[i] ? C.greenDark : C.text }}>{c.q}</div>
            <div style={{ fontSize: 12, color: C.textLight, marginTop: 2 }}>{c.tip}</div>
          </div>
        </div>
      </Card>
    ))}
    <Card style={{ textAlign: "center", padding: "28px 24px", background: g.bg, marginTop: 8 }}>
      <div style={{ fontSize: 48, fontWeight: 800, color: g.c }}>{g.l}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: C.text, marginTop: 4 }}>{total}/10</div>
      <div style={{ fontSize: 15, color: C.textMid, marginTop: 8 }}>{g.m}</div>
      <div style={{ width: "100%", height: 8, background: C.borderLight, borderRadius: 4, marginTop: 16 }}>
        <div style={{ width: `${total * 10}%`, height: "100%", background: g.c, borderRadius: 4, transition: "width 0.4s ease" }} />
      </div>
    </Card>
  </>;
}

// ═══════════════════════════════════════
// SECTION MAP
// ═══════════════════════════════════════

const SMAP = { science: Sec_Science, brain: Sec_Brain, formula: Sec_Formula, signals: Sec_Signals, archetypes: Sec_Archetypes, transforms: Sec_Transforms, coldopen: Sec_ColdOpen, delivery: Sec_Delivery, format: Sec_Format, confidence: Sec_Confidence, pressure: Sec_Pressure, coaches: Sec_Coaches, industry: Sec_Industry, mistakes: Sec_Mistakes, examples: Sec_Examples, triggers: Sec_Triggers, followup: Sec_FollowUp, builder: Sec_Builder, audit: Sec_Audit };

// ═══════════════════════════════════════
// APP
// ═══════════════════════════════════════

export default function App() {
  const [active, setActive] = useState("science");
  const ref = useRef(null);
  const cur = SECTIONS.find(s => s.id === active);
  const Comp = SMAP[active];
  const grps = GROUPS.map(g => ({ ...g, items: SECTIONS.filter(s => s.group === g.name) }));

  useEffect(() => { if (ref.current) ref.current.scrollTo({ top: 0, behavior: "smooth" }); }, [active]);

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Nunito', -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #D1D5DB; border-radius: 2px; }
        input:focus { border-color: ${C.primary} !important; background: #fff !important; }
        @media (max-width: 768px) {
          .layout { flex-direction: column !important; }
          .sidebar { width: 100% !important; max-height: none !important; position: relative !important; border-right: none !important; border-bottom: 1px solid ${C.border} !important; }
          .sidebar-inner { display: flex !important; overflow-x: auto !important; gap: 4px !important; padding: 10px !important; }
          .sidebar-inner .grp-label { display: none !important; }
          .content-area { padding: 20px 16px !important; }
        }
      `}</style>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #6C5CE7 0%, #A29BFE 50%, #74B9FF 100%)", padding: "36px 28px 28px", color: "#fff" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <h1 style={{ fontSize: "clamp(22px, 5vw, 34px)", fontWeight: 900, marginBottom: 8, lineHeight: 1.2 }}>
            🎯 The 20-Word Interview Intro Playbook
          </h1>
          <p style={{ fontSize: 15, opacity: 0.9, marginBottom: 20 }}>Complete system to make interviewers say "Tell Me More" | 2026 Edition</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {[
              { v: "19", l: "Sections", e: "📚" },
              { v: "6", l: "Role Templates", e: "💎" },
              { v: "100+", l: "Companies", e: "🏢" },
              { v: "7s", l: "To Impress", e: "⏱️" },
            ].map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", borderRadius: 12, padding: "14px 20px", minWidth: 120, textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 900 }}>{s.e} {s.v}</div>
                <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="layout" style={{ display: "flex", maxWidth: 1100, margin: "0 auto" }}>
        {/* SIDEBAR */}
        <nav className="sidebar" style={{ width: 230, borderRight: `1px solid ${C.border}`, position: "sticky", top: 0, alignSelf: "flex-start", maxHeight: "100vh", overflowY: "auto", background: "#fff", flexShrink: 0 }}>
          <div className="sidebar-inner" style={{ padding: "14px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
            {grps.map(g => (
              <div key={g.name} style={{ marginBottom: 8 }}>
                <div className="grp-label" style={{ fontSize: 10, fontWeight: 800, color: C.textLight, textTransform: "uppercase", letterSpacing: 2, padding: "6px 12px 4px" }}>{g.emoji} {g.name}</div>
                {g.items.map(s => (
                  <div key={s.id} onClick={() => setActive(s.id)} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, cursor: "pointer",
                    background: active === s.id ? C.primaryBg : "transparent",
                    borderLeft: active === s.id ? `3px solid ${C.primary}` : "3px solid transparent",
                    transition: "all 0.15s",
                  }}>
                    <span style={{ fontSize: 14 }}>{s.emoji}</span>
                    <span style={{ fontSize: 13, fontWeight: active === s.id ? 700 : 500, color: active === s.id ? C.primary : C.textMid }}>{s.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </nav>

        {/* CONTENT */}
        <main ref={ref} className="content-area" style={{ flex: 1, padding: "32px 36px", maxWidth: 740, overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 28 }}>{cur.emoji}</span>
            <Tag color={cur.color}>{cur.group}</Tag>
          </div>
          <h2 style={{ fontSize: "clamp(22px, 4vw, 28px)", fontWeight: 800, color: C.text, marginBottom: 20, lineHeight: 1.3 }}>{cur.title}</h2>
          <Comp />
          <div style={{ height: 60 }} />
        </main>
      </div>
    </div>
  );
}
