import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Check,
  Database,
  Fingerprint,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductPreview } from "./ProductPreview";

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#fbfcf9]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_35%,rgba(212,241,165,0.28),transparent_33%),radial-gradient(ellipse_at_6%_90%,rgba(226,237,216,0.35),transparent_32%)]" />
      <div className="mx-auto grid max-w-295 items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10 lg:pb-32 lg:pt-24">
        <div className="max-w-132.5">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e3e9dc] bg-white/80 px-3 py-1.5 text-[11px] font-medium text-[#5f7555] shadow-[0_2px_8px_rgba(30,50,30,0.03)]">
            <Sparkles size={13} className="text-[#7b9e4a]" aria-hidden="true" />
            A clearer view of your LLM spend
          </div>
          <h1 className="max-w-130 text-[clamp(2.8rem,5.5vw,4.7rem)] leading-[0.99] tracking-[-0.075em] text-[#1b2920]">
            <span className="block text-[0.72em] leading-[1.04] font-medium tracking-[-0.055em]">Stop Overpaying</span>
            <span className="mt-1 block text-[0.46em] leading-tight font-medium tracking-tight text-[#6a776e]">for every</span>
            <span className="block whitespace-nowrap text-[1em] leading-[0.98] font-semibold tracking-[-0.075em] text-[#6c8c43]">LLM Request</span>
          </h1>
          <p className="mt-7 max-w-117.5 text-[15px] leading-7 text-[#6a776e] sm:text-[16px]">
            Map your workloads, compare model costs, and uncover realistic savings from smarter routing, caching, and batch pricing.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              href="/calculator"
              className="h-12.5 rounded-full bg-[#1d2b22] px-6 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(29,43,34,0.15)] hover:bg-[#314337]"
            >
              Analyse my LLM spend <ArrowRight size={15} aria-hidden="true" />
            </Button>
            <Link href="#how-it-works" className="inline-flex h-11 items-center justify-center gap-2 px-4 text-[12px] font-semibold text-[#56655b] transition-colors hover:text-[#1d2b22]">
              See how it works <ArrowDown size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#89948b]">
            <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-[#6f9144]" aria-hidden="true" /> Free estimate</span>
            <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-[#6f9144]" aria-hidden="true" /> No login required</span>
            <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-[#6f9144]" aria-hidden="true" /> Review every assumption</span>
          </div>
        </div>
        <ProductPreview />
      </div>
      <div className="mx-auto max-w-295 px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#e8ede5] py-5 sm:flex-row sm:items-center">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-[#89958d] uppercase">Built for teams shipping with AI</p>
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-[11px] font-medium text-[#758178]">
            <span className="inline-flex items-center gap-2"><BrainCircuit size={14} className="text-[#81956e]" /> Model choice</span>
            <span className="inline-flex items-center gap-2"><Database size={14} className="text-[#81956e]" /> Usage patterns</span>
            <span className="inline-flex items-center gap-2"><Fingerprint size={14} className="text-[#81956e]" /> Clear assumptions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
