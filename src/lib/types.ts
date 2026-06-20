export type CategoryId =
  | "directors"
  | "operators"
  | "motion"
  | "editors"
  | "graphic"
  | "uxui";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  short: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "directors",
    label: "Режиссёры",
    short: "Dir.",
    description:
      "Lorem ipsum dolor sit amet, постановщики, формирующие язык кадра и ритм истории.",
  },
  {
    id: "operators",
    label: "Операторы",
    short: "DOP",
    description:
      "Consectetur adipiscing elit — свет, оптика и движение камеры как часть драматургии.",
  },
  {
    id: "motion",
    label: "Моушн-дизайнеры",
    short: "Mtn.",
    description:
      "Sed do eiusmod tempor — анимация, графика и 3D, оживляющие визуальный нарратив.",
  },
  {
    id: "editors",
    label: "Монтажёры",
    short: "Edit",
    description:
      "Ut labore et dolore — темп, паузы и склейки, держащие внимание зрителя.",
  },
  {
    id: "graphic",
    label: "Граф-дизайнеры",
    short: "Gfx",
    description:
      "Magna aliqua — типографика, постеры и айдентика, задающие визуальный код проекта.",
  },
  {
    id: "uxui",
    label: "UX/UI",
    short: "UX",
    description:
      "Quis nostrud exercitation — интерфейсы и продуктовая эстетика на уровне арт-объекта.",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, CategoryMeta>;

export interface Artist {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  title: string;
  bio: string;
  location: string;
  /** Lower rank = higher on the leaderboard. Used for "продвижение". */
  rank: number;
  featured: boolean;
  tags: string[];
  accent: string;
  reel: string;
  createdAt: string;
}
