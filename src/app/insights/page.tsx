"use client";
import { useState } from "react";
import Link from "next/link";
import { Sparkles, Copy, Check, Send, Save, AlertTriangle } from "lucide-react";
import { recommendations, subscriptions } from "@/lib/data";
import { cancellationDeadline, generateEmail, EmailCategory } from "@/lib/email";
import { ActionEntry, saveCreatedAction } from "@/lib/actions";

type InsightRecommendation = {
 id:number; title:string; vendor:string; savings:number; priority:"High"|"Medium"|"Low";
 confidence:number; type:string; description:string;
};

export default function Insights(){
 const [composer,setComposer]=useState<{recommendationId:number;category:EmailCategory;recipient:string;cc:string;subject:string;body:string}|null>(null);
 const [sent,setSent]=useState(false);
 const [saved,setSaved]=useState(false);
 const [analysis,setAnalysis]=useState<InsightRecommendation[]>(recommendations);
 const [analyzing,setAnalyzing]=useState(false);
 const [analysisError,setAnalysisError]=useState("");
 const [createdActionId,setCreatedActionId]=useState<number|null>(null);
 const openComposer=(r:InsightRecommendation)=>{
  const sub=subscriptions.find(s=>s.vendor===r.vendor)||subscriptions[0];
  const category:EmailCategory=r.type==="Downsize"?"License Reduction":r.type==="Consolidate"?"Subscription Downgrade":"Contract Price Negotiation";
  const draft=generateEmail(category,sub,r.description,r.savings);
  setComposer({recommendationId:r.id,category,recipient:"",cc:"",subject:draft.subject,body:draft.body}); setSent(false);setSaved(false);
 };
 const refreshAnalysis=async()=>{
  setAnalyzing(true);setAnalysisError("");
  try{
   const response=await fetch("/api/ai/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({subscriptions})});
   const result=await response.json() as {recommendations?:Omit<InsightRecommendation,"id">[];error?:string};
   if(!response.ok)throw new Error(result.error||"Analysis failed. Please try again.");
   if(!Array.isArray(result.recommendations))throw new Error("Gemini returned an invalid response.");
   setAnalysis(result.recommendations.map((item,index)=>({...item,id:Date.now()+index})));
  }catch(error){setAnalysisError(error instanceof Error?error.message:"Could not refresh analysis.");}
  finally{setAnalyzing(false);}
 };
 const createRecommendationAction=(r:InsightRecommendation)=>{
  const action:ActionEntry={id:crypto.randomUUID(),title:r.title,vendor:r.vendor,type:r.type,savings:r.savings,status:"Pending",due:"TBD"};
  try{saveCreatedAction(action);setCreatedActionId(r.id);setAnalysisError("");}
  catch(error){setAnalysisError(error instanceof Error?error.message:"Could not create the action.");}
 };
 const selectedRecommendation=analysis.find(item=>item.id===composer?.recommendationId);
 return <div className="p-4 sm:p-7"><div className="flex"><div><h1 className="text-2xl font-bold">AI Savings Insights</h1><p className="mt-1 text-sm text-slate-500">Recommendations from your subscription and usage data</p></div><button onClick={refreshAnalysis} disabled={analyzing} className="ml-auto rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-60">{analyzing?"Analyzing…":"Refresh analysis"}</button></div>
 {analysisError&&<p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{analysisError}</p>}
 {analysis.length===0&&!analyzing?<p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500">Gemini found no supported savings opportunities in the current subscription data.</p>:<div className="mt-6 grid gap-4 lg:grid-cols-3">{analysis.map(r=><article key={r.id} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex"><span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-600"><Sparkles size={18}/></span><span className={`ml-auto rounded-full px-2 py-1 text-xs ${r.priority==="High"?"bg-red-50 text-red-700":"bg-yellow-50 text-yellow-700"}`}>{r.priority} priority</span></div><h2 className="mt-4 font-bold">{r.title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{r.description}</p><div className="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3"><div><p className="text-xs text-slate-400">Monthly savings</p><p className="mt-1 font-bold text-green-600">₹{r.savings.toLocaleString("en-IN")}</p></div><div><p className="text-xs text-slate-400">Confidence</p><p className="mt-1 font-bold">{r.confidence}%</p></div></div><div className="mt-4 flex gap-2"><button onClick={()=>openComposer(r)} className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-semibold">Generate Email</button><button onClick={()=>createRecommendationAction(r)} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white">{createdActionId===r.id?"Created":"Create Action"}</button></div>{createdActionId===r.id&&<Link href="/actions" className="mt-3 inline-block text-sm font-semibold text-blue-600">View actions</Link>}</article>)}</div>}
 {composer&&selectedRecommendation&&(()=>{const r=selectedRecommendation;const sub=subscriptions.find(s=>s.vendor===r.vendor)||subscriptions[0];const deadline=cancellationDeadline(sub);return <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5"><div className="mb-5 flex items-center"><div><h2 className="font-bold">Email Composer</h2><p className="mt-1 text-xs text-slate-500">{sub.vendor} · {sub.product} · {composer.category}</p></div><button onClick={()=>setComposer(null)} className="ml-auto text-slate-400">×</button></div><div className="mb-4 grid gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800 md:grid-cols-3"><div><p className="text-xs opacity-70">Renewal date</p><p className="font-semibold">{new Date(sub.renewalDate).toLocaleDateString("en-IN")}</p></div><div><p className="text-xs opacity-70">Cancellation deadline</p><p className="font-semibold">{deadline.toLocaleDateString("en-IN")}</p></div><div><p className="text-xs opacity-70">Estimated monthly savings</p><p className="font-semibold">₹{r.savings.toLocaleString("en-IN")}</p></div></div>{deadline<new Date("2026-11-22")&&<div className="mb-4 flex items-start gap-2 rounded-lg bg-orange-50 p-3 text-sm text-orange-800"><AlertTriangle size={17}/><p>The calculated cancellation deadline has passed. The email should explain that cancellation may be subject to the current contract terms.</p></div>}<div className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">Recipient email<input type="email" placeholder="billing@vendor.com" value={composer.recipient} onChange={e=>setComposer({...composer,recipient:e.target.value})} className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3"/></label><label className="text-sm font-semibold">CC<input value={composer.cc} onChange={e=>setComposer({...composer,cc:e.target.value})} className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3"/></label></div><label className="mt-3 block text-sm font-semibold">Email subject<input value={composer.subject} onChange={e=>setComposer({...composer,subject:e.target.value})} className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3"/></label><label className="mt-3 block text-sm font-semibold">Email category<select value={composer.category} onChange={e=>{const category=e.target.value as EmailCategory;const draft=generateEmail(category,sub,r.description,r.savings);setComposer({...composer,category,subject:draft.subject,body:draft.body})}} className="mt-2 h-10 w-full rounded-lg border border-slate-300 px-3">{["Subscription Cancellation","Auto-Renewal Prevention","Contract Price Negotiation","License Reduction","Subscription Downgrade","Contract Renewal Discussion","Refund Request"].map(x=><option key={x}>{x}</option>)}</select></label><label className="mt-3 block text-sm font-semibold">Email body<textarea value={composer.body} onChange={e=>setComposer({...composer,body:e.target.value})} className="mt-2 h-64 w-full resize-y rounded-lg border border-slate-300 p-3 leading-6"/></label><div className="mt-4 flex flex-wrap gap-2"><button onClick={()=>navigator.clipboard.writeText(`Subject: ${composer.subject}\n\n${composer.body}`)} className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold"><Copy size={16}/>Copy Email</button><button onClick={()=>{setSaved(true);setSent(false)}} className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold"><Save size={16}/>{saved?"Draft Saved":"Save Draft"}</button><button onClick={()=>{if(!composer.recipient){alert("Enter a recipient email before sending.");return}if(!confirm("Send this email through the connected Gmail account?"))return;setSent(true);setSaved(false)}} className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white"><Send size={16}/>Send Email</button>{sent&&<span className="flex items-center gap-1 text-sm font-semibold text-green-600"><Check size={16}/>Demo send recorded — Gmail is not connected</span>}</div></div>})()}</div>;
}
