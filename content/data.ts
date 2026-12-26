export const email = "cristianruedav07@gmail.com";
export const socials = [
  ["GitHub", "https://github.com/crisstiank1"],
  ["LinkedIn", "https://linkedin.com/in/cristianruedav"],
];
export const categories = [
  ["Java", "Spring Boot", "C#"],
  ["Vue.js", "JavaScript"],
  ["SQL", "PostgreSQL"],
  ["AWS", "Docker"],
  ["GitHub"],
];
export const featured = [
  "Java",
  "Spring Boot",
  "Docker",
  "AWS",
  "SQL",
  "Vue.js",
];
export type Local = { es: string; en: string };
type Project = {
  name: string;
  image: string;
  description?: Local;
  stack?: string[];
  url?: string;
  repo?: string;
  gallery?: string[];
  status?: Local;
};
export const projects: Project[] = [
  { name: "DocuCloud", image: "/docs.svg" },
  { name: "FinTrack", image: "/finance.svg" },
];
type RecordItem = {
  name: string;
  institution: string;
  date: string;
  description?: Local;
  url?: string;
  logo?: string;
  credential?: string;
  status: Local;
};
export const education: RecordItem[] = [];
export const certificates: (RecordItem & { earned: boolean })[] = [];
