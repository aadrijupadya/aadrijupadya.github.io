import type { StaticImageData } from "next/image";
import capitalOneLogo from "@/assets/logos/c1_logo.jpg";
import cnsiLogo from "@/assets/logos/cnsi_logo.png";
import extremeLogo from "@/assets/logos/extreme_logo.jpg";
import fluxLogo from "@/assets/logos/flux_logo.jpeg";

export interface Experience {
  role: string;
  company: string;
  dates: string;
  location: string;
  logo: StaticImageData;
  /** Bullet points. Wrap text in **double asterisks** to emphasise it. */
  points: readonly string[];
  skills: readonly string[];
}

/** Work history in display order: current role first, then past roles. */
export const EXPERIENCES: readonly Experience[] = [
  {
    role: "Student Researcher",
    company: "California NanoSystems Institute at UCLA",
    dates: "Feb 2026 - Current",
    location: "Los Angeles, CA",
    logo: cnsiLogo,
    points: [
      "Building software that lets researchers control real lab instruments by describing what they want in **plain English**, with AI agents carrying out the steps.",
      "Connecting the hardware to the AI and coordinating the instruments so they can work at the same time, which cut experiment time by **20%**.",
      "Making it safe to use on physical equipment: every command the AI suggests is **checked before it runs**, with a person kept in the loop.",
      "Running it all on local machines with **no internet connection**, and keeping a history of what happened so experiments can be traced and repeated.",
    ],
    skills: ["Python", "asyncio", "MCP", "LangChain", "Ollama", "SQL", "Pydantic", "Tkinter"],
  },
  {
    role: "Software Engineering Intern",
    company: "Capital One",
    dates: "Jun 2026 - Aug 2026",
    location: "McLean, VA",
    logo: capitalOneLogo,
    points: [
      "Built an AI system that reads customer claims and **spots likely scams**. An internal analysis puts the potential savings at over **$10M a year**.",
      "Built the pipeline that cleans and checks **1,000+ claim transcripts** before the models see them.",
      "Set up ways to test and monitor the models, which helped accuracy on deciding who is liable for a transaction climb from **62% to 85%** (F1 score).",
    ],
    skills: ["OpenAI", "Databricks", "Snowflake", "Pydantic", "AWS S3", "CoreWeave", "LLMOps"],
  },
  {
    role: "Software Engineering Intern",
    company: "Extreme Networks",
    dates: "Jun 2025 - Sep 2025",
    location: "San Jose, CA",
    logo: extremeLogo,
    points: [
      "Made an AI tool look up real reference material before giving search-ranking (SEO) advice, so it **made things up 20% less often**.",
      "Built a dashboard that tracks how visible the company is online and sends reports on its own. A **3-hour** job now takes **5 minutes**.",
    ],
    skills: ["Pinecone", "Ollama", "OpenAI API", "FastAPI", "PostgreSQL", "Docker", "cron"],
  },
  {
    role: "Software Engineer",
    company: "Flux",
    dates: "Mar 2025 - May 2025",
    location: "Los Angeles, CA",
    logo: fluxLogo,
    points: [
      "Built a mobile app (Linkedin + Tiktok) for iPhone and Android and got it to **100+ users**.",
      "Made the app load its saved data **10x faster**.",
    ],
    skills: ["TypeScript", "React Native", "Expo", "SQLite"],
  },
];
