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
      "Building a system that lets researchers run real lab instruments by describing what they want in **plain English**. AI agents turn each request into steps and carry them out through a tool layer (MCP), with typed, validated inputs so a bad request can’t reach the hardware.",
      "Coordinating several instruments at once with Python’s asyncio instead of running them one after another, which cut experiment time by **20%**.",
      "Designed for physical equipment: every command the AI proposes is **validated before it runs**, and a person stays in the loop.",
      "Runs fully offline on local machines with locally hosted models (Ollama), through a command line and a desktop (Tkinter) interface, and stores a history of every run so experiments can be **traced and repeated**.",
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
      "Built an AI system on OpenAI models that reads customer claims and **flags likely scams**. An internal analysis estimated potential savings of over **$10M a year**.",
      "Built the data pipeline (Databricks, Snowflake, AWS S3) that cleans, validates and structures **1,000+ claim transcripts** before they reach the models, using Pydantic schemas to catch bad data early.",
      "Set up testing and monitoring for the models, which lifted accuracy on deciding who is liable for a transaction from **62% to 85%** (F1 score).",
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
      "Added a retrieval layer (Pinecone vector search) so an AI assistant pulls real reference material before giving search-ranking (SEO) advice, which cut made-up answers by **20%**.",
      "Built a dashboard (FastAPI, PostgreSQL, Docker) that tracks how visible the company is online and sends reports on a schedule. A **3-hour** manual job now takes **5 minutes**.",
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
      "Built a mobile app (LinkedIn meets TikTok) in React Native and TypeScript for iPhone and Android, and grew it to **100+ users**.",
      "Made the app load **10x faster** by storing data on the device with SQLite instead of waiting on the network each time.",
    ],
    skills: ["TypeScript", "React Native", "Expo", "SQLite"],
  },
];
