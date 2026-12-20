import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";

describe("HTTP API", () => {
  it("serves pricing catalog data with source metadata", async () => {
    const response = await request(app).get("/api/v1/pricing");
    expect(response.status).toBe(200);
    expect(response.body.data.models.length).toBeGreaterThan(10);
    expect(response.body.data.models[0]).toHaveProperty("sourceUrl");
  });

  it("rejects invalid calculator input with the shared error envelope", async () => {
    const response = await request(app).post("/api/v1/calculate").send({ workloads: [] });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects invalid intake input before calling Gemini", async () => {
    const response = await request(app).post("/api/v1/intake").send({ description: "short" });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns a JSON 404 for unknown routes", async () => {
    const response = await request(app).get("/api/v1/missing");
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});