import nodemailer from "nodemailer";
import type { Prisma } from "../../../generated/prisma/client.js";
import { env } from "../../config/env.js";
import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/ApiError.js";
import { createReportPdf } from "../reports/report-pdf.service.js";
import type { CreateLeadInput } from "./lead.validation.js";

export async function createLead(input: CreateLeadInput) {
  let reportData: Prisma.JsonValue = null;
  if (input.reportPublicId) {
    const report = await prisma.report.findUnique({
      where: { publicId: input.reportPublicId },
      select: { publicId: true, data: true },
    });
    if (!report) throw new ApiError(404, "REPORT_NOT_FOUND", "The linked report does not exist.");
    reportData = report.data;
  }

  const lead = await prisma.lead.create({
    data: {
      email: input.email,
      companyName: input.companyName,
      role: input.role,
      monthlySpendBand: input.monthlySpendBand,
      reportPublicId: input.reportPublicId,
    },
    select: { id: true, createdAt: true, reportPublicId: true },
  });

  let emailSent = false;
  let emailError: "EMAIL_NOT_CONFIGURED" | "EMAIL_SEND_FAILED" | undefined;
  if (input.reportPublicId) {
    if (!env.EMAIL_USER || !env.EMAIL_PASSWORD || !(env.EMAIL_FROM || env.EMAIL_USER)) {
      emailError = "EMAIL_NOT_CONFIGURED";
    } else {
      const transporter = nodemailer.createTransport({
        host: env.EMAIL_HOST,
        port: env.EMAIL_PORT,
        secure: env.EMAIL_PORT === 465,
        auth: { user: env.EMAIL_USER, pass: env.EMAIL_PASSWORD },
      });
      const link = new URL("/report/" + input.reportPublicId, env.REPORT_BASE_URL).toString();
      try {
        const pdf = await createReportPdf(reportData);
        await transporter.sendMail({
          from: env.EMAIL_FROM || env.EMAIL_USER,
          to: input.email,
          subject: "Your Cost Pilot report",
          text: "Your Cost Pilot report is ready. The PDF is attached, and you can also view it online: " + link,
          html: `<p>Your Cost Pilot report is ready. The PDF is attached.</p><p><a href="${link}">View your report online</a></p>`,
          attachments: [{ filename: "cost-pilot-report.pdf", content: pdf, contentType: "application/pdf" }],
        });
        emailSent = true;
      } catch (error) {
        const failure = error as { code?: unknown; responseCode?: unknown };
        emailError = "EMAIL_SEND_FAILED";
        console.error("Report email failed", {
          code: typeof failure?.code === "string" ? failure.code : "unknown",
          responseCode: typeof failure?.responseCode === "number" ? failure.responseCode : undefined,
        });
      } finally {
        transporter.close();
      }
    }
  }

  return { id: lead.id, createdAt: lead.createdAt, reportPublicId: lead.reportPublicId, emailSent, emailError };
}
