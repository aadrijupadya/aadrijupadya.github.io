/** Filterable project categories, in display order. */
export const PROJECT_CATEGORIES = ["Hackathons", "Learning", "Tools"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

/** Kind of action button a project card can show. */
export type ProjectLinkKind = "demo" | "github" | "website" | "devpost";

export interface ProjectLink {
  kind: ProjectLinkKind;
  /** Overrides the default button text, e.g. when a project has two GitHub links. */
  label?: string;
  href: string;
}

export interface Project {
  category: ProjectCategory;
  title: string;
  /** Short label above the title, e.g. where or why it was built. */
  context?: string;
  summary: string;
  tech: readonly string[];
  /** Action buttons; the first is styled as the primary one. */
  links: readonly ProjectLink[];
}

export const PROJECTS: readonly Project[] = [
  {
    title: "Vero",
    category: "Hackathons",
    context: "2nd place · SoCal Claude Hackathon",
    summary:
      "A physical therapy coach that runs in your browser. It watches your exercises through a webcam, corrects your form as you go, talks you through each rep, and sends your therapist a progress report.",
    tech: ["Next.js", "TypeScript", "Claude API", "MediaPipe", "ElevenLabs", "Supabase"],
    links: [
      { kind: "demo", href: "https://screen.studio/share/7nFWiTbh" },
      { kind: "github", href: "https://github.com/AbhigyaGoel/Vero" },
      { kind: "devpost", href: "https://devpost.com/software/vero-rwq85c" },
    ],
  },
  {
    title: "Wavelength",
    category: "Hackathons",
    context: "LA Hacks 2026",
    summary:
      "An AI social concierge that takes the back-and-forth out of making plans with friends. It builds a taste profile from your Spotify, Letterboxd, Goodreads, Steam and food photos, shows what you and your friends have in common, and has an AI mediator negotiate the plan for you.",
    tech: ["React Native", "Expo", "TypeScript", "FastAPI", "MongoDB", "Gemma", "Fetch.ai"],
    links: [
      { kind: "github", href: "https://github.com/aaditraj/Wavelength" },
      { kind: "devpost", href: "https://devpost.com/software/wavelength-mpjoln" },
    ],
  },
  {
    title: "Nexus",
    category: "Learning",
    context: "Web server",
    summary:
      "An HTTP web server written from scratch in C++. It reads an Nginx-style config file, routes each request to the right handler (static files, echo, or a small data API), and handles many connections at once. It ships as a Docker image running on Google Cloud, with tests and coverage checks on every merge.",
    tech: ["C++", "Boost.Asio", "CMake", "GoogleTest", "Docker", "Google Cloud"],
    links: [{ kind: "github", href: "https://github.com/aadrijupadya/nexus-web-server" }],
  },
  {
    title: "Netstack",
    category: "Learning",
    context: "Networking",
    summary:
      "A network stack built from the ground up in C and C++. It starts with raw UDP sockets, adds a TCP-like reliable transport (handshake, sliding window, retransmission), then layers a TLS-style secure channel on top with certificate checks, key exchange and AES encryption.",
    tech: ["C", "C++", "UDP", "OpenSSL", "ECDH", "AES"],
    links: [{ kind: "github", href: "https://github.com/aadrijupadya/cs118" }],
  },
  {
    title: "Brewin",
    category: "Learning",
    context: "Programming languages",
    summary:
      "An interpreter for a small programming language, written in Python over four iterations. It grows from variables and arithmetic to functions, objects, interfaces and lambdas that capture their surroundings.",
    tech: ["Python", "Parsing", "Interpreters"],
    links: [{ kind: "github", href: "https://github.com/aadrijupadya/cs131projects" }],
  },
  {
    title: "Agent Memory Attacks",
    category: "Learning",
    context: "Security research",
    summary:
      "Research into how AI agents with long-term memory can be hijacked by a single planted note. We attacked a self-updating memory system and showed an injected instruction can spread to other memories and outlive its source, then built a small benchmark that tests 7 language models and simple defenses, including against attackers that adapt.",
    tech: ["Python", "A-MEM", "LLM evals", "BM25"],
    links: [
      { kind: "github", label: "Benchmark", href: "https://github.com/aadrijupadya/dsu-security-evals" },
      { kind: "github", label: "Attack research", href: "https://github.com/AkhileshBasetty/m117-amem-defense" },
    ],
  },
  {
    title: "AI Marketing Analytics Dashboard",
    category: "Tools",
    context: "Built for Extreme Networks",
    summary:
      "Real-time marketing analytics dashboard that slashed report generation from 3 hours to 5 minutes.",
    tech: ["Python", "FastAPI", "Docker", "OpenAI", "PostgreSQL", "cron"],
    links: [{ kind: "github", href: "https://github.com/aadrijupadya/ExtremeGEOTools" }],
  },
  {
    title: "Croptimize",
    category: "Hackathons",
    context: "AI farming assistant",
    summary:
      "A web app that helps farmers decide what to plant. It recommends crops and estimates yield from local weather and soil data, spots plant problems from leaf photos, and shows nearby wildfire and weather updates.",
    tech: ["Flask", "scikit-learn", "TensorFlow", "YOLOv8", "MySQL", "REST APIs"],
    links: [
      { kind: "github", href: "https://github.com/aadrijupadya/Croptimize" },
      { kind: "devpost", href: "https://devpost.com/software/croptimize" },
    ],
  },
  {
    title: "EnviroEats",
    category: "Hackathons",
    context: "Hackathon project",
    summary:
      "Snap a photo of a meal and get a read on how healthy it is and what it costs the environment. A food image classifier trained on data we scraped and cleaned ourselves.",
    tech: ["Python", "Jupyter", "Web scraping"],
    links: [
      { kind: "devpost", href: "https://devpost.com/software/enviroeats" },
      {
        kind: "github",
        href: "https://github.com/abdulhannanm/Enviro-Eats/tree/master/Downloads/Enviro-Eats-master",
      },
    ],
  },
  {
    title: "CriCatapult",
    category: "Tools",
    context: "Python package",
    summary:
      "Open-source cricket analytics package with 20K+ downloads, built for large-scale data visualization and analysis and presented at CMU’s Sports Analytics Conference",
    tech: ["Python", "Pandas", "BeautifulSoup", "Selenium", "Linux"],
    links: [{ kind: "github", href: "https://github.com/aadrijupadya/CricCatapult" }],
  },
  {
    title: "SmartBell",
    category: "Hackathons",
    context: "AI home security",
    summary:
      "AI-powered home security system using facial, motion, and weapon detection to deliver real-time alerts via SMS and email",
    tech: ["Python", "TensorFlow", "OpenCV", "JavaScript", "MySQL", "Twilio API", "Ngrok"],
    links: [
      { kind: "github", href: "https://github.com/abdulhannanm/SmartBell-NewRepo" },
      { kind: "devpost", href: "https://devpost.com/software/smartbell-psbuog" },
    ],
  },
];
