"use client";
import { useState } from "react";
import Link from "next/link";
import { ActionEntry, saveCreatedAction } from "@/lib/actions";

export default function Duplicates(){
 const [reviewed,setReviewed]=useState<string[]>([]);
 const [created,setCreated]=useState<string[]>([]);
 const [error,setError]=useState("");
 const rows=[["Slack","Microsoft Teams",86,"Communication","₹2,02,400"],["Zoom","Google Meet",78,"Video Conferencing","₹3,11,000"],["Notion","Confluence",81,"Documentation","₹1,27,000"],["Dropbox","Google Drive",73,"Cloud Storage","₹93,400"],["Canva","Adobe Express",69,"Design","₹2,10,500"]];
 const createAction=(vendor:string,product:string)=>{
  const action:ActionEntry={id:crypto.randomUUID(),title:`Review ${vendor} and ${product} overlap`,vendor,type:"Consolidation review",savings:0,status:"Pending",due:"TBD"};
  try{saveCreatedAction(action);setCreated(current=>[...current,vendor]);setError("");}
  catch(caught){setError(caught instanceof Error?caught.message:"Could not create the action.");}
 };
 return <div className="p-4 sm:p-7"><h1 className="text-2xl font-bold">Duplicate Software Detection</h1><p className="mt-1 text-sm text-slate-500">Review overlapping tools before taking action</p>{error&&<p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}<div className="mt-6 grid gap-4">{rows.map(([a,b,score,cat,cost])=><div key={String(a)} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap items-center gap-3"><div><p className="text-xs text-slate-400">Software A</p><p className="font-bold">{String(a)}</p></div><span className="text-slate-300">×</span><div><p className="text-xs text-slate-400">Software B</p><p className="font-bold">{String(b)}</p></div><div className="ml-auto text-right"><p className="text-xs text-slate-400">Similarity</p><p className="text-lg font-bold text-violet-600">{String(score)}%</p></div></div><p className="mt-4 text-sm leading-6 text-slate-600">Both tools offer significant overlap in <strong>{String(cat)}</strong>. Review whether both subscriptions are necessary; different business requirements may justify keeping both.</p><div className="mt-4 flex flex-wrap items-center gap-3"><span className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">Combined cost: <strong className="text-slate-900">{String(cost)}</strong></span><button onClick={()=>setReviewed(v=>[...v,String(a)])} className={`ml-auto rounded-lg px-3 py-2 text-sm font-semibold ${reviewed.includes(String(a))?"bg-green-50 text-green-700":"border border-slate-200"}`}>{reviewed.includes(String(a))?"Reviewed":"Mark Reviewed"}</button><button onClick={()=>createAction(String(a),String(b))} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white">{created.includes(String(a))?"Created":"Create Action"}</button></div>{created.includes(String(a))&&<Link href="/actions" className="mt-3 inline-block text-sm font-semibold text-blue-600">View actions</Link>}</div>)}</div></div>
}
