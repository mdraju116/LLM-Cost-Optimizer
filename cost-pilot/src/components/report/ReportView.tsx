"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clipboard, Download, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest, formatUsd, type Calculation } from "@/lib/api";

export function ReportView({ reportId, calculation, createdAt }: { reportId: string; calculation: Calculation; createdAt: string }) {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState("");
  const { totals, lines } = calculation;
  const chartScale = Math.max(totals.baselineMonthly, 1);

  async function copyReportLink() {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); }
  }

  async function saveReport(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true); setEmailError(""); setEmailStatus("");
    try {
      const result = await apiRequest<{ emailSent: boolean; emailError?: "EMAIL_NOT_CONFIGURED" | "EMAIL_SEND_FAILED" }>("/leads", { method: "POST", body: JSON.stringify({ email, reportPublicId: reportId }) });
      setEmailStatus(result.emailSent ? "Your report PDF and share link were sent to your email. Don’t forget to check your spam folder." : result.emailError === "EMAIL_NOT_CONFIGURED" ? "Your report was saved, but Gmail SMTP is not fully configured. Check the backend email settings." : "Your report was saved, but Gmail could not deliver the email. Check the backend SMTP settings and try again.");
    } catch (reason) {
      setEmailError(reason instanceof Error ? reason.message : "Could not save your email.");
    } finally { setSending(false); }
  }

  return <main className="flex-1 bg-[#f7f9f5] text-[#1b2920]">
    <header className="border-b border-[#e7ece4] bg-white"><div className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-end px-5 sm:px-8"><Link href="/calculator" className="inline-flex items-center gap-2 text-[12px] font-medium text-[#6b786e] hover:text-[#25342a]"><ArrowLeft size={14} /> Edit workload</Link></div></header>
    <div className="mx-auto max-w-[1100px] px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4"><div><p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-[#789254] uppercase">Cost report</p><h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.04] font-semibold tracking-[-0.065em] text-[#1b2920]">Your workload estimate</h1><p className="mt-2 text-[11px] text-[#829087]">Report {reportId} · {new Date(createdAt).toLocaleDateString()}</p></div><Button type="button" variant="outline" onClick={copyReportLink} className="h-10 gap-2 rounded-full border-[#dfe6dc] bg-white px-4 text-[11px] text-[#435147]"><Clipboard size={14} />{copied ? "Link copied" : "Copy share link"}</Button></div>
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#dfe9d5] bg-[#f0f7e9] p-4"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#6f9144]" /><p className="text-[11px] leading-5 text-[#65775b]">This estimate uses the provider pricing catalog last checked {calculation.pricingCheckedAt}. Actual costs depend on usage, provider terms, and the assumptions listed below.</p></div>

      <section className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]" aria-label="Cost summary">
        <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[11px] font-medium text-[#829087]">Optimized monthly estimate</p><h2 className="mt-2 text-[34px] font-semibold tracking-[-0.06em] text-[#25342a]">{formatUsd(totals.optimizedMonthly)}<span className="ml-1 text-[13px] font-medium tracking-normal text-[#829087]">/ month</span></h2></div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff7e6] px-3 py-1.5 text-[10px] font-semibold text-[#63813f]"><Sparkles size={12} /> {totals.savingsPercent.toFixed(1)}% estimated savings</span></div>
          <div className="mt-7 space-y-4"><CostBar label="Current estimate" amount={totals.baselineMonthly} percent={100} /><CostBar label="Optimized estimate" amount={totals.optimizedMonthly} percent={(totals.optimizedMonthly / chartScale) * 100} accent /></div>
          <div className="mt-7 grid gap-3 border-t border-[#edf0ea] pt-5 sm:grid-cols-3"><SummaryValue label="Monthly savings" value={formatUsd(totals.monthlySavings)} /><SummaryValue label="Annual savings" value={formatUsd(totals.annualSavings)} /><SummaryValue label="Workloads" value={String(lines.length)} /></div>
        </div>
        <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><h2 className="text-[15px] font-semibold text-[#2d3a31]">Recommendations</h2><div className="mt-4 space-y-4">{lines.map((line, index) => <div key={`${line.workload.provider}-${line.workload.modelId}-${index}`} className="rounded-xl bg-[#f7f9f5] p-4"><p className="text-[10px] text-[#89958c]">Workload {index + 1} · {line.workload.monthlyRequests.toLocaleString()} requests / month</p><p className="mt-1 text-[12px] font-semibold text-[#39473d]">{line.currentModel.displayName} <span className="text-[#9aa49b]">→</span> {line.recommendedModel.displayName}</p><p className="mt-1 text-[10px] text-[#718076]">Optimized estimate {formatUsd(line.optimizedMonthly)} / month</p></div>)}</div></div>
      </section>

      <section className="mt-6 rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><h2 className="text-[15px] font-semibold text-[#2d3a31]">Savings breakdown</h2><p className="mt-1 text-[11px] text-[#829087]">Estimated savings across all workloads.</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"><SummaryValue label="Model selection" value={formatUsd(lines.reduce((sum, line) => sum + line.savings.modelDowngrade, 0))} /><SummaryValue label="Prompt caching" value={formatUsd(lines.reduce((sum, line) => sum + line.savings.caching, 0))} /><SummaryValue label="Batch processing" value={formatUsd(lines.reduce((sum, line) => sum + line.savings.batch, 0))} /><SummaryValue label="Traffic routing" value={formatUsd(lines.reduce((sum, line) => sum + line.savings.routing, 0))} /><SummaryValue label="Capacity discount" value={formatUsd(lines.reduce((sum, line) => sum + line.savings.committedCapacity, 0))} /></div><div className="mt-6 border-t border-[#edf0ea] pt-5">{lines.flatMap((line) => line.assumptions).filter((assumption, index, all) => all.indexOf(assumption) === index).map((assumption) => <p key={assumption} className="mt-2 text-[10px] leading-5 text-[#829087]">• {assumption}</p>)}</div></section>

      <section id="save-report" className="mt-6 rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-center"><div className="max-w-[440px]"><div className="flex items-center gap-2 text-[#6d8b48]"><Mail size={15} /><span className="text-[10px] font-bold tracking-[0.15em] uppercase">Email this report</span></div><h2 className="mt-2 text-[16px] font-semibold text-[#29372e]">Send yourself a copy</h2><p className="mt-1 text-[11px] leading-5 text-[#829087]">We’ll email a link to this saved report.</p></div><form onSubmit={(event) => void saveReport(event)} className="flex w-full flex-col gap-2 sm:flex-row md:max-w-[470px]"><label className="sr-only" htmlFor="report-email">Email address</label><input id="report-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className="h-11 min-w-0 flex-1 rounded-full border border-[#dfe6dc] bg-[#fbfcfa] px-4 text-[12px] text-[#26352b] outline-none focus:border-[#8cab65] focus:ring-3 focus:ring-[#8cab65]/15" /><Button type="submit" disabled={sending} className="h-11 rounded-full bg-[#1d2b22] px-5 text-[11px] text-white hover:bg-[#314337]">{sending ? "Sending…" : <>Save and email <ArrowRight size={14} /></>}</Button></form></div>{emailStatus && <p role="status" className="mt-4 text-[11px] text-[#63813f]"><Check size={13} className="mr-1 inline" />{emailStatus}</p>}{emailError && <p role="alert" className="mt-4 text-[11px] text-red-700">{emailError}</p>}</section>
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-[10px] text-[#8b968e]"><Link href="/calculator" className="inline-flex items-center gap-1.5 font-medium text-[#627f43] hover:text-[#2c4224]"><ArrowLeft size={12} /> Adjust workload</Link><button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 font-medium text-[#627f43] hover:text-[#2c4224]"><Download size={12} /> Print or save as PDF</button></div>
    </div>
  </main>;
}

function CostBar({ label, amount, percent, accent = false }: { label: string; amount: number; percent: number; accent?: boolean }) { return <div><div className="mb-2 flex items-center justify-between gap-3 text-[11px]"><span className="font-medium text-[#66746a]">{label}</span><span className="font-semibold text-[#35443a]">{formatUsd(amount)} / mo</span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#edf1eb]"><div className={`h-full rounded-full ${accent ? "bg-[#94b86a]" : "bg-[#bdc8bb]"}`} style={{ width: `${Math.min(100, Math.max(2, percent))}%` }} /></div></div>; }
function SummaryValue({ label, value }: { label: string; value: string }) { return <div><p className="text-[10px] text-[#89958c]">{label}</p><p className="mt-1 text-[12px] font-semibold text-[#39473d]">{value}</p></div>; }
