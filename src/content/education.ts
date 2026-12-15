import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import { LuChartColumn, LuGraduationCap, LuTrophy } from "react-icons/lu";
import uclaSeal from "@/assets/logos/ucla_seal.png";

export interface Education {
  school: string;
  degree: string;
  dates: string;
  location: string;
  logo: StaticImageData;
  gpa: string;
}

export interface Course {
  code: string;
  name: string;
}

export interface Honor {
  title: string;
  /** Optional right-aligned note, e.g. an amount or a count. */
  detail?: string;
}

export interface Organization {
  name: string;
  icon: IconType;
  /** Short note under the name, e.g. the sports played. */
  detail?: string;
}

export const EDUCATION: Education = {
  school: "University of California, Los Angeles",
  degree: "B.S. and M.S. in Computer Science",
  dates: "Expected Jun 2028",
  location: "Los Angeles, CA",
  logo: uclaSeal,
  gpa: "3.96",
};

/** Courses I enjoyed or found especially important. */
export const COURSES: readonly Course[] = [
  { code: "CS 111", name: "Operating Systems" },
  { code: "CS 118", name: "Computer Networks" },
  { code: "CS 131", name: "Programming Languages" },
  { code: "CS M146", name: "Machine Learning" },
  { code: "CS 162", name: "Natural Language Processing" },
  { code: "CS 35L", name: "Software Construction" },
  { code: "CS 130", name: "Software Engineering" },
  { code: "Math 115A", name: "Abstract Linear Algebra" },
];

/** Honors and awards, most notable first. */
export const HONORS: readonly Honor[] = [
  { title: "Samueli Engineering Scholarship recipient", detail: "$20K" },
  { title: "6x hackathon winner", detail: "$2,000+ in prizes" },
  { title: "National Merit Finalist" },
  { title: "High school valedictorian" },
  { title: "Dean’s Honors List", detail: "3x" },
];

/** Clubs and teams I'm part of. */
export const ORGANIZATIONS: readonly Organization[] = [
  { name: "Data Science Union", icon: LuChartColumn, detail: "Machine learning consulting projects" },
  { name: "Upsilon Pi Epsilon", icon: LuGraduationCap, detail: "Tutoring chair: host review sessions for 300+ students" },
  { name: "Intramural sports", icon: LuTrophy, detail: "Kickball, basketball, frisbee" },
];
