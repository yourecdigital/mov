import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Связь" };

export default function ContactPage() {
  return (
    <main>
      <PageIntro index="/ Связь" title="Контакты" />
      <Contact />
      <Footer />
    </main>
  );
}
