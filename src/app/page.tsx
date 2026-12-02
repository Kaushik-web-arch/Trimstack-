export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center px-6">
        <div className="flex items-center gap-2 font-bold"><span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-white">T</span>Trimstack</div>
        <div className="ml-auto flex gap-3"><a href="/login" className="px-4 py-2 text-sm font-semibold">Log in</a><a href="/register" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white">Start Saving</a></div>
      </nav>
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div><div className="mb-5 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">AI-powered SaaS cost control</div><h1 className="max-w-xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl">Stop Paying for Software You Don&apos;t Use.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Discover hidden subscriptions, prevent unwanted renewals, and turn wasted SaaS spending into measurable savings with AI.</p><div className="mt-8 flex flex-wrap gap-3"><a href="/register" className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200">Start Saving</a><a href="/dashboard" className="rounded-lg border border-slate-300 px-6 py-3 font-semibold">Explore Dashboard</a></div></div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-xl"><div className="rounded-xl bg-white p-6"><div className="mb-6 flex justify-between"><div><p className="text-sm text-slate-500">Verified savings</p><p className="mt-1 text-3xl font-bold">₹32,000</p></div><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">+18.4%</span></div><div className="flex h-48 items-end gap-3">{[35,48,42,68,61,82,76,92].map((h,i)=><div key={i} className="flex-1 rounded-t-md bg-blue-500" style={{height:`${h}%`,opacity:.35+i*.07}}/>)}</div></div></div>
        </section>
        <section className="border-y border-slate-100 bg-slate-50 py-16"><div className="mx-auto max-w-7xl px-6"><p className="mb-10 text-center text-sm font-bold uppercase tracking-widest text-slate-400">Discover → Analyze → Save</p><div className="grid gap-6 md:grid-cols-3">{[["01","Discover","Centralize every subscription, contract, and renewal."],["02","Analyze","Use AI to find duplicates, waste, and negotiation opportunities."],["03","Save","Turn recommendations into verified, auditable savings."]].map(([n,t,d])=><div key={n} className="rounded-xl border border-slate-200 bg-white p-6"><span className="text-sm font-bold text-blue-600">{n}</span><h3 className="mt-3 text-xl font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{d}</p></div>)}</div></div></section>
        <section className="mx-auto max-w-7xl px-6 py-16"><div className="grid items-center gap-10 rounded-2xl bg-slate-950 p-8 text-white md:grid-cols-2"><div><p className="text-sm font-semibold text-blue-400">Free for everyone</p><h2 className="mt-3 text-3xl font-bold">Every Trimstack feature is available at no cost.</h2></div><div className="rounded-xl border border-slate-700 p-6"><p className="text-slate-400">No subscription tiers or usage charges</p><p className="mt-2 text-4xl font-bold">₹0</p><p className="mt-3 text-sm text-slate-400">Discover, analyze, track actions, and verify savings with no pricing or billing restrictions.</p></div></div></section>
      </main>
    </div>
  );
}
