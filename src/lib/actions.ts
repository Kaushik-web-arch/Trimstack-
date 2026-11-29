import { z } from "zod";

export type ActionEntry = {
  id: string;
  title: string;
  vendor: string;
  type: string;
  savings: number;
  status: string;
  due: string;
};

const storageKey = "trimstack-created-actions";
const actionSchema = z.object({
  id: z.string(),
  title: z.string(),
  vendor: z.string(),
  type: z.string(),
  savings: z.number().nonnegative(),
  status: z.string(),
  due: z.string(),
});

export function getCreatedActions(): ActionEntry[] {
  const saved = localStorage.getItem(storageKey) ?? localStorage.getItem("clerix-created-actions");
  if (!saved) return [];

  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed)) {
    throw new Error("Saved actions have an invalid format.");
  }

  return z.array(actionSchema).parse(parsed);
}

export function saveCreatedAction(action: ActionEntry) {
  const actions = getCreatedActions().filter(item => item.id !== action.id);
  localStorage.setItem(storageKey, JSON.stringify([...actions, action]));
}
