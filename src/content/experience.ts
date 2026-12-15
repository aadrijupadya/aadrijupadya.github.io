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
      "Developed asynchronous serial interfaces using Python asyncio and status polling to coordinate concurrent operations across lab instruments, reducing end-to-end experiment runtime by **20%**.",
      "Architected a **3-agent orchestration system** with a shared SQL world model to track hardware state, command history, and execution provenance.",
      "Implemented typed validation and a dispatch layer to prevent unsafe LLM-generated hardware commands.",
    ],
    skills: ["Python", "asyncio", "FastMCP", "LangChain", "Ollama", "SQL", "Pydantic"],
  },
  {
    role: "Software Engineering Intern",
    company: "Capital One",
    dates: "Jun 2026 - Aug 2026",
    location: "McLean, VA",
    logo: capitalOneLogo,
    points: [
      "Built an agentic AI platform that detects scams in customer claims, supporting a **$10M+** annual savings opportunity.",
      "Designed Snowflake pipelines and Pydantic schema contracts that validate **1,000+ claim transcripts** and feed clean data to AWS S3 for model inference.",
      "Developed LLMOps evaluation workflows with automated multi-agent monitoring, raising F1 from **62% to 85%** on transaction-liability classification.",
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
      "Constructed a RAG system with Pinecone and Ollama to reduce AI-generated SEO strategy hallucinations by **20%**.",
      "Created a marketing analytics dashboard with automated Docker/cron reporting, cutting market visibility reporting time from **3 hours to 5 minutes**.",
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
      "Shipped a cross-platform mobile app to **100+ users** via Expo Go on iOS and Android.",
      "Optimized SQLite storage operations by caching and batching, leading to a **10x speedup** in data lookup.",
    ],
    skills: ["TypeScript", "React Native", "Expo", "SQLite"],
  },
];
