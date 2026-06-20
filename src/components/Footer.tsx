import Link from "next/link";

const LINKS = [
  { href: "/creators", label: "Креаторы" },
  { href: "/projects", label: "Проекты" },
  { href: "/contact", label: "Связь" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft">
      <div className="container-x py-16 md:py-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <h2 className="display text-4xl md:text-6xl">
            Социальное
            <br />
            кино<span className="text-accent">.</span>
          </h2>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <ul className="space-y-2.5 text-sm text-muted">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover-line hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="mailto:hello@mov.social"
              className="hover-line h-fit text-sm text-muted hover:text-fg"
            >
              hello@mov.social
            </a>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-8 font-mono text-xs text-faint">
          <span>Социальное кино © 2026</span>
          <span>mov.social</span>
        </div>
      </div>
    </footer>
  );
}
