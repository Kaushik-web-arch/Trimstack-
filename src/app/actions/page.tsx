"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ActionEntry, getCreatedActionsSnapshot, getServerActionsSnapshot, saveCreatedAction, subscribeCreatedActions } from "@/lib/actions";

const initialRows: ActionEntry[] = [
  { id: "demo-figma", title: "Reduce Figma licenses", vendor: "Figma", type: "License reduction", savings: 7500, status: "In Progress", due: "28 Nov" },
  { id: "demo-slack", title: "Review Slack and Teams overlap", vendor: "Slack", type: "Consolidation", savings: 18400, status: "Pending", due: "02 Dec" },
  { id: "demo-grammarly", title: "Cancel inactive Grammarly seats", vendor: "Grammarly", type: "Downsize", savings: 6500, status: "Email Drafted", due: "05 Dec" },
];

const initialHistory = [
  { action: "Reduce Figma licenses", status: "Draft Created", date: "22 Nov 2026, 09:30" },
  { action: "Reduce Figma licenses", status: "Email Sent", date: "22 Nov 2026, 10:12" },
  { action: "Review Slack and Teams overlap", status: "Vendor Replied", date: "21 Nov 2026, 16:40" },
];

const inputClass = "mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm";

export default function Actions() {
  const [demoRows, setDemoRows] = useState(initialRows);
  const saved = useSyncExternalStore(subscribeCreatedActions, getCreatedActionsSnapshot, getServerActionsSnapshot);
  const rows = useMemo(() => [...demoRows, ...saved.actions.filter(action => !demoRows.some(row => row.id === action.id))], [demoRows, saved]);
  const [history, setHistory] = useState(initialHistory);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState({ title: "", vendor: "", type: "Review", savings: "", due: "" });

  function createAction(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const action: ActionEntry = {
      id: crypto.randomUUID(),
      title: draft.title.trim(),
      vendor: draft.vendor.trim(),
      type: draft.type,
      savings: Number(draft.savings),
      status: "Pending",
      due: draft.due || "TBD",
    };

    try {
      saveCreatedAction(action);
      setDraft({ title: "", vendor: "", type: "Review", savings: "", due: "" });
      setError("");
      setOpen(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the action.");
    }
  }

  function updateStatus(action: ActionEntry, status: string) {
    const updated = { ...action, status };
    if (demoRows.some(row => row.id === action.id)) {
      setDemoRows(current => current.map(row => row.id === action.id ? updated : row));
    } else {
      try {
        saveCreatedAction(updated);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Could not save the action status.");
        return;
      }
    }

    setError("");
    setHistory(current => [{ action: action.title, status, date: new Date().toLocaleString("en-IN") }, ...current]);
  }

  return (
    <div className="p-4 sm:p-7">
      <div className="flex items-center">
        <div>
          <h1 className="text-2xl font-bold">Action Management</h1>
          <p className="mt-1 text-sm text-slate-500">Track recommendations from creation to verified savings</p>
        </div>
        <button onClick={() => { setError(""); setOpen(true); }} className="ml-auto h-10 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">Create Action</button>
      </div>

      {(error || saved.error) && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error || saved.error}</p>}

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500"><tr>{["Action", "Vendor", "Type", "Est. savings", "Due", "Status"].map(heading => <th key={heading} className="px-4 py-3 text-left">{heading}</th>)}</tr></thead>
          <tbody>{rows.map(action => (
            <tr key={action.id} className="border-t border-slate-100">
              <td className="px-4 py-4 font-semibold">{action.title}</td>
              <td className="px-4 py-4">{action.vendor}</td>
              <td className="px-4 py-4">{action.type}</td>
              <td className="px-4 py-4 font-semibold text-green-600">₹{action.savings.toLocaleString("en-IN")}/mo</td>
              <td className="px-4 py-4 text-slate-500">{action.due}</td>
              <td className="px-4 py-4">
                <select value={action.status} onChange={event => updateStatus(action, event.target.value)} className="rounded-lg border border-slate-200 px-2 py-1 text-xs">
                  {["Pending", "In Progress", "Email Drafted", "Awaiting Vendor Response", "Completed", "Rejected", "Vendor Replied", "Cancellation Confirmed", "Negotiation Accepted", "Negotiation Rejected"].map(status => <option key={status}>{status}</option>)}
                </select>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold">Email Activity History</h2>
        <div className="mt-4 space-y-3">{history.map((item, index) => (
          <div key={`${item.action}-${item.date}-${index}`} className="flex items-center border-t border-slate-100 pt-3 text-sm">
            <div><p className="font-semibold">{item.action}</p><p className="mt-1 text-xs text-slate-400">{item.status}</p></div>
            <p className="ml-auto text-xs text-slate-500">{item.date}</p>
          </div>
        ))}</div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/30 p-4">
          <form onSubmit={createAction} className="w-full max-w-lg rounded-xl bg-white p-6">
            <div className="mb-5 flex items-center">
              <h2 className="text-xl font-bold">Create Action</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="ml-auto text-xl text-slate-500">×</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Action title<input required maxLength={180} value={draft.title} onChange={event => setDraft(value => ({ ...value, title: event.target.value }))} className={inputClass} /></label>
              <label className="text-sm font-semibold">Vendor<input required maxLength={120} value={draft.vendor} onChange={event => setDraft(value => ({ ...value, vendor: event.target.value }))} className={inputClass} /></label>
              <label className="text-sm font-semibold">Action type<select value={draft.type} onChange={event => setDraft(value => ({ ...value, type: event.target.value }))} className={inputClass}>{["Review", "License reduction", "Consolidation", "Downsize", "Cancellation", "Negotiation"].map(type => <option key={type}>{type}</option>)}</select></label>
              <label className="text-sm font-semibold">Monthly savings (₹)<input required type="number" min="0" step="1" value={draft.savings} onChange={event => setDraft(value => ({ ...value, savings: event.target.value }))} className={inputClass} /></label>
              <label className="text-sm font-semibold sm:col-span-2">Due date<input type="date" value={draft.due} onChange={event => setDraft(value => ({ ...value, due: event.target.value }))} className={inputClass} /></label>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg border px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Save Action</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
