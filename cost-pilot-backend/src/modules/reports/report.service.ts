import { randomUUID } from "node:crypto";
import { Prisma } from "../../../generated/prisma/client.js";
import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/ApiError.js";
import { calculateCosts } from "../calculator/calculator.service.js";
import type { CreateReportInput } from "./report.validation.js";

export async function createReport(input: CreateReportInput) {
  const calculation = calculateCosts(input);
  const publicData = JSON.parse(JSON.stringify({ calculation })) as Prisma.InputJsonValue;
  const report = await prisma.report.create({
    data: {
      publicId: randomUUID(),
      data: publicData,
    },
    select: { publicId: true, createdAt: true },
  });
  return {
    id: report.publicId,
    createdAt: report.createdAt,
  };
}

export async function getPublicReport(publicId: string) {
  const report = await prisma.report.findUnique({
    where: { publicId },
    select: { publicId: true, data: true, createdAt: true },
  });
  if (!report) throw new ApiError(404, "REPORT_NOT_FOUND", "The requested report does not exist.");
  return { id: report.publicId, data: report.data, createdAt: report.createdAt };
}