"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarClock, Upload, IndianRupee, Package, Sparkles, CircleDollarSign } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { categorySpend, monthlySpend, recommendations, subscriptions } from "@/lib/data";

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function DashboardPage() {
  const monthly = subscriptions.filter(s => s.status === "Active").reduce((sum, s) => sum + (s.billingCycle === "Monthly" ? s.cost : s.cost / 12), 0);
  const annual = monthly * 12;
  const kpis = [
    { label: "Total Monthly SaaS Spend", value: formatINR(Math.round(monthly)), change: "+4.8%", icon: IndianRupee, color: "blue" },
    { label: "Total Annual SaaS Spend", value: formatINR(Math.round(annual)), change: "Projected", icon: CalendarClock, color: "violet" },
    { label: "Active Subscriptions", value: "24", change: "Across 6 categories", icon: Package, color: "cyan" },
    { label: "Upcoming Renewals", value: "5", change: "Next 90 days", icon: CalendarClock, color: "orange" },
    { label: "Potential Savings", value: "₹48,000", change: "Estimated", icon: Sparkles, color: "amber" },
    { label: "Verified Savings", value: "₹32,000", change: "+₹7,500 this month", icon: CircleDollarSign, color: "green" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-7">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div><h1 className="text-2xl font-bold tracking-tight">Good morning, Aarav</h1><p className="mt-1 text-sm text-slate-500">Here's your company's subscription spending overview.</p></div>
        <Link href="/documents" className="flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm sm:ml-auto"><Upload size={17}/>Upload Invoice</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {kpis.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,.04)]">
            <div className={`mb-4 grid h-9 w-9 place-items-center rounded-lg bg-${color}-50 text-${color}-600`}><Icon size={18}/></div>
            <p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-1 text-xl font-bold">{value}</p><p className="mt-2 text-xs text-slate-400">{change}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.7fr_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold">Monthly Spending Trend</h2><p className="text-xs text-slate-500">Last six months</p></div><button className="text-xs font-semibold text-blue-600">Last 6 months⌄</button></div>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={monthlySpend}><defs><linearGradient id="spend" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.18}/><stop offset="95%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf2f7"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`}/><Tooltip formatter={(v) => formatINR(Number(v))}/><Area type="monotone" dataKey="spend" stroke="#2563eb" strokeWidth={2.5} fill="url(#spend)"/></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Spending by Category</h2><p className="text-xs text-slate-500">Annualized distribution</p>
          <div className="mt-2 h-52"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categorySpend} dataKey="value" innerRadius={58} outerRadius={82} paddingAngle={2}>{categorySpend.map((x) => <Cell key={x.name} fill={x.color}/>)}</Pie><Tooltip formatter={(v) => formatINR(Number(v))}/></PieChart></ResponsiveContainer></div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">{categorySpend.map(x => <div key={x.name} className="flex items-center gap-2 text-xs"><span className="h-2 w-2 rounded-full" style={{background:x.color}}/><span className="text-slate-500">{x.name}</span></div>)}</div>
        </div>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Upcoming Renewals</h2><Link className="text-xs font-semibold text-blue-600" href="/renewals">View all</Link></div>
          <div className="overflow-x-auto"><table className="w-full text-sm"><tbody>{subscriptions.filter(s => s.renewalDate >= "2026-11-22").sort((a,b) => a.renewalDate.localeCompare(b.renewalDate)).slice(0,5).map(s => <tr key={s.id} className="border-t border-slate-100"><td className="py-3 font-semibold">{s.vendor}</td><td className="text-slate-500">{new Date(s.renewalDate).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</td><td className="text-right font-semibold">{formatINR(s.cost)}</td><td className="pl-3"><span className="rounded-full bg-orange-50 px-2 py-1 text-xs text-orange-700">{s.autoRenew?"Auto-renew":"Review"}</span></td></tr>)}</tbody></table></div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-bold">AI Recommendations</h2><Link href="/insights" className="flex items-center text-xs font-semibold text-blue-600">View insights <ArrowUpRight size={13}/></Link></div>
          {recommendations.map(r => <div key={r.id} className="flex items-start gap-3 border-t border-slate-100 py-3"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-600"><Sparkles size={16}/></span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{r.title}</p><p className="mt-1 line-clamp-1 text-xs text-slate-500">{r.description}</p></div><p className="text-sm font-bold text-green-600">{formatINR(r.savings)}<span className="block text-right text-[10px] font-normal text-slate-400">/ month</span></p></div>)}
        </div>
      </div>
    </div>
  );
}
