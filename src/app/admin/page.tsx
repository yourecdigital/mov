import Link from "next/link";
import { getArtists } from "@/lib/store";
import { getLeads } from "@/lib/leads";
import { CATEGORY_MAP } from "@/lib/types";
import {
  promoteAction,
  demoteAction,
  boostAction,
  featureAction,
  deleteAction,
  logoutAction,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [artists, leads] = await Promise.all([getArtists(), getLeads()]);

  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-[13px] font-bold text-bg">
              m
            </span>
            <span className="font-display text-sm font-700">Админ-панель</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm text-muted hover:text-fg"
              target="_blank"
            >
              Открыть сайт ↗
            </Link>
            <Link
              href="/admin/new"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-600 text-bg"
            >
              + Артист
            </Link>
            <form action={logoutAction}>
              <button className="rounded-full border border-line px-4 py-2.5 text-sm text-muted hover:text-fg">
                Выйти
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="container-x py-10">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Stat label="Артистов" value={artists.length} />
          <Stat label="В ТОПе" value={artists.filter((a) => a.featured).length} />
          <Stat label="Заявок" value={leads.length} />
        </div>

        <h2 className="mb-4 font-display text-xl font-600">
          Рейтинг артистов
        </h2>
        <div className="overflow-hidden rounded-2xl border border-line">
          {artists.map((a, i) => (
            <div
              key={a.id}
              className="flex flex-wrap items-center gap-4 border-b border-line bg-bg-soft p-4 last:border-b-0"
            >
              <span className="w-8 font-mono text-sm text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="h-10 w-10 shrink-0 rounded-lg"
                style={{ background: a.reel }}
              />
              <div className="min-w-[10rem] flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-600">{a.name}</span>
                  {a.featured && (
                    <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] text-bg">
                      ТОП
                    </span>
                  )}
                </div>
                <div className="text-sm text-muted">
                  {CATEGORY_MAP[a.category].label} · {a.title}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <IconBtn action={promoteAction} id={a.id} title="Поднять">
                  ↑
                </IconBtn>
                <IconBtn action={demoteAction} id={a.id} title="Опустить">
                  ↓
                </IconBtn>
                <IconBtn action={boostAction} id={a.id} title="В топ списка">
                  ⤒
                </IconBtn>
                <form action={featureAction}>
                  <input type="hidden" name="id" value={a.id} />
                  <button
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      a.featured
                        ? "border-accent text-accent"
                        : "border-line text-muted hover:text-fg"
                    }`}
                  >
                    ★ ТОП
                  </button>
                </form>
                <Link
                  href={`/artists/${a.slug}`}
                  target="_blank"
                  className="rounded-lg border border-line px-3 py-2 text-xs text-muted hover:text-fg"
                >
                  ↗
                </Link>
                <form action={deleteAction}>
                  <input type="hidden" name="id" value={a.id} />
                  <button className="rounded-lg border border-line px-3 py-2 text-xs text-muted hover:border-accent hover:text-accent">
                    Удалить
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mb-4 mt-12 font-display text-xl font-600">
          Заявки на созвон
        </h2>
        {leads.length === 0 ? (
          <p className="rounded-2xl border border-line bg-bg-soft p-6 text-sm text-muted">
            Заявок пока нет.
          </p>
        ) : (
          <div className="space-y-3">
            {leads.map((l) => (
              <div
                key={l.id}
                className="rounded-2xl border border-line bg-bg-soft p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-600">{l.name}</span>
                  <span className="font-mono text-xs text-faint">
                    {new Date(l.createdAt).toLocaleString("ru-RU")}
                  </span>
                </div>
                <div className="mt-1 text-sm text-muted">
                  {l.contact}
                  {l.budget ? ` · бюджет: ${l.budget}` : ""}
                </div>
                {l.message && (
                  <p className="mt-3 text-sm text-fg/80">{l.message}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-bg-soft p-6">
      <div className="font-display text-4xl font-700">{value}</div>
      <div className="mt-1 font-mono text-xs uppercase tracking-widest text-faint">
        {label}
      </div>
    </div>
  );
}

function IconBtn({
  action,
  id,
  title,
  children,
}: {
  action: (formData: FormData) => void;
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        title={title}
        className="rounded-lg border border-line px-3 py-2 text-sm text-muted hover:text-fg"
      >
        {children}
      </button>
    </form>
  );
}
