"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage({reset}:{error: Error & {digest?:string};reset:()=>void}) { return <main className="mx-auto max-w-3xl space-y-4 px-4 py-16"><h1 className="text-3xl font-bold">Something went wrong</h1><p>Please try again.</p><Button onClick={reset}>Retry</Button></main>; }
