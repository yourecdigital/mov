"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createArtistAction } from "../actions";
import { CATEGORIES } from "@/lib/types";

export default function NewArtistPage() {
  const [state, action, pending] = useActionState(createArtistAction, {});

  return (
    <main className="min-h-dvh">
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
          <span className="font-display text-sm font-700">Новый артист</span>
          <Link href="/admin" className="text-sm text-muted hover:text-fg">
            ← Назад
          </Link>
        </div>
      </header>

      <div className="container-x max-w-2xl py-12">
        <h1 className="display text-4xl">Добавить артиста</h1>
        <p className="mt-3 text-sm text-muted">
          Новый артист появляется в начале рейтинга. Позицию можно изменить в
          панели.
        </p>

        <form action={action} className="mt-10 space-y-6">
          <Field name="name" label="Имя / псевдоним" placeholder="Lorem Vega" />

          <div>
            <Label>Направление</Label>
            <select
              name="category"
              defaultValue="directors"
              className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm outline-none focus:border-faint"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <Field
            name="title"
            label="Специализация"
            placeholder="Постановщик · нарративная режиссура"
          />
          <Field name="location" label="Локация" placeholder="Lorem City" required={false} />

          <div>
            <Label>Био</Label>
            <textarea
              name="bio"
              rows={4}
              placeholder="Lorem ipsum dolor sit amet…"
              className="w-full resize-none rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm outline-none placeholder:text-faint focus:border-faint"
            />
          </div>

          <Field
            name="tags"
            label="Теги (через запятую)"
            placeholder="Lorem, Ipsum, Dolor"
            required={false}
          />

          <div>
            <Label>Акцентный цвет</Label>
            <input
              type="color"
              name="accent"
              defaultValue="#ff5a3c"
              className="h-12 w-24 cursor-pointer rounded-xl border border-line bg-bg-soft p-1"
            />
          </div>

          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" name="featured" className="h-4 w-4 accent-[#ff5a3c]" />
            Отметить как ТОП (featured)
          </label>

          {state.error && <p className="text-sm text-accent">{state.error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-fg px-8 py-3.5 font-600 text-bg transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
          >
            {pending ? "Сохраняем…" : "Добавить артиста"}
          </button>
        </form>
      </div>
    </main>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-faint">
      {children}
    </label>
  );
}

function Field({
  name,
  label,
  placeholder,
  required = true,
}: {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm outline-none placeholder:text-faint focus:border-faint"
      />
    </div>
  );
}
