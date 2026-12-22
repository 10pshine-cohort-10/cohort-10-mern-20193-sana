import { expect } from "chai";
import request from "supertest";
import { createApp } from "../src/app.ts";

describe("API foundation", (): void => {
  const app = createApp("http://localhost:5173");

  it("returns a health response", async (): Promise<void> => {
    const response = await request(app).get("/api/health");
    expect(response.status).to.equal(200);
    expect(response.body).to.deep.equal({ success: true, data: { status: "ok" } });
  });

  it("returns the error envelope for unknown routes", async (): Promise<void> => {
    const response = await request(app).get("/api/missing");
    expect(response.status).to.equal(404);
    expect(response.body).to.deep.equal({
      success: false,
      error: { message: "Route not found", code: "NOT_FOUND" }
    });
  });

  it("reports malformed JSON without exposing internals", async (): Promise<void> => {
    const response = await request(app)
      .post("/api/missing")
      .set("Content-Type", "application/json")
      .send('{"broken":');
    expect(response.status).to.equal(400);
    expect(response.body).to.deep.equal({
      success: false,
      error: { message: "Invalid JSON body", code: "INVALID_JSON" }
    });
  });

  it("rejects oversized JSON bodies", async (): Promise<void> => {
    const response = await request(app)
      .post("/api/missing")
      .send({ content: "a".repeat(1024 * 1024) });
    expect(response.status).to.equal(413);
    expect(response.body.error.code).to.equal("BODY_TOO_LARGE");
  });
});
