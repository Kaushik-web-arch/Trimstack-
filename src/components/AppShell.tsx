"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Package, CalendarClock, Lightbulb, Copy, Users,
  FileText, Zap, WalletCards, Settings, Bell, ChevronDown, Menu, X,
  Search, ShieldCheck
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/subscriptions", label: "Subscriptions", icon: Package },
  { href: "/renewals", label: "Renewals", icon: CalendarClock, badge: "5" },
  { href: "/insights", label: "AI Insights", icon: Lightbulb },
  { href: "/duplicates", label: "Duplicates", icon: Copy },
  { href: "/licenses", label: "Licenses", icon: Users },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/actions", label: "Actions", icon: Zap },
  { href: "/savings", label: "Savings Ledger", icon: WalletCards },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#172033]">
      <aside className={`fixed inset-y-0 left-0 z-40 w-[248px] border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center border-b border-slate-100 px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-white"><ShieldCheck size={21}/></span>
            Trimstack
          </Link>
          <button className="ml-auto lg:hidden" onClick={() => setOpen(false)}><X size={20}/></button>
        </div>
        <nav className="space-y-1 p-3">
          {links.map(({ href, label, icon: Icon, badge }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${pathname === href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}>
              <Icon size={18}/><span>{label}</span>
              {badge && <span className="ml-auto rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-700">{badge}</span>}
            </Link>
          ))}
          <Link href="/settings" className={`mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${pathname === "/settings" ? "bg-blue-50 text-blue-700" : "text-slate-600"}`}><Settings size={18}/>Settings</Link>
        </nav>
        <div className="absolute bottom-0 w-full border-t border-slate-100 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-xs font-bold text-white">AR</div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Aarav Rao</p><p className="text-xs text-slate-500">TechNova Solutions</p></div>
            <ChevronDown size={16}/>
          </div>
        </div>
      </aside>
      {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setOpen(false)}/>}
      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-7">
          <button className="mr-3 lg:hidden" onClick={() => setOpen(true)}><Menu size={21}/></button>
          <div className="relative hidden w-72 md:block"><Search className="absolute left-3 top-2.5 text-slate-400" size={17}/><input className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-blue-400" placeholder="Search subscriptions, documents..."/></div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200"><Bell size={18}/><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-red-500"/></button>
            <Link href="/subscriptions" className="hidden rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold sm:block">Add Subscription</Link>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
