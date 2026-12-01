// ─────────────────────────────────────────────────────────────
//  Everything on the site comes from this file.
//  Stops are drawn on the line in the order they appear here
//  (oldest first). Anything left empty is simply hidden.
// ─────────────────────────────────────────────────────────────

export type StopKind = "internship" | "project" | "campus";

export type Stop = {
  id: string;
  kind: StopKind;
  title: string; // name on the map
  role: string; // one line under it
  when?: string;
  where?: string;
  summary: string;
  bullets?: string[];
  tags?: string[];
  links?: { label: string; href: string }[];
};

export const site = {
  name: "Shriyans Gunda",
  headline: "Aspiring forward deployed engineer",
  intro:
    "I've been the PM writing the spec and the engineer writing the code. I want a role that's both, close to the people who'll use what I build.",
  status: "Summer 2027 internships · Spring/Fall co-ops",
  roles: "SWE · PM · AI/ML · Forward deployed",
  location: "New Jersey · open to relocating",

  // TODO: make this sound like you. A line only you could write beats a polished one.
  summary: [
    "The part I like most is when a vague problem turns into something real. At Microsoft that meant going from 20+ user interviews to a prototype I built myself. At Little Red Riding Hood it meant rebuilding a payment flow that real customers depended on.",
    "That's why forward deployed engineering appeals to me. You stay close to the people who have the problem, and you're the one who ships the fix. When I'm not at an internship I'm usually building something, or teaching new BITS members how to train their first model.",
  ],

  education: {
    school: "Rutgers University–New Brunswick",
    degree: "B.S. Computer Science & Data Science",
    when: "Expected May 2028",
    gpa: "3.73 · Dean's List (×3)",
    coursework: "Data Structures, Algorithms, Discrete Structures, Computer Architecture, Data Management",
  },

  skills: {
    Languages: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C", "R", "HTML/CSS"],
    Frameworks: ["Next.js", "React", "Tailwind", "FastAPI", "PyTorch", "TensorFlow", "OpenCV", "Pandas", "NumPy"],
    "Tools & cloud": ["Git", "GitHub Actions", "Docker", "Supabase", "Vercel", "AWS", "Azure", "GCP", "Figma"],
    Product: ["User research", "PRDs & specs", "Prototyping", "A/B testing", "AI evals", "Roadmapping"],
  },

  email: "Shriyansg@gmail.com",
  linkedin: "https://www.linkedin.com/in/Shriyans-Gunda",
  github: "https://github.com/Shriyans-g",
  resume: "/resume.pdf", // put your resume at public/resume.pdf
};

