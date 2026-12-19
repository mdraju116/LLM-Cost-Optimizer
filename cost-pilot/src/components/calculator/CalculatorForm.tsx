"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calculateDemoReport,
  type DemoModel,
} from "@/lib/demo-report";

type IntakeMode = "manual" | "description";

const fieldClass = "mt-2 h-11 w-full rounded-xl border border-[#dfe6dc] bg-white px-3.5 text-[13px] text-[#26352b] outline-none transition focus:border-[#8cab65] focus:ring-3 focus:ring-[#8cab65]/15";

export function CalculatorForm() {
  const router = useRouter();
  const [mode, setMode] = useState<IntakeMode>("manual");
  const [description, setDescription] = useState("");
  const [isExtracted, setIsExtracted] = useState(false);
  const [monthlyRequests, setMonthlyRequests] = useState("120000");
  const [inputTokensPerRequest, setInputTokensPerRequest] = useState("850");
  const [outputTokensPerRequest, setOutputTokensPerRequest] = useState("230");
  const [cacheableShare, setCacheableShare] = useState("35");
  const [batchEligibleShare, setBatchEligibleShare] = useState("40");
  const [currentModel, setCurrentModel] = useState<DemoModel>("Advanced");
  const [error, setError] = useState("");

  function useDescriptionMode() {
    setMode("description");
    setIsExtracted(false);
  }

  function handleCalculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values = {
      monthlyRequests: Number(monthlyRequests),
      inputTokensPerRequest: Number(inputTokensPerRequest),
      outputTokensPerRequest: Number(outputTokensPerRequest),
      cacheableShare: Number(cacheableShare),
      batchEligibleShare: Number(batchEligibleShare),
      currentModel,
    };

    if (
      values.monthlyRequests <= 0 ||
      values.inputTokensPerRequest < 0 ||
      values.outputTokensPerRequest < 0 ||
      values.cacheableShare < 0 ||
      values.cacheableShare > 100 ||
      values.batchEligibleShare < 0 ||
      values.batchEligibleShare > 100
    ) {
      setError("Enter a positive request volume and percentages between 0 and 100.");
      return;
    }

    setError("");
    const report = calculateDemoReport(values);
    const reportData = encodeURIComponent(JSON.stringify(report));
    router.push(`/report/demo?data=${reportData}`);
  }

  return (
    <form onSubmit={handleCalculate} className="space-y-6">
      <div className="rounded-2xl border border-[#e5eae2] bg-white p-5 shadow-[0_12px_36px_rgba(32,55,45,0.04)] sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[16px] font-semibold tracking-[-0.03em] text-[#25342a]">Add a workload</h2>
            <p className="mt-1 text-[12px] text-[#829087]">Start with one workload. You can adjust every value before calculating.</p>
          </div>
          <div className="inline-flex rounded-xl bg-[#f3f6f0] p-1">
            <button type="button" onClick={() => setMode("manual")} className={`rounded-lg px-3.5 py-2 text-[11px] font-semibold transition ${mode === "manual" ? "bg-white text-[#2e3d32] shadow-sm" : "text-[#7c897f] hover:text-[#344138]"}`}>Manual input</button>
            <button type="button" onClick={useDescriptionMode} className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[11px] font-semibold transition ${mode === "description" ? "bg-white text-[#2e3d32] shadow-sm" : "text-[#7c897f] hover:text-[#344138]"}`}><Sparkles size={12} /> Describe it</button>
          </div>
        </div>

        {mode === "description" && (
          <div className="mt-6 rounded-xl border border-[#e5eae2] bg-[#fbfcfa] p-4">
            <label htmlFor="workload-description" className="text-[12px] font-semibold text-[#344138]">Describe your LLM workload</label>
            <textarea
              id="workload-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Example: We handle about 120,000 support requests each month. Each uses roughly 850 input tokens and 230 output tokens..."
              rows={4}
              className="mt-2 w-full resize-y rounded-xl border border-[#dfe6dc] bg-white p-3.5 text-[12px] leading-6 text-[#26352b] outline-none transition placeholder:text-[#a2aca3] focus:border-[#8cab65] focus:ring-3 focus:ring-[#8cab65]/15"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[10px] text-[#8a968d]">Demo only: this previews extraction with editable sample values. No AI service is called.</p>
              <Button type="button" size="sm" onClick={() => setIsExtracted(true)} disabled={!description.trim()} className="rounded-full bg-[#e9f3dc] px-4 text-[11px] text-[#4d6c31] hover:bg-[#dcecc9]">
                Prepare sample values <ArrowRight size={13} />
              </Button>
            </div>
            {isExtracted && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-[#f0f7e9] p-3 text-[11px] leading-5 text-[#587340]">
                <Check size={14} className="mt-0.5 shrink-0" />
                Sample details are ready below. Review and edit them before calculating.
              </div>
            )}
          </div>
        )}

        {(mode === "manual" || isExtracted) && (
          <div className="mt-6">
            {mode === "description" && <p className="mb-4 text-[11px] font-semibold text-[#74866a]">Review extracted information</p>}
            <WorkloadFields
              monthlyRequests={monthlyRequests}
              inputTokensPerRequest={inputTokensPerRequest}
              outputTokensPerRequest={outputTokensPerRequest}
              cacheableShare={cacheableShare}
              batchEligibleShare={batchEligibleShare}
              currentModel={currentModel}
              onMonthlyRequests={setMonthlyRequests}
              onInputTokens={setInputTokensPerRequest}
              onOutputTokens={setOutputTokensPerRequest}
              onCacheableShare={setCacheableShare}
              onBatchEligibleShare={setBatchEligibleShare}
              onCurrentModel={setCurrentModel}
            />
          </div>
        )}
      </div>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-700">{error}</p>}

      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-[430px] text-[10px] leading-5 text-[#87938a]">Demo rates and savings assumptions are illustrative only. Results are not provider quotes or production recommendations.</p>
        <Button type="submit" size="lg" className="h-12 rounded-full bg-[#1d2b22] px-6 text-[12px] text-white shadow-[0_8px_20px_rgba(29,43,34,0.12)] hover:bg-[#314337]">
          Calculate demo estimate <ArrowRight size={15} />
        </Button>
      </div>
    </form>
  );
}

type WorkloadFieldsProps = {
  monthlyRequests: string;
  inputTokensPerRequest: string;
  outputTokensPerRequest: string;
  cacheableShare: string;
  batchEligibleShare: string;
  currentModel: DemoModel;
  onMonthlyRequests: (value: string) => void;
  onInputTokens: (value: string) => void;
  onOutputTokens: (value: string) => void;
  onCacheableShare: (value: string) => void;
  onBatchEligibleShare: (value: string) => void;
  onCurrentModel: (value: DemoModel) => void;
};

function WorkloadFields(props: WorkloadFieldsProps) {
  return (
    <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
      <Field label="Monthly requests" hint="Total calls in a typical month">
        <input required min="1" type="number" value={props.monthlyRequests} onChange={(event) => props.onMonthlyRequests(event.target.value)} className={fieldClass} />
      </Field>
      <Field label="Current model tier" hint="Used to estimate current spend">
        <select value={props.currentModel} onChange={(event) => props.onCurrentModel(event.target.value as DemoModel)} className={fieldClass}>
          <option value="Advanced">Advanced</option>
          <option value="Balanced">Balanced</option>
          <option value="Lightweight">Lightweight</option>
        </select>
      </Field>
      <Field label="Input tokens per request" hint="Average tokens sent to the model">
        <input required min="0" type="number" value={props.inputTokensPerRequest} onChange={(event) => props.onInputTokens(event.target.value)} className={fieldClass} />
      </Field>
      <Field label="Output tokens per request" hint="Average tokens generated by the model">
        <input required min="0" type="number" value={props.outputTokensPerRequest} onChange={(event) => props.onOutputTokens(event.target.value)} className={fieldClass} />
      </Field>
      <Field label="Cacheable input share (%)" hint="Repeated context that may be cached">
        <input required min="0" max="100" type="number" value={props.cacheableShare} onChange={(event) => props.onCacheableShare(event.target.value)} className={fieldClass} />
      </Field>
      <Field label="Batch eligible requests (%)" hint="Requests that can wait for batch processing">
        <input required min="0" max="100" type="number" value={props.batchEligibleShare} onChange={(event) => props.onBatchEligibleShare(event.target.value)} className={fieldClass} />
      </Field>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) {
  return (
    <label className="block text-[11px] font-semibold text-[#46554a]">
      {label}
      {children}
      <span className="mt-1.5 block font-normal text-[#909b92]">{hint}</span>
    </label>
  );
}
