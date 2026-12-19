import { ReportView } from "@/components/report/ReportView";

type ReportPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ data?: string | string[] }>;
};

export default async function ReportPage({ params, searchParams }: ReportPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const reportData = Array.isArray(query.data) ? query.data[0] : query.data;

  return <ReportView reportId={id} serializedReport={reportData ?? null} />;
}
