"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clipboard, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatUsd, sampleDemoReport } from "@/lib/demo-report";

export function DemoReportView() {
  const report = sampleDemoReport;
  const [copied, setCopied] = useState(false);

  async function copyReportLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return <main className="flex-1 bg-[#f7f9f5] text-[#1b2920]">
    <div className="border-b border-[#e7ece4] bg-white"><div className="mx-auto flex h-12 max-w-[1100px] items-center justify-end px-5 sm:px-8"><Link href="/calculator" className="inline-flex items-center gap-2 text-[12px] font-medium text-[#6b786e] hover:text-[#25342a]"><ArrowLeft size={14} /> Try your own workload</Link></div></div>
    <div className="mx-auto max-w-[1100px] px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-[#789254] uppercase">Sample report</p><h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.04] font-semibold tracking-[-0.065em] text-[#1b2920]">Your workload estimate</h1><p className="mt-2 text-[11px] text-[#829087]">An example of the report you’ll get after calculating your own workload.</p></div><Button type="button" variant="outline" onClick={copyReportLink} className="h-10 gap-2 rounded-full border-[#dfe6dc] bg-white px-4 text-[11px] text-[#435147]"><Clipboard size={14} />{copied ? "Link copied" : "Copy sample link"}</Button></div>

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#dfe9d5] bg-[#f0f7e9] p-4"><Sparkles size={17} className="mt-0.5 shrink-0 text-[#6f9144]" /><p className="text-[11px] leading-5 text-[#65775b]">This sample uses illustrative rates to show the report layout. Your saved reports use the live backend pricing catalog and include the assumptions behind each estimate.</p></div>

      <section className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]" aria-label="Sample cost summary">
        <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[11px] font-medium text-[#829087]">Optimized monthly estimate</p><h2 className="mt-2 text-[34px] font-semibold tracking-[-0.06em] text-[#25342a]">{formatUsd(report.optimizedMonthly)}<span className="ml-1 text-[13px] font-medium tracking-normal text-[#829087]">/ month</span></h2></div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff7e6] px-3 py-1.5 text-[10px] font-semibold text-[#63813f]"><Sparkles size={12} /> {report.savingsPercent.toFixed(0)}% estimated savings</span></div>
          <div className="mt-7 space-y-4"><CostBar label="Current estimate" amount={report.baselineMonthly} percent={100} /><CostBar label="Optimized estimate" amount={report.optimizedMonthly} percent={(report.optimizedMonthly / Math.max(report.baselineMonthly, 1)) * 100} accent /></div>
          <div className="mt-7 grid gap-3 border-t border-[#edf0ea] pt-5 sm:grid-cols-3"><SummaryValue label="Monthly savings" value={formatUsd(report.baselineMonthly - report.optimizedMonthly)} /><SummaryValue label="Annual savings" value={formatUsd(report.annualSavings)} /><SummaryValue label="Suggested model tier" value={report.recommendedModel} /></div>
        </div>
        <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><p className="text-[11px] font-medium text-[#829087]">Example workload</p><p className="mt-1 text-[23px] font-semibold tracking-[-0.05em] text-[#29372e]">{report.monthlyRequests.toLocaleString()}<span className="ml-1 text-[11px] font-medium tracking-normal text-[#829087]">requests / month</span></p><div className="mt-6 grid grid-cols-2 gap-3"><Stat label="Input tokens / request" value={report.inputTokensPerRequest.toLocaleString()} /><Stat label="Output tokens / request" value={report.outputTokensPerRequest.toLocaleString()} /><Stat label="Cacheable input" value={`${report.cacheableShare}%`} /><Stat label="Batch eligible" value={`${report.batchEligibleShare}%`} /></div><p className="mt-4 text-[10px] leading-5 text-[#8b968e]">Your live report includes the model and provider selected for each workload.</p></div>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.8fr]"><div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><h2 className="text-[15px] font-semibold text-[#2d3a31]">Savings breakdown</h2><p className="mt-1 text-[11px] text-[#829087]">Example savings are applied in sequence.</p><div className="mt-5 space-y-4"><CostBar label="Model selection" amount={report.modelSavings} percent={(report.modelSavings / report.baselineMonthly) * 100} accent /><CostBar label="Prompt caching" amount={report.cacheSavings} percent={(report.cacheSavings / report.baselineMonthly) * 100} /><CostBar label="Batch processing" amount={report.batchSavings} percent={(report.batchSavings / report.baselineMonthly) * 100} /></div><div className="mt-5 border-t border-[#edf0ea] pt-4"><SummaryValue label="Estimated annual savings" value={formatUsd(report.annualSavings)} /></div></div>
        <div className="flex flex-col items-start justify-center rounded-2xl bg-[#1c2a21] p-6 text-white sm:p-7"><p className="text-[10px] font-bold tracking-[0.16em] text-[#c8e6a2] uppercase">Ready to try it?</p><h2 className="mt-3 text-[22px] leading-tight font-semibold tracking-[-0.04em]">Use your real workload and current model.</h2><p className="mt-3 text-[11px] leading-6 text-[#bdc9bd]">Add one or more workloads, review live catalog pricing, and save a shareable report.</p><Button href="/calculator" className="mt-5 h-10 rounded-full bg-[#c8f36a] px-4 text-[11px] font-semibold text-[#1d2b22] hover:bg-[#d5f58f]">Start a live estimate <ArrowRight size={13} /></Button></div>
      </section>

      <div className="mt-6 flex justify-end"><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#627f43] hover:text-[#2c4224]"><Download size={12} /> Print or save as PDF</button></div>
    </div>
  </main>;
}

function CostBar({ label, amount, percent, accent = false }: { label: string; amount: number; percent: number; accent?: boolean }) { return <div><div className="mb-2 flex items-center justify-between gap-3 text-[11px]"><span className="font-medium text-[#66746a]">{label}</span><span className="font-semibold text-[#35443a]">{formatUsd(amount)} / month</span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#edf1eb]"><div className={`h-full rounded-full ${accent ? "bg-[#94b86a]" : "bg-[#bdc8bb]"}`} style={{ width: `${Math.min(100, Math.max(2, percent))}%` }} /></div></div>; }
function SummaryValue({ label, value }: { label: string; value: string }) { return <div><p className="text-[10px] text-[#89958c]">{label}</p><p className="mt-1 text-[12px] font-semibold text-[#39473d]">{value}</p></div>; }
function Stat({ label, value }: { label: string; value: string }) { return <div className="rounded-xl bg-[#f7f9f5] p-3"><p className="text-[9px] text-[#89958c]">{label}</p><p className="mt-1 text-[12px] font-semibold text-[#3d4b41]">{value}</p></div>; }