export const stops: Stop[] = [
  {
    id: "blueprint-swe",
    kind: "internship",
    title: "Blueprint",
    role: "Software Engineering Intern",
    when: "Jan – Apr 2025",
    where: "New Brunswick, NJ",
    summary: "Backend work on Python and SQL REST services during a semester-long product team.",
    bullets: [
      "Architected services in Python and SQL using HTTP client-server protocols and RESTful design",
      "Shipped 3 features over 6 two-week Agile sprints, reviewing 8+ teammates' PRs",
      "Designed a socket-based login system over SQLite with session-token auth for 50+ test users",
    ],
    tags: ["Python", "SQL", "REST", "SQLite"],
  },
  {
    id: "blueprint-pm",
    kind: "internship",
    title: "Blueprint",
    role: "Product Management Intern",
    when: "Jan – Apr 2025",
    where: "New Brunswick, NJ",
    summary: "Ran the product side of a Rutgers dining and transit app, in the same semester as the SWE role.",
    bullets: [
      "Led market research and MVP scoping for a Rutgers dining & transit app, coordinating cross-functional teams",
      "Developed value propositions and KPI/OKR frameworks across 3 product areas",
      "Delivered product pitches and data-driven presentations to stakeholders and the peer cohort",
    ],
    tags: ["MVP scoping", "Market research", "OKRs"],
  },
  {
    id: "drop-zone",
    kind: "project",
    title: "DropZone",
    role: "Full-stack marketplace",
    when: "May 2025 – present",
    summary: "A full-stack marketplace with listings, search and checkout, used by 100+ people.",
    bullets: [
      "Secured user data with Supabase Auth, Row Level Security policies, and PostgreSQL triggers that automate profile setup",
      "Responsive Tailwind + Framer Motion UI loading in under 1.5s on mobile, deployed to Vercel via CI/CD",
    ],
    tags: ["Next.js", "Supabase", "PostgreSQL", "Tailwind"],
    links: [{ label: "Live site", href: "https://drop-zone-prototype.vercel.app/" }],
  },
  {
    id: "speech-to-text",
    kind: "project",
    title: "Live Captions",
    role: "Real-time speech-to-text",
    when: "May – Jul 2025",
    summary: "Live captions and translation for any audio on your computer, in 50+ languages.",
    bullets: [
      "Cut transcription latency by 50% by splitting audio capture, Whisper inference, and translation across threaded queues",
      "Translucent PyQt5 overlay with dynamic wrapping that keeps captions under two lines",
    ],
    tags: ["Python", "OpenAI Whisper", "PyQt5", "Threading"],
  },
  {
    id: "job-tracker",
    kind: "project",
    title: "Job Tracker",
    role: "Gmail → Sheets automation",
    when: "Jun 2025",
    summary: "A Python tool that reads my inbox and keeps a spreadsheet of every job application and its status up to date.",
    bullets: [
      "Parsed 100+ emails with regex heuristics to classify applications as Applied, Offer, or Rejected",
      "Synced status updates to Google Sheets through the Gmail and Sheets APIs",
      "Implemented OAuth 2.0 with encrypted token caching, enabling 200+ single-command runs without re-auth",
    ],
    tags: ["Python", "Gmail API", "Google Sheets API", "OAuth 2.0"],
  },
  {
    id: "lrrh",
    kind: "internship",
    title: "Little Red Riding Hood",
    role: "Software Engineering Intern",
    when: "Sep – Dec 2025",
    where: "New Brunswick, NJ · via Rutgers MBS Externship Exchange",
    summary: "Led a team of externs cleaning up and hardening the company's Python codebase, working directly with the CTO.",
    bullets: [
      "Managed 5 externs to clean up core Python code, closing 12 bugs and streamlining 5 key user flows",
      "Worked with the CTO to harden reliability, writing 50+ integration tests and raising coverage to 75%",
      "Rebuilt the payment path with retry safeguards and verified webhooks, cutting duplicate/failed attempts by 40%",
    ],
    tags: ["Python", "Payments", "Testing"],
  },
  {
    id: "phi-chi-theta",
    kind: "campus",
    title: "Phi Chi Theta",
    role: "Director of Athletics",
    when: "Dec 2025 – present",
    summary: "Run athletics and wellness for the Alpha Omega chapter of Phi Chi Theta, a professional business fraternity.",
    bullets: [
      "Plan and lead 10+ athletic and wellness events each semester for 60+ members, managing budgets and intramural registration",
      "Boosted event turnout 30% by building a points-tracking web app for a semester-long chapter competition",
    ],
  },
  {
    id: "bits",
    kind: "campus",
    title: "Rutgers BITS",
    role: "Director of New Member Education",
    when: "Apr 2026 – present",
    summary: "Business Information Technology Society.",
    bullets: [
      "Co-organized BITS' flagship Datathon and recruiting events, drawing 150+ attendees with industry sponsors",
      "Designed and teach a technical curriculum for 15+ new members a semester, taking them from data cleaning in SQL and Python to training their own PyTorch models",
    ],
  },
  {
    id: "microsoft",
    kind: "internship",
    title: "Microsoft",
    role: "AI Product Management Intern · SharePoint AI Experiences",
    when: "May – Aug 2026",
    where: "Redmond, WA",
    summary: "Owned an AI-powered SharePoint Lists feature end to end, from user research to a shipped internal rollout. Received a return offer.",
    bullets: [
      "Synthesized 20+ user interviews and 4 competitor audits into technical requirements, user scenarios, and P0 roadmap decisions",
      "Built an end-to-end React/TypeScript prototype in Fluent UI that suggests, previews, and applies AI-generated column changes across 5+ enterprise workflows, cutting manual list setup from 8 steps to 5",
      "Wrote the launch-ready spec covering telemetry, system constraints, and rollout, shipping to 1,000+ MSIT users ahead of external release",
      "Built an evaluation framework scoring AI column suggestions on 8 quality criteria against a pre-feature baseline, validating a ~20% accuracy improvement",
    ],
    tags: ["AI evals", "React", "TypeScript", "Fluent UI", "PRDs"],
  },
  {
    id: "deepfake",
    kind: "project",
    title: "Deepfake Detector",
    role: "Computer vision · ML",
    when: "",
    summary: "A ResNet50 model that spots deepfaked faces with 96% accuracy and shows where it's looking.",
    bullets: [
      "Exposed a cross-dataset generalization gap (0.99 → 0.63 AUC) and showed diverse training data lifts unseen AUC to 0.85",
      "Built an OpenCV pipeline turning 11.5K videos into 115K face crops with parallel workers and identity-based splits",
      "Served Grad-CAM heatmaps through a Dockerized FastAPI + Next.js app, using temperature scaling to cut calibration error 4×",
    ],
    tags: ["PyTorch", "OpenCV", "FastAPI", "Docker", "Next.js"],
    links: [{ label: "GitHub", href: "https://github.com/Shriyans-g/deepfake-detector" }],
  },
];

export const kindLabel: Record<StopKind, string> = {
  internship: "Internship",
  project: "Project",
  campus: "Leadership",
};
