import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { uid } from "./utils";

export interface Lead {
  id: string;
  name: string;
  contact: string;
  budget: string;
  message: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "leads.json");

async function readAll(): Promise<Lead[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

export async function getLeads(): Promise<Lead[]> {
  return (await readAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function addLead(
  input: Omit<Lead, "id" | "createdAt">,
): Promise<Lead> {
  const all = await readAll();
  const lead: Lead = { ...input, id: uid(), createdAt: new Date().toISOString() };
  all.push(lead);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(all, null, 2), "utf8");
  return lead;
}
