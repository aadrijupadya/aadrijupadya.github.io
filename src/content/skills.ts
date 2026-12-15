import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiApachespark,
  SiCplusplus,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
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
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiR,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSqlite,
  SiSwift,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";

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
      { name: "R", icon: SiR },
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
      { name: "Git", icon: SiGit },
      { name: "Jenkins", icon: SiJenkins },
      { name: "Linux", icon: SiLinux },
      { name: "Apache Spark", icon: SiApachespark },
    ],
  },
];
