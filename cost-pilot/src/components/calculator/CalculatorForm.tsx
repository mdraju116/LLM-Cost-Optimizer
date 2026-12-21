"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle, Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest, type PriceModel, type Provider, type QualityRequirement, type TaskType, type Workload } from "@/lib/api";

const fieldClass = "mt-2 h-11 w-full rounded-xl border border-[#dfe6dc] bg-white px-3.5 text-[13px] text-[#26352b] outline-none transition focus:border-[#8cab65] focus:ring-3 focus:ring-[#8cab65]/15";
const taskLabels: Record<TaskType, string> = {
  chat: "Chat / support", classification_extraction: "Classification / extraction", summarization: "Summarization", code_generation: "Code generation", rag_qa: "RAG question answering", agentic: "Agentic workflow",
};
const emptyWorkload = (): Workload => ({ provider: "openai", modelId: "gpt-6.2-sol", monthlyRequests: 120000, inputTokensPerRequest: 850, outputTokensPerRequest: 230, taskType: "chat", qualityRequirement: "good_enough", cacheableInputSharePercent: 35, batchEligibleSharePercent: 40 });

export function CalculatorForm() {
  const router = useRouter();
  const [models, setModels] = useState<PriceModel[]>([]);
  const [workloads, setWorkloads] = useState<Workload[]>([emptyWorkload()]);
  const [description, setDescription] = useState("");
  const [showDescription, setShowDescription] = useState(false);
  const [loadingModels, setLoadingModels] = useState(true);
  const [busy, setBusy] = useState<"intake" | "report" | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    apiRequest<{ models: PriceModel[] }>("/pricing")
      .then(({ models: available }) => {
        setModels(available);
        setWorkloads((current) => current.map((workload) => {
          if (available.some((model) => model.provider === workload.provider && model.modelId === workload.modelId)) return workload;
          const first = available[0];
          return first ? { ...workload, provider: first.provider, modelId: first.modelId } : workload;
        }));
      })
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load model pricing."))
      .finally(() => setLoadingModels(false));
  }, []);

  function updateWorkload(index: number, changes: Partial<Workload>) {
    setWorkloads((current) => current.map((workload, item) => item === index ? { ...workload, ...changes } : workload));
  }

  function resetCalculator() {
    setWorkloads([emptyWorkload()]);
    setDescription("");
    setShowDescription(false);
    setError("");
    setNotice("");
  }

  async function extractDescription() {
    setError("");
    setNotice("");
    setBusy("intake");
    try {
      const result = await apiRequest<{ workloads: Workload[]; inferredFields: Array<{ workloadIndex: number; field: string }> }>("/intake", {
        method: "POST", body: JSON.stringify({ description }),
      });
      if (!result.workloads.length) throw new Error("The AI couldn’t identify a workload. Add the details manually.");
      if (workloads.length + result.workloads.length > 50) throw new Error("You can include up to 50 workloads in one report. Remove a workload before adding these results.");
      setWorkloads((current) => [...current, ...result.workloads]);
      const count = result.workloads.length;
      setNotice(`Added ${count} AI ${count === 1 ? "workload" : "workloads"}. Your existing workloads were kept.`);
      setShowDescription(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Workload extraction failed. Please enter the details manually.");
    } finally {
      setBusy(null);
    }
  }

  async function createReport(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy("report");
    try {
      const report = await apiRequest<{ id: string }>("/reports", {
        method: "POST", body: JSON.stringify({ workloads, committedCapacityDiscountPercent: 20 }),
      });
      router.push(`/report/${report.id}`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not create the report.");
      setBusy(null);
    }
  }

  return (
    <form onSubmit={createReport} className="space-y-6">
      <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[16px] font-semibold tracking-[-0.03em] text-[#25342a]">Your workloads</h2>
            <p className="mt-1 text-[12px] text-[#829087]">Dated provider price catalogue and workload estimates. Add each workload you want to compare.</p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" disabled={busy !== null} onClick={resetCalculator} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#dfe6dc] bg-white px-3.5 text-[11px] font-semibold text-[#6b786e] transition hover:bg-[#f6f8f4] hover:text-[#344138] disabled:opacity-50"><RotateCcw size={12} /> Reset</button>
            <Button type="button" aria-expanded={showDescription} aria-controls="ai-workload-planner" onClick={() => { setShowDescription((value) => !value); setError(""); setNotice(""); }} className="h-10 rounded-full border border-transparent bg-[#2563eb] px-4 text-[11px] text-white shadow-sm hover:bg-[#1d4ed8] focus-visible:ring-2 focus-visible:ring-[#2563eb]/30">
              <Sparkles size={13} /> {showDescription ? "Close AI planner" : "Plan with Cost Pilot AI"}
            </Button>
          </div>
        </div>

        {showDescription && <div id="ai-workload-planner" className="mt-6 rounded-xl border border-[#e5eae2] bg-[#fbfcfa] p-4">
          <label htmlFor="workload-description" className="text-[12px] font-semibold text-[#344138]">Describe your LLM usage</label>
          <textarea id="workload-description" required minLength={10} maxLength={4000} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="We process 120,000 support requests a month, with about 850 input tokens and 230 output tokens per request..." rows={4} className="mt-2 w-full resize-y rounded-xl border border-[#dfe6dc] bg-white p-3.5 text-[12px] leading-6 text-[#26352b] outline-none focus:border-[#8cab65] focus:ring-3 focus:ring-[#8cab65]/15" />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] text-[#8a968d]">AI results are added below your existing workloads.</p>
            <Button type="button" size="sm" disabled={busy !== null || !description.trim()} onClick={() => void extractDescription()} className="rounded-full bg-[#e9f3dc] px-4 text-[11px] text-[#4d6c31] hover:bg-[#dcecc9]">
              {busy === "intake" ? <LoaderCircle size={13} className="animate-spin" /> : <Sparkles size={13} />} Add workloads with AI
            </Button>
          </div>
        </div>}

        <div className="mt-6 space-y-4">
          {workloads.map((workload, index) => {
            const providerModels = models.filter((model) => model.provider === workload.provider);
            return <section key={index} className="rounded-xl border border-[#e8ede5] bg-[#fcfdfb] p-4 sm:p-5" aria-label={`Workload ${index + 1}`}>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-[12px] font-semibold text-[#344138]">Workload {index + 1}</h3>
                {workloads.length > 1 && <button type="button" aria-label={`Remove workload ${index + 1}`} onClick={() => setWorkloads((current) => current.filter((_, item) => item !== index))} className="inline-flex items-center gap-1 text-[10px] text-[#8a625d] hover:text-red-700"><Trash2 size={12} /> Remove</button>}
              </div>
              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                <Field label="Provider"><select className={fieldClass} value={workload.provider} disabled={loadingModels} onChange={(event) => { const provider = event.target.value as Provider; const first = models.find((model) => model.provider === provider); updateWorkload(index, { provider, modelId: first?.modelId ?? "" }); }}>{Array.from(new Set(models.map((model) => model.provider))).map((provider) => <option key={provider} value={provider}>{provider[0].toUpperCase() + provider.slice(1)}</option>)}</select></Field>
                <Field label="Current model"><select className={fieldClass} value={workload.modelId} disabled={loadingModels || providerModels.length === 0} onChange={(event) => updateWorkload(index, { modelId: event.target.value })}>{providerModels.map((model) => <option key={model.modelId} value={model.modelId}>{model.displayName} · {model.qualityTier}</option>)}</select></Field>
                <NumberField label="Monthly requests" value={workload.monthlyRequests} min={1} onChange={(value) => updateWorkload(index, { monthlyRequests: value })} />
                <Field label="Task type"><select className={fieldClass} value={workload.taskType} onChange={(event) => updateWorkload(index, { taskType: event.target.value as TaskType })}>{Object.entries(taskLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field>
                <NumberField label="Input tokens / request" value={workload.inputTokensPerRequest} min={0} onChange={(value) => updateWorkload(index, { inputTokensPerRequest: value })} />
                <NumberField label="Output tokens / request" value={workload.outputTokensPerRequest} min={0} onChange={(value) => updateWorkload(index, { outputTokensPerRequest: value })} />
                <Field label="Quality requirement"><select className={fieldClass} value={workload.qualityRequirement} onChange={(event) => updateWorkload(index, { qualityRequirement: event.target.value as QualityRequirement })}><option value="must_stay_frontier">Must stay frontier</option><option value="good_enough">Good enough</option><option value="cheapest_that_works">Cheapest that works</option></select></Field>
                <NumberField label="Cacheable input share (%)" value={workload.cacheableInputSharePercent} min={0} max={100} onChange={(value) => updateWorkload(index, { cacheableInputSharePercent: value })} />
                <NumberField label="Batch eligible share (%)" value={workload.batchEligibleSharePercent} min={0} max={100} onChange={(value) => updateWorkload(index, { batchEligibleSharePercent: value })} />
              </div>
            </section>;
          })}
          <button type="button" onClick={() => setWorkloads((current) => [...current, emptyWorkload()])} className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb] bg-white px-4 py-2.5 text-[11px] font-semibold text-[#2563eb] transition hover:border-[#1d4ed8] hover:bg-[#eff6ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"><Plus size={13} /> Add another workload</button>
        </div>
      </div>

      {notice && <p role="status" className="rounded-xl border border-[#dfe9d5] bg-[#f0f7e9] px-4 py-3 text-[12px] text-[#587340]">{notice}</p>}
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700">{error}</p>}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-107.5 text-[10px] leading-5 text-[#87938a]">Estimates use the dated provider catalog and state their assumptions in the report.</p>
        <Button type="submit" size="lg" disabled={busy !== null || loadingModels || models.length === 0} className="h-12 rounded-full bg-[#1d2b22] px-6 text-[12px] text-white hover:bg-[#314337]">
          {busy === "report" ? <LoaderCircle size={15} className="animate-spin" /> : <ArrowRight size={15} />} {busy === "report" ? "Saving report…" : "Calculate and save report"}
        </Button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-[11px] font-semibold text-[#46554a]">{label}{children}</label>;
}

function NumberField({ label, value, min, max, onChange }: { label: string; value: number; min: number; max?: number; onChange: (value: number) => void }) {
  return <Field label={label}><input required type="number" min={min} max={max} step="any" value={value} onChange={(event) => onChange(event.target.value === "" ? 0 : Number(event.target.value))} className={fieldClass} /></Field>;
}
