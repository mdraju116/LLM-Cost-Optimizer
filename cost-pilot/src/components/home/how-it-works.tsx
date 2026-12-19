import { ArrowUpRight, BadgeCheck, BarChart3, MessageSquareText, ScanText } from "lucide-react";
import { SectionIntro } from "./SectionIntro";

const steps = [
  { number: "01", icon: MessageSquareText, title: "Describe your workloads", description: "Add request volume, token counts, task type, and the model you use today." },
  { number: "02", icon: ScanText, title: "Review every assumption", description: "Check the details, edit anything uncertain, and see exactly what goes into the estimate." },
  { number: "03", icon: BarChart3, title: "Compare the maths", description: "See baseline costs beside practical options for routing, caching, and batch processing." },
  { number: "04", icon: ArrowUpRight, title: "Share a clear report", description: "Keep a copy of the analysis or share a report that leaves private details out." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <SectionIntro eyebrow="A simple, transparent process" title="From usage guesswork to a plan you can explain." description="A useful estimate starts with your workload, makes assumptions visible, and shows the maths behind each scenario." />
          <div className="hidden items-center gap-2 pb-1 text-[11px] font-medium text-[#8b978e] lg:flex"><BadgeCheck size={15} className="text-[#87a75d]" /> You stay in control at every step</div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.number} className="group relative min-h-[230px] rounded-[18px] border border-[#e9ede7] bg-[#fcfdfa] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#d9e4cc] hover:bg-white hover:shadow-[0_14px_40px_rgba(35,55,40,0.07)]">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-[#f0f6e8] text-[#6d8b48] transition-colors group-hover:bg-[#e8f3d9]"><step.icon size={18} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className="text-[11px] font-semibold tracking-[0.12em] text-[#b1bbb2]">{step.number}</span>
              </div>
              <h3 className="mt-9 text-[15px] font-semibold tracking-[-0.025em] text-[#29372e]">{step.title}</h3>
              <p className="mt-2.5 text-[12px] leading-[1.75] text-[#7c887f]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
