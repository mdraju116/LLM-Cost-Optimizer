import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";

export function CTASection() {
  return (
    <section id="calculator" className="scroll-mt-16 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="relative mx-auto max-w-295 overflow-hidden rounded-[24px] bg-[#1b2920] px-7 py-12 sm:px-12 sm:py-14 lg:px-16">
        <div className="pointer-events-none absolute -right-16 -top-28 size-87.5 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-2 -top-14 size-55 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute right-16 top-8 size-25 rounded-full bg-[#c8f36a]/8 blur-2xl" />
        <div className="relative z-10 max-w-165">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3 py-1.5 text-[10px] font-medium text-[#d7e5ca]"><span className="size-1.5 rounded-full bg-[#c8f36a]" /> Start with your workload</div>
          <h2 className="mt-6 text-[clamp(2rem,4.5vw,3.45rem)] leading-[1.04] font-semibold tracking-[-0.065em] text-white">A clearer picture of your AI bill starts with your workload.</h2>
          <p className="mt-4 max-w-127.5 text-[13px] leading-7 text-[#b2beb4]">Enter your model, request volume, and token usage to estimate monthly spend. Compare priced alternatives and see how caching, batch processing, and routing could change the total.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3 text-[11px] text-[#c1ccc2]">
            <span className="inline-flex items-center gap-1.5"><LockKeyhole size={13} className="text-[#c8f36a]" aria-hidden="true" /> No account connection required</span>
            <span className="hidden text-white/30 sm:inline">·</span>
            <span>Review assumptions before calculating</span>
          </div>
          <Link href="/calculator" className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#c8f36a] px-5 text-[12px] font-semibold text-[#1d2b22] transition hover:bg-[#d5f58f]">
            Analyze spend <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
