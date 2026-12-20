import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { CalculatorForm } from "@/components/calculator/CalculatorForm";

export default function CalculatorPage() {
  return (
    <main className="flex-1 bg-[#f7f9f5] text-[#1b2920]">
      <header className="border-b border-[#e7ece4] bg-white">
        <div className="mx-auto flex h-18 max-w-275 items-center justify-end px-5 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-[12px] font-medium text-[#6b786e] hover:text-[#25342a]"><ArrowLeft size={14} /> Back to home</Link>
        </div>
      </header>
      <div className="mx-auto max-w-225 px-5 pb-16 pt-9 sm:px-8 sm:pt-14">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#829087]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf3de] px-3 py-1.5 text-[#58763a]"><Check size={12} /> 1. Workload</span>
          <span className="h-px w-6 bg-[#dce4d8]" />
          <span className="rounded-full bg-white px-3 py-1.5">2. Review</span>
          <span className="h-px w-6 bg-[#dce4d8]" />
          <span className="rounded-full bg-white px-3 py-1.5">3. Estimate</span>
        </div>
        <div className="mb-8 max-w-none">
          <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-[#789254] uppercase">Cost calculator</p>
          <h1 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.02] font-semibold tracking-[-0.07em] text-[#1b2920] sm:whitespace-nowrap">Let&apos;s map your <span className="text-[#6c8c43]">LLM workload</span>.</h1>
          <p className="mt-4 text-[13px] leading-7 text-[#758178]">Add a few usage details and compare an illustrative monthly estimate. You can enter details manually or try the plain-English review flow.</p>
        </div>
        <CalculatorForm />
      </div>
    </main>
  );
}

