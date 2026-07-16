import type { HealthResponse } from "./health.schema.js";

export async function healthController(): Promise<HealthResponse> {
  return {
    status: "ok",
    timestamp: new Date().toISOString(),
  };
}