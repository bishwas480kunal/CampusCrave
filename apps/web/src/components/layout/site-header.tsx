import Link from "next/link";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
export function SiteHeader() { return <header className="border-b bg-card"><nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-8"><Link href="/" className="flex items-center gap-2 font-bold tracking-tight"><span className="rounded-lg bg-[#fc8019] p-2 text-[#182230]"><Activity size={22}/></span>campus<span className="-ml-2 text-primary">pulse.</span></Link><Button asChild variant="outline" size="sm"><Link href="/dashboard">Dashboard</Link></Button></nav></header>; }
