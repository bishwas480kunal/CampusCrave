"use client";
import { useQuery } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { getHealth } from "@/services/health";
export function HealthCard() {
 const query = useQuery({queryKey:["health"],queryFn:({signal})=>getHealth(signal)});
 return <Card><CardHeader><CardTitle>API connection</CardTitle><p className="text-sm text-muted-foreground">Live check from Next.js to FastAPI.</p></CardHeader><CardContent className="space-y-4"><div role="status" aria-live="polite">{query.isFetching ? <p>Checking connection…</p> : query.isError ? <p className="text-destructive">{query.error.message}</p> : query.data ? <div><p className="font-semibold text-green-700">● Backend connected</p><p className="mt-1 text-sm text-muted-foreground">{query.data.service} · v{query.data.version}</p></div> : <p>Not checked yet.</p>}</div><Button variant="outline" disabled={query.isFetching} onClick={()=>void query.refetch()}><RefreshCw size={16} className={query.isFetching?"animate-spin":""}/> Check again</Button></CardContent></Card>;
}
