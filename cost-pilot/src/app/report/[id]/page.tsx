import Link from "next/link";
import { DemoReportView } from "@/components/report/DemoReportView";
import { ReportView } from "@/components/report/ReportView";
import { apiRequest, type SavedReport } from "@/lib/api";

type ReportPageProps = { params: Promise<{ id: string }> };

export default async function ReportPage({ params }: ReportPageProps) {
  const { id } = await params;
  if (id === "demo") return <DemoReportView />;

  let report: SavedReport | null = null;
  let message = "";
  try {
    report = await apiRequest<SavedReport>(`/reports/${encodeURIComponent(id)}`);
  } catch (error) {
    message = error instanceof Error ? error.message : "The report could not be loaded.";
  }
  if (report) return <ReportView reportId={report.id} calculation={report.data.calculation} createdAt={report.createdAt} />;
  return <main className="flex-1 bg-[#f7f9f5] px-5 py-20 text-[#1b2920]"><div className="mx-auto max-w-xl rounded-2xl border border-[#e5eae2] bg-white p-8 text-center"><h1 className="text-2xl font-semibold">Report unavailable</h1><p className="mt-3 text-sm leading-6 text-[#718076]">{message}</p><Link href="/calculator" className="mt-6 inline-flex rounded-full bg-[#1d2b22] px-5 py-3 text-sm font-medium text-white">Create a report</Link></div></main>;
}
