import "server-only";
import { promises as fs } from "fs";
import path from "path";

export interface Project {
  id: string;
  slug: string;
  title: string;
  kind: string;
  year: string;
  accent: string;
  reel: string;
  tags: string[];
}

function reel(a: string, b: string): string {
  return `linear-gradient(135deg, ${a} 0%, ${b} 130%)`;
}

const seedProjects: Project[] = [
  { id: "p01", slug: "lorem-reel", title: "Lorem Reel", kind: "Шоурил · 3D", year: "2026", accent: "#ff5a3c", reel: reel("#0c0c12", "#ff5a3c"), tags: ["3D", "Motion"] },
  { id: "p02", slug: "ipsum-spot", title: "Ipsum Spot", kind: "Реклама · режиссура", year: "2026", accent: "#3c7bff", reel: reel("#0c0c12", "#3c7bff"), tags: ["Commercial"] },
  { id: "p03", slug: "dolor-clip", title: "Dolor Clip", kind: "Клип · монтаж", year: "2025", accent: "#9b5cff", reel: reel("#0c0c12", "#9b5cff"), tags: ["Edit", "Color"] },
  { id: "p04", slug: "amet-ident", title: "Amet Identity", kind: "Айдентика · граф-дизайн", year: "2025", accent: "#1fd1a5", reel: reel("#0c0c12", "#1fd1a5"), tags: ["Brand"] },
  { id: "p05", slug: "magna-film", title: "Magna Film", kind: "Док · оператор", year: "2025", accent: "#ffb43c", reel: reel("#0c0c12", "#ffb43c"), tags: ["Doc"] },
  { id: "p06", slug: "nostrud-ui", title: "Nostrud UI", kind: "Интерфейс · UX/UI", year: "2026", accent: "#ff3c98", reel: reel("#0c0c12", "#ff3c98"), tags: ["Product"] },
];

const FILE = path.join(process.cwd(), "data", "projects.json");

export async function getProjects(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return JSON.parse(raw) as Project[];
  } catch {
    return seedProjects;
  }
}
