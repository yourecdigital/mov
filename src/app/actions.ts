"use server";

import { z } from "zod";
import { addLead } from "@/lib/leads";

const LeadSchema = z.object({
  name: z.string().min(2, "Укажите имя"),
  contact: z.string().min(3, "Укажите телефон, email или мессенджер"),
  budget: z.string().optional().default(""),
  message: z.string().optional().default(""),
});

export interface LeadState {
  ok: boolean;
  error?: string;
}

export async function submitLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const parsed = LeadSchema.safeParse({
    name: formData.get("name"),
    contact: formData.get("contact"),
    budget: formData.get("budget"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Ошибка" };
  }

  await addLead(parsed.data);
  return { ok: true };
}
