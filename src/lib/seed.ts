import type { Artist } from "./types";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

function reel(a: string, b: string): string {
  return `linear-gradient(135deg, ${a} 0%, ${b} 100%)`;
}

export const seedArtists: Artist[] = [
  {
    id: "seed-01", slug: "lorem-vega", name: "Lorem Vega",
    category: "directors", title: "Постановщик · нарративная режиссура",
    bio: LOREM, location: "Lorem City", rank: 1, featured: true,
    tags: ["Lorem", "Ipsum", "Dolor"], accent: "#ff5a3c",
    reel: reel("#2a0a05", "#ff5a3c"), createdAt: "2026-01-02T10:00:00.000Z",
  },
  {
    id: "seed-02", slug: "ipsum-noir", name: "Ipsum Noir",
    category: "operators", title: "DOP · свет и оптика",
    bio: LOREM, location: "Sit Amet", rank: 2, featured: true,
    tags: ["Anamorphic", "Consectetur"], accent: "#3c7bff",
    reel: reel("#05122a", "#3c7bff"), createdAt: "2026-01-03T10:00:00.000Z",
  },
  {
    id: "seed-03", slug: "dolor-flux", name: "Dolor Flux",
    category: "motion", title: "Motion · 3D и процедурная графика",
    bio: LOREM, location: "Adipiscing", rank: 3, featured: true,
    tags: ["Houdini", "Tempor"], accent: "#9b5cff",
    reel: reel("#16052a", "#9b5cff"), createdAt: "2026-01-04T10:00:00.000Z",
  },
  {
    id: "seed-04", slug: "amet-cut", name: "Amet Cut",
    category: "editors", title: "Монтаж · ритм и драматургия",
    bio: LOREM, location: "Elit Bay", rank: 4, featured: false,
    tags: ["Rhythm", "Incididunt"], accent: "#1fd1a5",
    reel: reel("#052a1f", "#1fd1a5"), createdAt: "2026-01-05T10:00:00.000Z",
  },
  {
    id: "seed-05", slug: "magna-type", name: "Magna Type",
    category: "graphic", title: "Граф-дизайн · айдентика и постеры",
    bio: LOREM, location: "Aliqua", rank: 5, featured: false,
    tags: ["Type", "Veniam"], accent: "#ffb43c",
    reel: reel("#2a1c05", "#ffb43c"), createdAt: "2026-01-06T10:00:00.000Z",
  },
  {
    id: "seed-06", slug: "nostrud-flow", name: "Nostrud Flow",
    category: "uxui", title: "UX/UI · продуктовая эстетика",
    bio: LOREM, location: "Minim", rank: 6, featured: false,
    tags: ["Product", "Exercitation"], accent: "#ff3c98",
    reel: reel("#2a0518", "#ff3c98"), createdAt: "2026-01-07T10:00:00.000Z",
  },
  {
    id: "seed-07", slug: "tempor-frame", name: "Tempor Frame",
    category: "directors", title: "Постановщик · рекламная режиссура",
    bio: LOREM, location: "Labore", rank: 7, featured: false,
    tags: ["Commercial", "Aliquip"], accent: "#ff7a3c",
    reel: reel("#2a1005", "#ff7a3c"), createdAt: "2026-01-08T10:00:00.000Z",
  },
  {
    id: "seed-08", slug: "veniam-lens", name: "Veniam Lens",
    category: "operators", title: "DOP · документальная съёмка",
    bio: LOREM, location: "Commodo", rank: 8, featured: false,
    tags: ["Doc", "Consequat"], accent: "#3cd6ff",
    reel: reel("#05222a", "#3cd6ff"), createdAt: "2026-01-09T10:00:00.000Z",
  },
  {
    id: "seed-09", slug: "aliqua-render", name: "Aliqua Render",
    category: "motion", title: "Motion · титры и брендинг в движении",
    bio: LOREM, location: "Ullamco", rank: 9, featured: false,
    tags: ["Titles", "Laboris"], accent: "#7c5cff",
    reel: reel("#0e052a", "#7c5cff"), createdAt: "2026-01-10T10:00:00.000Z",
  },
];
