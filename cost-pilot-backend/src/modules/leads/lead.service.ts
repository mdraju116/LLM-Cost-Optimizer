import { Resend } from "resend";
import { env } from "../../config/env.js";
import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/ApiError.js";
import type { CreateLeadInput } from "./lead.validation.js";

export async function createLead(input: CreateLeadInput) {
  if (input.reportPublicId) {
    const report = await prisma.report.findUnique({
      where: { publicId: input.reportPublicId },
      select: { publicId: true },
    });
    if (!report) throw new ApiError(404, "REPORT_NOT_FOUND", "The linked report does not exist.");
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
  if (input.reportPublicId && env.RESEND_API_KEY && env.EMAIL_FROM) {
    const resend = new Resend(env.RESEND_API_KEY);
    const link = env.REPORT_BASE_URL + "/report/" + input.reportPublicId;
    try {
      const result = await resend.emails.send({
        from: env.EMAIL_FROM,
        to: input.email,
        subject: "Your Cost Pilot report",
        text: "Your report is available at " + link,
      });
      emailSent = !result.error;
    } catch (error) {
      console.error("Report email failed", error);
    }
  }

  return { id: lead.id, createdAt: lead.createdAt, reportPublicId: lead.reportPublicId, emailSent };
}