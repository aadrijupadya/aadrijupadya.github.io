/** Filterable subject areas, in display order. */
export const PROJECT_AREAS = ["AI", "Web", "Data", "Robotics"] as const;

export type ProjectArea = (typeof PROJECT_AREAS)[number];

export interface Project {
  title: string;
  summary: string;
  tech: readonly string[];
  areas: readonly ProjectArea[];
  href: string;
}

export const PROJECTS: readonly Project[] = [
  {
    title: "ODrive Robotics Interface",
    summary:
      "(In-progress) Real-time ODrive motor control (Python + C++) over CAN Bus, optimizing telemetry speed and reliability for robotics testing.",
    tech: ["Python", "C++", "ODrive SDK", "CAN Bus"],
    areas: ["Robotics"],
    href: "https://github.com/aadrijupadya",
  },
  {
    title: "AI Marketing Analytics Dashboard",
    summary:
      "Real-time marketing analytics dashboard that slashed report generation from 3 hours to 5 minutes.",
    tech: ["Python", "FastAPI", "Docker", "OpenAI", "PostgreSQL", "cron"],
    areas: ["AI", "Web", "Data"],
    href: "https://extremegeotools-frontend.onrender.com/",
  },
  {
    title: "MapNMeet - Social Activity Platform",
    summary:
      "Full-stack activity platform connecting 40K+ students through event discovery and shared interests",
    tech: [
      "React.js",
      "Express.js",
      "MongoDB",
      "Node.js",
      "Google Maps API",
      "OAuth API",
      "Google Cloud Platform",
    ],
    areas: ["Web"],
    href: "https://github.com/aadrijupadya/MapNMeet35L",
  },
  {
    title: "CriCatapult - Python Package",
    summary:
      "Open-source cricket analytics package for large-scale data visualization and analysis, presented at CMU’s Sports Analytics Conference",
    tech: ["Python", "Pandas", "BeautifulSoup", "Selenium", "Linux"],
    areas: ["Data"],
    href: "https://github.com/aadrijupadya/CricCatapult",
  },
  {
    title: "Intelligent Vision-Based Security System",
    summary:
      "AI-powered home security system using facial, motion, and weapon detection to deliver real-time alerts via SMS and email",
    tech: ["Python", "TensorFlow", "OpenCV", "JavaScript", "MySQL", "Twilio API", "Ngrok"],
    areas: ["AI"],
    href: "https://github.com/abdulhannanm/SmartBell-NewRepo",
  },
  {
    title: "Croptimize - AI Farming Assistant",
    summary:
      "Platform that predicts crops and yield using weather and soil data to support sustainable farming decisions and provides real-time weather updates using FireWatch API",
    tech: ["Flask", "REST APIs", "SQL", "scikit-learn", "YoloV8", "Tensorflow"],
    areas: ["AI", "Web"],
    href: "https://github.com/aadrijupadya/Croptimize",
  },
];
