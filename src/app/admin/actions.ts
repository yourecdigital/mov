"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { login, logout } from "@/lib/auth";
import {
  createArtist,
  deleteArtist,
  moveArtist,
  boostArtist,
  toggleFeatured,
} from "@/lib/store";
import type { CategoryId } from "@/lib/types";

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function loginAction(
  _prev: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  const ok = await login(password);
  if (!ok) return { error: "Неверный пароль" };
  redirect("/admin");
}

export async function logoutAction() {
  await logout();
  redirect("/admin/login");
}

const ArtistSchema = z.object({
  name: z.string().min(2, "Укажите имя"),
  category: z.enum([
    "directors",
    "operators",
    "motion",
    "editors",
    "graphic",
    "uxui",
  ]),
  title: z.string().min(2, "Укажите специализацию"),
  location: z.string().default("Lorem City"),
  bio: z.string().default("Lorem ipsum dolor sit amet."),
  tags: z.string().default(""),
  accent: z.string().default("#ff5a3c"),
  featured: z.boolean().default(false),
});

export async function createArtistAction(
  _prev: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const parsed = ArtistSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    title: formData.get("title"),
    location: formData.get("location") || "Lorem City",
    bio: formData.get("bio") || "Lorem ipsum dolor sit amet.",
    tags: formData.get("tags") || "",
    accent: formData.get("accent") || "#ff5a3c",
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ошибка" };
  }

  const d = parsed.data;
  const accent = d.accent;
  await createArtist({
    name: d.name,
    category: d.category as CategoryId,
    title: d.title,
    location: d.location,
    bio: d.bio,
    tags: d.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 5),
    accent,
    featured: d.featured,
    reel: `linear-gradient(135deg, #0c0c12 0%, ${accent} 140%)`,
  });

  revalidateAll();
  redirect("/admin");
}

export async function promoteAction(formData: FormData) {
  await moveArtist(String(formData.get("id")), "up");
  revalidateAll();
}

export async function demoteAction(formData: FormData) {
  await moveArtist(String(formData.get("id")), "down");
  revalidateAll();
}

export async function boostAction(formData: FormData) {
  await boostArtist(String(formData.get("id")));
  revalidateAll();
}

export async function featureAction(formData: FormData) {
  await toggleFeatured(String(formData.get("id")));
  revalidateAll();
}

export async function deleteAction(formData: FormData) {
  await deleteArtist(String(formData.get("id")));
  revalidateAll();
}
