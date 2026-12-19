import { CircleHelp, Clock3, Coins, Gauge, GitBranch, Layers3 } from "lucide-react";
import { SectionIntro } from "./SectionIntro";

const levers = [
  { icon: GitBranch, title: "Route by task", description: "Match routine requests with a capable lower-cost model and keep complex work where it belongs.", accent: "mint" },
  { icon: Layers3, title: "Reuse context", description: "Find repeated prompt prefixes that may qualify for provider prompt caching.", accent: "blue" },
  { icon: Clock3, title: "Batch flexible work", description: "Identify requests that can wait and may be eligible for batch pricing.", accent: "peach" },
  { icon: Gauge, title: "Compare model tiers", description: "Explore alternatives against the task and quality needs you define.", accent: "lilac" },
];

const accentClasses = {
  mint: "bg-[#eef7e5] text-[#6e9149]",
  blue: "bg-[#edf4f7] text-[#648a99]",
  peach: "bg-[#fbf1e8] text-[#b27a4c]",
  lilac: "bg-[#f3eff9] text-[#8a73a8]",
};

export function Features() {
  return (
    <section id="optimisation" className="scroll-mt-20 overflow-hidden bg-[#f4f7f0] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-20 lg:px-10">
        <div>
          <SectionIntro eyebrow="More than a model swap" title="Savings can come from how you use models, too." description="Cost Pilot helps you examine the levers that fit your workload, instead of assuming one cheaper model solves everything." />
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#e1e9d9] bg-white/80 p-4">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#eff6e8] text-[#6d8b48]"><CircleHelp size={16} aria-hidden="true" /></span>
            <p className="text-[11px] leading-[1.75] text-[#778379]">Recommendations are estimates, not quality guarantees. Validate model changes against representative prompts before routing production traffic.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {levers.map((lever) => (
            <article key={lever.title} className="rounded-[17px] border border-[#e5eae1] bg-white p-5 transition-shadow hover:shadow-[0_12px_34px_rgba(35,55,40,0.06)] sm:p-6">
              <span className={`grid size-10 place-items-center rounded-xl ${accentClasses[lever.accent as keyof typeof accentClasses]}`}><lever.icon size={18} strokeWidth={1.8} aria-hidden="true" /></span>
              <h3 className="mt-5 text-[14px] font-semibold text-[#2d3a31]">{lever.title}</h3>
              <p className="mt-2 text-[12px] leading-[1.75] text-[#7b877e]">{lever.description}</p>
            </article>
          ))}
          <div className="flex items-center gap-3 rounded-[17px] border border-dashed border-[#dbe4d4] bg-[#f9fbf6] p-5 sm:col-span-2 sm:px-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-[#748e59] shadow-sm"><Coins size={17} aria-hidden="true" /></span>
            <p className="text-[11px] leading-6 text-[#7c887f]">Every result should show its assumptions, price source, and the date that pricing was checked.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
