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
const legacyStorageKey = "clerix-created-actions";
const changeEvent = "trimstack-created-actions-change";
const actionSchema = z.object({
  id: z.string(),
  title: z.string(),
  vendor: z.string(),
  type: z.string(),
  savings: z.number().nonnegative(),
  status: z.string(),
  due: z.string(),
});

function readSavedActions() {
  return localStorage.getItem(storageKey) ?? localStorage.getItem(legacyStorageKey);
}

function parseSavedActions(saved: string | null): ActionEntry[] {
  if (!saved) return [];

  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed)) {
    throw new Error("Saved actions have an invalid format.");
  }

  return z.array(actionSchema).parse(parsed);
}

export function getCreatedActions(): ActionEntry[] {
  return parseSavedActions(readSavedActions());
}

type ActionSnapshot = { actions: ActionEntry[]; error: string };
const emptySnapshot: ActionSnapshot = { actions: [], error: "" };
let lastRaw: string | null = null;
let lastSnapshot = emptySnapshot;
let readError: ActionSnapshot | null = null;

export function getServerActionsSnapshot() {
  return emptySnapshot;
}

export function getCreatedActionsSnapshot(): ActionSnapshot {
  let raw: string | null;
  try {
    raw = readSavedActions();
    readError = null;
  } catch (caught) {
    const error = caught instanceof Error ? caught.message : "Could not load saved actions.";
    if (!readError || readError.error !== error) readError = { actions: [], error };
    return readError;
  }

  // React compares snapshots by identity. Reparse only when the stored value changes.
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      lastSnapshot = { actions: parseSavedActions(raw), error: "" };
    } catch (caught) {
      lastSnapshot = { actions: [], error: caught instanceof Error ? caught.message : "Could not load saved actions." };
    }
  }
  return lastSnapshot;
}

export function subscribeCreatedActions(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key === storageKey || event.key === legacyStorageKey) listener();
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(changeEvent, listener);
  };
}

export function saveCreatedAction(action: ActionEntry) {
  const actions = getCreatedActions();
  const index = actions.findIndex(item => item.id === action.id);
  if (index === -1) actions.push(action);
  else actions[index] = action;
  localStorage.setItem(storageKey, JSON.stringify(actions));
  window.dispatchEvent(new Event(changeEvent));
}
