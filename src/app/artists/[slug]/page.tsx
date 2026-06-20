import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { getArtist, getArtists } from "@/lib/store";
import { CATEGORY_MAP } from "@/lib/types";

export async function generateStaticParams() {
  return (await getArtists()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtist(slug);
  if (!artist) return { title: "Артист не найден" };
  return { title: `${artist.name} — ${artist.title}` };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = await getArtist(slug);
  if (!artist) notFound();

  const all = await getArtists();
  const rank = all.findIndex((a) => a.id === artist.id) + 1;
  const more = all.filter((a) => a.id !== artist.id).slice(0, 3);

  return (
    <>
      <main>
        <section
          className="relative flex min-h-[60vh] items-end overflow-hidden"
          style={{ background: artist.reel }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
          <div className="container-x relative z-10 py-12">
            <Link
              href="/creators"
              className="hover-line mb-8 inline-block font-mono text-xs uppercase tracking-widest text-fg/80"
            >
              ← К креаторам
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-bg/70 px-3 py-1 font-mono text-xs backdrop-blur">
                #{rank} в рейтинге
              </span>
              <span className="rounded-full bg-bg/70 px-3 py-1 font-mono text-xs uppercase tracking-widest backdrop-blur">
                {CATEGORY_MAP[artist.category].label}
              </span>
              {artist.featured && (
                <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs text-bg">
                  ★ ТОП
                </span>
              )}
            </div>
            <h1 className="display mt-5 text-5xl md:text-8xl">{artist.name}</h1>
            <p className="mt-4 text-lg text-fg/80">{artist.title}</p>
          </div>
        </section>

        <section className="container-x grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-accent">
              / О творчестве
            </h2>
            <p className="text-xl leading-relaxed text-balance md:text-2xl">
              {artist.bio}
            </p>
            <p className="mt-6 leading-relaxed text-muted">
              {artist.bio} {artist.bio}
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {artist.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-line bg-bg-soft p-7">
            <dl className="space-y-5 text-sm">
              <div className="flex justify-between border-b border-line pb-4">
                <dt className="text-faint">Направление</dt>
                <dd>{CATEGORY_MAP[artist.category].label}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-4">
                <dt className="text-faint">Локация</dt>
                <dd>{artist.location}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-4">
                <dt className="text-faint">Рейтинг</dt>
                <dd>#{rank}</dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="mt-7 block rounded-full bg-fg px-6 py-3.5 text-center font-600 text-bg transition-transform duration-300 hover:scale-[1.02]"
            >
              Связаться
            </Link>
            <p className="mt-3 text-center text-xs text-faint">
              Цену согласует отдел продаж
            </p>
          </aside>
        </section>

        <section className="container-x border-t border-line py-20">
          <h2 className="mb-10 font-display text-2xl font-600">
            Другие артисты
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {more.map((a) => (
              <Link
                key={a.id}
                href={`/artists/${a.slug}`}
                className="group overflow-hidden rounded-2xl border border-line"
              >
                <div
                  className="aspect-video transition-transform duration-700 group-hover:scale-105"
                  style={{ background: a.reel }}
                />
                <div className="p-5">
                  <h3 className="font-display font-600">{a.name}</h3>
                  <p className="mt-1 text-sm text-muted">{a.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
