import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ArtistCard from "@/components/ArtistCard";
import Footer from "@/components/Footer";
import { getArtists } from "@/lib/store";

export const metadata: Metadata = { title: "Креаторы" };

export default async function CreatorsPage() {
  const artists = await getArtists();

  return (
    <main>
      <PageIntro index="/ Креаторы" title="Таланты" note="Lorem ipsum. Кураторский рейтинг." />
      <section className="container-x pb-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {artists.map((a, i) => (
            <ArtistCard key={a.id} artist={a} index={i} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
