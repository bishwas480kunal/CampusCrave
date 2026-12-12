import { healthSchema, type Health } from "@/lib/health-schema";
export async function getHealth(signal?: AbortSignal): Promise<Health> {
 const response = await fetch("/api/health", {signal,cache:"no-store"});
 if (!response.ok) throw new Error("Could not reach the API. Check that FastAPI is running.");
 return healthSchema.parse(await response.json());
}
