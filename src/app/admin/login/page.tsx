"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, {});

  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2.5"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-[13px] font-bold text-bg">
            m
          </span>
          <span className="font-display text-sm font-700">Социальное кино</span>
        </Link>

        <h1 className="display text-3xl">Админ-панель</h1>
        <p className="mt-3 text-sm text-muted">
          Управление артистами, рейтингом и заявками.
        </p>

        <form action={action} className="mt-8 space-y-4">
          <input
            type="password"
            name="password"
            placeholder="Пароль"
            autoFocus
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm outline-none transition-colors placeholder:text-faint focus:border-faint"
          />
          {state.error && <p className="text-sm text-accent">{state.error}</p>}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-fg px-6 py-3.5 font-600 text-bg transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
          >
            {pending ? "Входим…" : "Войти"}
          </button>
        </form>
      </div>
    </main>
  );
}
