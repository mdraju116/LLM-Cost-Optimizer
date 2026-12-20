import type { RequestHandler } from "express";
import { createLead } from "./lead.service.js";
import type { CreateLeadInput } from "./lead.validation.js";

export const postLead: RequestHandler = async (req, res, next) => {
  try {
    const lead = await createLead(req.body as CreateLeadInput);
    res.status(201).json({ data: lead });
  } catch (error) {
    next(error);
  }
};