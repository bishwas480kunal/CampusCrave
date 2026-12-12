import { ScanText, ChartNoAxesCombined, Users } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
const features = [
 {name:"MessLens AI",description:"Turn mess menus into structured, verified meal information.",icon:ScanText,phase:"Phase 3"},
 {name:"Demand intelligence",description:"Estimate upcoming campus meal demand from real signals.",icon:ChartNoAxesCombined,phase:"Phase 4"},
 {name:"Smart food pools",description:"Match opted-in students by budget, preferences and meal slots.",icon:Users,phase:"Phase 5"},
];
export function Features() { return <div className="grid gap-4 md:grid-cols-3">{features.map(({name,description,icon:Icon,phase})=><Card key={name}><CardHeader><div className="flex items-center justify-between gap-2"><Icon className="text-primary" aria-hidden="true"/><span className="text-xs text-muted-foreground">{phase} · planned</span></div><CardTitle>{name}</CardTitle></CardHeader><CardContent><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></CardContent></Card>)}</div>; }
