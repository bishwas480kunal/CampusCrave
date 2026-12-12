import { NextResponse } from "next/server";
import { healthSchema } from "@/lib/health-schema";
export const dynamic = "force-dynamic";
export async function GET() {
 const base = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";
 try {
  const response = await fetch(`${base.replace(/\/$/, "")}/api/v1/health`, {cache:"no-store",signal:AbortSignal.timeout(5000)});
  if (!response.ok) throw new Error("Backend health check failed");
  const data = healthSchema.parse(await response.json());
  return NextResponse.json(data,{headers:{"Cache-Control":"no-store"}});
 } catch {
  return NextResponse.json({code:"BACKEND_UNAVAILABLE",message:"Backend is unavailable. Please retry."},{status:503,headers:{"Cache-Control":"no-store"}});
 }
}
