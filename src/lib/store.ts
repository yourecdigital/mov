import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { Artist, CategoryId } from "./types";
import { slugify, uid } from "./utils";
import { seedArtists } from "./seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "artists.json");

async function ensureFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(seedArtists, null, 2), "utf8");
  }
}

async function readAll(): Promise<Artist[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  try {
    return JSON.parse(raw) as Artist[];
  } catch {
    return [];
  }
}

async function writeAll(artists: Artist[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(artists, null, 2), "utf8");
}

export async function getArtists(): Promise<Artist[]> {
  const all = await readAll();
  return all.sort((a, b) => a.rank - b.rank);
}

export async function getArtistsByCategory(
  category: CategoryId,
): Promise<Artist[]> {
  return (await getArtists()).filter((a) => a.category === category);
}

export async function getArtist(slug: string): Promise<Artist | undefined> {
  return (await readAll()).find((a) => a.slug === slug);
}

export async function getFeatured(): Promise<Artist[]> {
  return (await getArtists()).filter((a) => a.featured);
}

export type ArtistInput = Omit<Artist, "id" | "slug" | "rank" | "createdAt">;

export async function createArtist(input: ArtistInput): Promise<Artist> {
  const all = await readAll();
  const baseSlug = slugify(input.name) || "artist";
  let slug = baseSlug;
  let n = 2;
  while (all.some((a) => a.slug === slug)) slug = `${baseSlug}-${n++}`;
  const minRank = all.length ? Math.min(...all.map((a) => a.rank)) : 1;
  const artist: Artist = {
    ...input,
    id: uid(),
    slug,
    rank: minRank - 1, // new artists land at the top of their feed
    createdAt: new Date().toISOString(),
  };
  all.push(artist);
  await writeAll(all);
  return artist;
}

export async function updateArtist(
  id: string,
  patch: Partial<ArtistInput>,
): Promise<Artist | undefined> {
  const all = await readAll();
  const idx = all.findIndex((a) => a.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], ...patch };
  await writeAll(all);
  return all[idx];
}

export async function deleteArtist(id: string): Promise<void> {
  const all = await readAll();
  await writeAll(all.filter((a) => a.id !== id));
}

/** Promote (-1) or demote (+1) an artist by swapping rank with its neighbour. */
export async function moveArtist(
  id: string,
  direction: "up" | "down",
): Promise<void> {
  const all = (await readAll()).sort((a, b) => a.rank - b.rank);
  const idx = all.findIndex((a) => a.id === id);
  if (idx === -1) return;
  const swapWith = direction === "up" ? idx - 1 : idx + 1;
  if (swapWith < 0 || swapWith >= all.length) return;
  const r = all[idx].rank;
  all[idx].rank = all[swapWith].rank;
  all[swapWith].rank = r;
  await writeAll(all);
}

/** Push an artist to the very top of the leaderboard (boost). */
export async function boostArtist(id: string): Promise<void> {
  const all = await readAll();
  const artist = all.find((a) => a.id === id);
  if (!artist) return;
  const minRank = Math.min(...all.map((a) => a.rank));
  artist.rank = minRank - 1;
  await writeAll(all);
}

export async function toggleFeatured(id: string): Promise<void> {
  const all = await readAll();
  const artist = all.find((a) => a.id === id);
  if (!artist) return;
  artist.featured = !artist.featured;
  await writeAll(all);
}
