import PDFDocument from "pdfkit";
import type { Prisma } from "../../../generated/prisma/client.js";

type PdfWorkload = {
  workload: {
    provider: string;
    modelId: string;
    monthlyRequests: number;
    inputTokensPerRequest: number;
    outputTokensPerRequest: number;
    taskType: string;
    qualityRequirement: string;
  };
  currentModel: { displayName: string };
  recommendedModel: { displayName: string };
  optimizedMonthly: number;
  annualSavings: number;
  assumptions: string[];
};

type ReportCalculation = {
  totals: {
    baselineMonthly: number;
    optimizedMonthly: number;
    monthlySavings: number;
    annualSavings: number;
    savingsPercent: number;
  };
  pricingCheckedAt: string;
  lines: PdfWorkload[];
};

export async function createReportPdf(data: Prisma.JsonValue): Promise<Buffer> {
  const calculation = (data as { calculation?: ReportCalculation }).calculation;
  if (!calculation || !Array.isArray(calculation.lines) || !calculation.totals) {
    throw new Error("The saved report has no calculation data to export.");
  }

  const pdf = new PDFDocument({ size: "A4", margin: 52, info: { Title: "Cost Pilot Report", Author: "Cost Pilot" } });
  const chunks: Buffer[] = [];
  const output = new Promise<Buffer>((resolve, reject) => {
    pdf.on("data", (chunk: Buffer) => chunks.push(chunk));
    pdf.on("end", () => resolve(Buffer.concat(chunks)));
    pdf.on("error", reject);
  });

  pdf.fillColor("#1b2920").font("Helvetica-Bold").fontSize(23).text("Cost Pilot Report");
  pdf.moveDown(0.35).font("Helvetica").fontSize(9).fillColor("#66746a").text(`Pricing catalog checked ${calculation.pricingCheckedAt}`);
  pdf.moveDown(1.2).font("Helvetica-Bold").fontSize(14).fillColor("#1b2920").text("Cost summary");
  pdf.moveDown(0.5).font("Helvetica").fontSize(11).fillColor("#35443a");
  pdf.text(`Current monthly estimate: ${money(calculation.totals.baselineMonthly)}`);
  pdf.text(`Optimized monthly estimate: ${money(calculation.totals.optimizedMonthly)}`);
  pdf.text(`Estimated monthly savings: ${money(calculation.totals.monthlySavings)}`);
  pdf.text(`Estimated annual savings: ${money(calculation.totals.annualSavings)}`);
  pdf.text(`Estimated savings rate: ${calculation.totals.savingsPercent.toFixed(1)}%`);

  pdf.moveDown(1).font("Helvetica-Bold").fontSize(14).fillColor("#1b2920").text("Workload recommendations");
  for (const [index, line] of calculation.lines.entries()) {
    pdf.moveDown(0.8).font("Helvetica-Bold").fontSize(11).fillColor("#385329").text(`Workload ${index + 1}: ${line.workload.provider} / ${line.workload.modelId}`);
    pdf.moveDown(0.3).font("Helvetica").fontSize(9.5).fillColor("#35443a");
    pdf.text(`${line.workload.monthlyRequests.toLocaleString()} monthly requests · ${line.workload.taskType.replaceAll("_", " ")}`);
    pdf.text(`${line.workload.inputTokensPerRequest.toLocaleString()} input and ${line.workload.outputTokensPerRequest.toLocaleString()} output tokens per request`);
    pdf.text(`Quality requirement: ${line.workload.qualityRequirement.replaceAll("_", " ")}`);
    pdf.text(`Current model: ${line.currentModel.displayName}`);
    pdf.text(`Recommended model: ${line.recommendedModel.displayName}`);
    pdf.text(`Optimized monthly estimate: ${money(line.optimizedMonthly)}`);
    pdf.text(`Estimated annual savings: ${money(line.annualSavings)}`);
    const assumptions = [...new Set(line.assumptions)];
    if (assumptions.length) {
      pdf.moveDown(0.25).font("Helvetica-Bold").text("Assumptions");
      pdf.font("Helvetica");
      for (const assumption of assumptions) pdf.text(`- ${assumption}`, { indent: 10 });
    }
  }

  pdf.moveDown(1).font("Helvetica").fontSize(8).fillColor("#66746a").text("Estimates are based on the selected workload inputs and listed pricing assumptions. Actual provider charges may vary.");
  pdf.end();
  return output;
}

function money(value: number) {
  return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
