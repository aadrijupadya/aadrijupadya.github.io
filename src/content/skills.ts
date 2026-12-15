import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiApachekafka,
  SiClaudecode,
  SiCplusplus,
  SiCursor,
  SiDatabricks,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGhostty,
  SiGerrit,
  SiGit,
  SiGnubash,
  SiGooglecloud,
  SiGraphql,
  SiHaskell,
  SiHuggingface,
  SiJenkins,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSnowflake,
  SiSqlite,
  SiSwift,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export interface Skill {
  name: string;
  icon: IconType;
}

export interface SkillCategory {
  title: string;
  skills: readonly Skill[];
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "PyTorch", icon: SiPytorch },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "scikit-learn", icon: SiScikitlearn },
      { name: "OpenAI APIs", icon: RiOpenaiFill },
      { name: "Hugging Face", icon: SiHuggingface },
      { name: "LangChain", icon: SiLangchain },
      { name: "OpenCV", icon: SiOpencv },
      { name: "Ollama", icon: SiOllama },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: SiPython },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Swift", icon: SiSwift },
      { name: "Java", icon: FaJava },
      { name: "SQL", icon: SiSqlite },
      { name: "Bash", icon: SiGnubash },
      { name: "Haskell", icon: SiHaskell },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Flask", icon: SiFlask },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "GraphQL", icon: SiGraphql },
      { name: "Vue", icon: SiVuedotjs },
    ],
  },
  {
    title: "Tools & Cloud",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "AWS", icon: FaAws },
      { name: "Google Cloud", icon: SiGooglecloud },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
      { name: "Jenkins", icon: SiJenkins },
      { name: "Linux", icon: SiLinux },
      { name: "Kafka", icon: SiApachekafka },
      { name: "Snowflake", icon: SiSnowflake },
      { name: "Databricks", icon: SiDatabricks },
    ],
  },
  {
    title: "Dev Tools",
    skills: [
      { name: "Cursor", icon: SiCursor },
      { name: "Claude Code", icon: SiClaudecode },
      { name: "Ghostty", icon: SiGhostty },
      { name: "VS Code", icon: VscVscode },
      { name: "Git", icon: SiGit },
      { name: "Gerrit", icon: SiGerrit },
    ],
  },
];
