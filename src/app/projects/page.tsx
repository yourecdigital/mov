import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Footer from "@/components/Footer";
import RevealProject from "@/components/RevealProject";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Проекты" };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main>
      <PageIntro index="/ Проекты" title="Работы" note="Lorem ipsum. Избранное." />
      <section className="container-x pb-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <RevealProject key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
