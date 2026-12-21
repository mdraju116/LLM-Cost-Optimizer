import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SectionIntro } from "./SectionIntro";

const questions = [
  { question: "Do I need to connect an API account?", answer: "No. Enter workload details yourself or describe them in plain English with AI intake. The calculator uses your inputs and its dated model price catalogue; it does not read your provider account or billing history." },
  { question: "How accurate will the estimate be?", answer: "It depends on the request volumes, token counts, model prices, and assumptions supplied. It is an estimate, not a bill forecast: retries, tool calls, system overhead, and changing provider prices can affect actual spend." },
  { question: "Will the cheapest model always work?", answer: "No. Lower price does not prove equivalent quality. Recommendations should reflect the task and quality needs you set, then be checked against representative prompts before production use." },
  { question: "Does the tool send my prompts to another model?", answer: "If you use AI intake, your workload description is sent to Google Gemini through the Cost Pilot backend to extract structured fields. Review and edit the extracted workloads before calculating. Cost calculations use the catalogue and your inputs; the intake model does not calculate savings." },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 bg-[#fbfcf9] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:px-10">
        <div>
          <SectionIntro eyebrow="Good questions" title="A little clarity before you start." description="Cost estimates are only useful when you understand what they include and what they leave out." />
          <Link href="/calculator" className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-[#5d793d] transition-colors hover:text-[#293b23]">Analyze spend <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
        <div className="divide-y divide-[#e7ece4] border-y border-[#e7ece4]">
          {questions.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13px] font-semibold text-[#344138] marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown size={16} className="shrink-0 text-[#8b978e] transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-[650px] pr-8 pt-3 text-[12px] leading-[1.8] text-[#78847b]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
