import {
  BarChart3,
  Clock3,
  GitBranch,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const previewLevers = [
  { icon: GitBranch, title: "Model routing", label: "TASK FIT" },
  { icon: Layers3, title: "Prompt caching", label: "REPEATED CONTEXT" },
  { icon: Clock3, title: "Batch processing", label: "FLEXIBLE TIMING" },
];

export function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-142.5 lg:mr-0">
      <div className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(200,243,106,0.3),transparent_68%)] blur-2xl" />
      <div className="relative rounded-[22px] border border-[#e5e9e2] bg-white p-2.5 shadow-[0_26px_90px_rgba(32,55,45,0.14)]">
        <div className="overflow-hidden rounded-[16px] border border-[#edf0ea] bg-[#fbfcfa]">
          <div className="flex items-center justify-between border-b border-[#e9ede7] bg-white px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="grid size-9 place-items-center rounded-xl bg-[#eff8df] text-[#57772b]">
                <BarChart3 size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1d2a23]">Workload overview</p>
                <p className="mt-0.5 text-[11px] text-[#829087]">Illustrative product preview</p>
              </div>
            </div>
            <span className="rounded-full border border-[#e5eae2] bg-[#fbfcfa] px-2.5 py-1 text-[10px] font-medium text-[#718077]">SAMPLE DATA</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 p-4 sm:p-5">
            <PreviewMetric label="Workloads" value="03" detail="across 2 providers" />
            <PreviewMetric label="Baseline" value="—" detail="based on your inputs" />
            <PreviewMetric label="Scenarios" value="04" detail="compared side by side" />
          </div>

          <div className="mx-4 mb-4 rounded-xl border border-[#e9ede7] bg-white sm:mx-5 sm:mb-5">
            <div className="flex items-center justify-between border-b border-[#edf0ea] px-4 py-3">
              <p className="text-[11px] font-semibold text-[#344239]">Potential optimisation levers</p>
              <span className="text-[10px] text-[#94a097]">Example only</span>
            </div>
            <div className="space-y-0.5 p-2">
              {previewLevers.map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-lg px-2.5 py-2.5 transition-colors hover:bg-[#f7f9f5]">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-7 place-items-center rounded-lg bg-[#f1f6ea] text-[#718d4d]">
                      <item.icon size={14} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-[#455249]">{item.title}</span>
                  </div>
                  <span className="text-[9px] font-semibold tracking-[0.09em] text-[#a0aaa2]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-5 hidden items-center gap-2.5 rounded-2xl border border-[#e5e9e2] bg-white px-4 py-3 shadow-[0_12px_34px_rgba(32,55,45,0.12)] sm:flex">
        <span className="grid size-8 place-items-center rounded-xl bg-[#f1f6ea] text-[#6a8a42]">
          <ShieldCheck size={17} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[11px] font-semibold text-[#314036]">Your assumptions, visible</span>
          <span className="mt-0.5 block text-[10px] text-[#89958c]">No black-box savings claims</span>
        </span>
      </div>
    </div>
  );
}

function PreviewMetric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-xl border border-[#e9ede7] bg-white p-3.5">
      <p className="text-[10px] font-medium text-[#839087]">{label}</p>
      <p className="mt-2 text-[22px] font-semibold tracking-[-0.05em] text-[#1d2a23]">{value}</p>
      <p className="mt-1 text-[10px] text-[#94a097]">{detail}</p>
    </div>
  );
}
