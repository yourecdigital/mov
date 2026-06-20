"use client";

import { useActionState } from "react";
import { motion } from "motion/react";
import { submitLead, type LeadState } from "@/app/actions";

const initial: LeadState = { ok: false };

export default function Contact() {
  const [state, action, pending] = useActionState(submitLead, initial);

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-2">
        <div>
          <p className="display max-w-md text-3xl md:text-4xl">
            Оставьте заявку<span className="text-accent">.</span>
          </p>
          <p className="mt-6 max-w-sm text-sm text-muted">
            Отдел продаж выйдет на созвон и согласует условия. Lorem ipsum.
          </p>

          <div className="mt-10 space-y-4 font-mono text-sm text-muted">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Ответ в течение 24 часов
            </div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Цена согласуется индивидуально
            </div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              hello@mov.social
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-bg-soft p-7 md:p-9">
          {state.ok ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center"
            >
              <div className="grid h-14 w-14 place-items-center rounded-full bg-accent text-2xl text-bg">
                ✓
              </div>
              <h3 className="mt-6 font-display text-2xl font-600">
                Заявка принята
              </h3>
              <p className="mt-3 max-w-xs text-sm text-muted">
                Отдел продаж свяжется с вами в ближайшее время для созвона.
              </p>
            </motion.div>
          ) : (
            <form action={action} className="space-y-5">
              <Field name="name" label="Имя" placeholder="Как к вам обращаться" />
              <Field
                name="contact"
                label="Контакт"
                placeholder="Телефон, email или @telegram"
              />
              <Field
                name="budget"
                label="Бюджет (необязательно)"
                placeholder="Например, 300 000 ₽"
                required={false}
              />
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-faint">
                  О проекте
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Коротко о задаче и нужных специалистах"
                  className="w-full resize-none rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-faint focus:border-faint"
                />
              </div>

              {state.error && (
                <p className="text-sm text-accent">{state.error}</p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="w-full rounded-full bg-fg px-7 py-3.5 font-600 text-bg transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
              >
                {pending ? "Отправляем…" : "Заказать созвон"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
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
      <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-faint">
        {label}
      </label>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-faint focus:border-faint"
      />
    </div>
  );
}
