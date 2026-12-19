"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Clipboard,
  Download,
  ExternalLink,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/home/BrandMark";
import {
  formatUsd,
  isDemoReport,
  sampleDemoReport,
  type DemoReport,
} from "@/lib/demo-report";

function parseReport(serializedReport: string | null): DemoReport | null {
  if (!serializedReport) return null;
  try {
    const parsed: unknown = JSON.parse(serializedReport);
    return isDemoReport(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function ReportView({
  reportId,
  serializedReport,
}: {
  reportId: string;
  serializedReport: string | null;
}) {
  const parsedReport = parseReport(serializedReport);
  const report = parsedReport ?? sampleDemoReport;
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState("");
  const [contactStatus, setContactStatus] = useState(false);
  const chartScale = Math.max(report.baselineMonthly, 1);

  async function copyReportLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function saveDemoEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailStatus("Demo only — no email was sent or stored.");
  }

  return (
    <main className="min-h-screen bg-[#f7f9f5] text-[#1b2920]">
      <header className="border-b border-[#e7ece4] bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between px-5 sm:px-8">
          <BrandMark />
          <Link href="/calculator" className="inline-flex items-center gap-2 text-[12px] font-medium text-[#6b786e] transition hover:text-[#25342a]"><ArrowLeft size={14} /> Edit workload</Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-[#789254] uppercase">Cost report · demo</p>
            <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.04] font-semibold tracking-[-0.065em] text-[#1b2920]">Your workload estimate</h1>
            <p className="mt-2 text-[11px] text-[#829087]">Report ID: {reportId} · Illustrative sample pricing</p>
          </div>
          <Button type="button" variant="outline" onClick={copyReportLink} className="h-10 gap-2 rounded-full border-[#dfe6dc] bg-white px-4 text-[11px] text-[#435147] hover:bg-[#f1f5ec]">
            {copied ? <Check size={14} /> : <Clipboard size={14} />}
            {copied ? "Link copied" : "Copy share link"}
          </Button>
        </div>

        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#dfe9d5] bg-[#f0f7e9] p-4">
          <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#6f9144]" />
          <p className="text-[11px] leading-5 text-[#65775b]">This is a demo report using illustrative model rates and assumptions. It is not a provider quote or a production recommendation. The share URL includes the workload values shown here.</p>
        </div>

        <section aria-labelledby="cost-summary" className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium text-[#829087]">Estimated monthly cost</p>
                <h2 id="cost-summary" className="mt-2 text-[34px] font-semibold tracking-[-0.06em] text-[#25342a]">{formatUsd(report.optimizedMonthly)}<span className="ml-1 text-[13px] font-medium tracking-normal text-[#829087]">/ month</span></h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff7e6] px-3 py-1.5 text-[10px] font-semibold text-[#63813f]"><Sparkles size={12} /> {report.savingsPercent.toFixed(0)}% illustrative difference</span>
            </div>
            <div className="mt-7 space-y-4">
              <CostBar label="Current estimate" amount={report.baselineMonthly} percent={100} />
              <CostBar label="Optimized scenario" amount={report.optimizedMonthly} percent={(report.optimizedMonthly / chartScale) * 100} accent />
            </div>
            <div className="mt-7 grid gap-3 border-t border-[#edf0ea] pt-5 sm:grid-cols-3">
              <SummaryValue label="Current model" value={report.currentModel} />
              <SummaryValue label="Suggested tier" value={report.recommendedModel} />
              <SummaryValue label="Annual savings estimate" value={formatUsd(report.annualSavings)} highlight />
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#829087]">Workload size</p>
                <p className="mt-1 text-[23px] font-semibold tracking-[-0.05em] text-[#29372e]">{report.monthlyRequests.toLocaleString()}<span className="ml-1 text-[11px] font-medium tracking-normal text-[#829087]">requests / month</span></p>
              </div>
              <span className="grid size-10 place-items-center rounded-xl bg-[#f0f6e8] text-[#6d8b48]"><BadgeCheck size={18} /></span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <TokenStat label="Input / request" value={report.inputTokensPerRequest.toLocaleString()} />
              <TokenStat label="Output / request" value={report.outputTokensPerRequest.toLocaleString()} />
              <TokenStat label="Cacheable share" value={`${report.cacheableShare}%`} />
              <TokenStat label="Batch eligible" value={`${report.batchEligibleShare}%`} />
            </div>
            <p className="mt-4 text-[10px] leading-5 text-[#8b968e]">Rates are fictional demo values and should be replaced with provider prices and dated sources before launch.</p>
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-semibold text-[#2d3a31]">Savings breakdown</h2>
                <p className="mt-1 text-[11px] text-[#829087]">Sequential demo estimate; savings are not stacked independently.</p>
              </div>
              <span className="grid size-9 place-items-center rounded-lg bg-[#f0f6e8] text-[#6d8b48]"><ArrowDown size={16} /></span>
            </div>
            <div className="mt-5 space-y-4">
              <BreakdownRow label="Model tier change" amount={report.modelSavings} total={report.baselineMonthly} color="bg-[#86a65e]" />
              <BreakdownRow label="Prompt caching" amount={report.cacheSavings} total={report.baselineMonthly} color="bg-[#9bb8cb]" />
              <BreakdownRow label="Batch eligible traffic" amount={report.batchSavings} total={report.baselineMonthly} color="bg-[#dbad82]" />
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#edf0ea] pt-4 text-[11px]">
              <span className="font-semibold text-[#506055]">Estimated annual savings</span>
              <span className="font-semibold text-[#55773a]">{formatUsd(report.annualSavings)}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#1c2a21] p-6 text-white sm:p-7">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#c8e6a2] uppercase">Next step</p>
            <h2 className="mt-3 text-[22px] leading-tight font-semibold tracking-[-0.04em]">Want a human to review your assumptions?</h2>
            <p className="mt-3 text-[11px] leading-6 text-[#bdc9bd]">Meterline conversations can help teams evaluate committed-capacity options. This demo CTA is not connected to a scheduling system.</p>
            <Button type="button" onClick={() => setContactStatus(true)} className="mt-5 h-10 rounded-full bg-[#c8f36a] px-4 text-[11px] font-semibold text-[#1d2b22] hover:bg-[#d5f58f]">
              Talk to Meterline <ExternalLink size={13} />
            </Button>
            {contactStatus && <p role="status" className="mt-3 text-[10px] text-[#d7e5ca]">Demo CTA selected — contact routing will be connected later.</p>}
          </div>
        </section>

        <section id="save-report" className="mt-6 rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-[440px]">
              <div className="flex items-center gap-2 text-[#6d8b48]"><Mail size={15} /><span className="text-[10px] font-bold tracking-[0.15em] uppercase">Save your report</span></div>
              <h2 className="mt-2 text-[16px] font-semibold text-[#29372e]">Send yourself a copy</h2>
              <p className="mt-1 text-[11px] leading-5 text-[#829087]">Demo only: this form shows the intended flow. It does not send or store your email.</p>
            </div>
            <form onSubmit={saveDemoEmail} className="flex w-full flex-col gap-2 sm:flex-row md:max-w-[470px]">
              <label className="sr-only" htmlFor="report-email">Email address</label>
              <input id="report-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className="h-11 min-w-0 flex-1 rounded-full border border-[#dfe6dc] bg-[#fbfcfa] px-4 text-[12px] text-[#26352b] outline-none focus:border-[#8cab65] focus:ring-3 focus:ring-[#8cab65]/15" />
              <Button type="submit" className="h-11 rounded-full bg-[#1d2b22] px-5 text-[11px] text-white hover:bg-[#314337]">Save report <ArrowRight size={14} /></Button>
            </form>
          </div>
          {emailStatus && <p role="status" className="mt-4 text-[11px] text-[#63813f]">{emailStatus}</p>}
        </section>

        <div className="mt-6 flex flex-wrap justify-between gap-3 text-[10px] text-[#8b968e]">
          <Link href="/calculator" className="inline-flex items-center gap-1.5 font-medium text-[#627f43] hover:text-[#2c4224]"><ArrowLeft size={12} /> Adjust workload</Link>
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 font-medium text-[#627f43] hover:text-[#2c4224]"><Download size={12} /> Print or save as PDF</button>
        </div>
      </div>
    </main>
  );
}

function CostBar({ label, amount, percent, accent = false }: { label: string; amount: number; percent: number; accent?: boolean }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-[11px]">
        <span className="font-medium text-[#66746a]">{label}</span>
        <span className="font-semibold text-[#35443a]">{formatUsd(amount)} / mo</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-[#edf1eb]">
        <div className={`h-full rounded-full transition-all ${accent ? "bg-[#94b86a]" : "bg-[#bdc8bb]"}`} style={{ width: `${Math.min(100, Math.max(2, percent))}%` }} />
      </div>
    </div>
  );
}

function SummaryValue({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <p className="text-[10px] text-[#89958c]">{label}</p>
      <p className={`mt-1 text-[12px] font-semibold ${highlight ? "text-[#63813f]" : "text-[#39473d]"}`}>{value}</p>
    </div>
  );
}

function TokenStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#f7f9f5] p-3">
      <p className="text-[9px] text-[#89958c]">{label}</p>
      <p className="mt-1 text-[12px] font-semibold text-[#3d4b41]">{value}</p>
    </div>
  );
}

function BreakdownRow({ label, amount, total, color }: { label: string; amount: number; total: number; color: string }) {
  const percent = total > 0 ? (amount / total) * 100 : 0;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-[11px]">
        <span className="text-[#718076]">{label}</span>
        <span className="font-semibold text-[#3a493e]">{formatUsd(amount)} / mo</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#f0f2ee]">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, percent)}%` }} />
      </div>
    </div>
  );
}
