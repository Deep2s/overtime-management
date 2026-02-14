import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

interface OTDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: {
    employee: string;
    project: string;
    period: string;
    forecasted: number;
    actual: number;
    variance: string;
    variancePercent: string;
    costImpact: string;
    risk: "HIGH" | "MEDIUM" | "LOW";
    lmApprovedDate?: string;
    pmApprovedDate?: string;
  } | null;
}

export function OTDetailDrawer({ open, onOpenChange, data }: OTDetailDrawerProps) {
  if (!data) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>OT Detail</SheetTitle>
          <SheetDescription>
            Audit details for {data.employee} in {data.period}
          </SheetDescription>
        </SheetHeader>
        
        <div className="grid gap-4 py-8">
            <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Employee</Label>
                <div className="col-span-2 font-medium">{data.employee}</div>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Project</Label>
                <div className="col-span-2">{data.project}</div>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Period</Label>
                <div className="col-span-2">{data.period}</div>
            </div>
            
            <Separator />
            
            <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Forecasted</Label>
                <div className="col-span-2">{data.forecasted} hrs</div>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Actual</Label>
                <div className="col-span-2 font-bold">{data.actual} hrs</div>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Variance</Label>
                <div className="col-span-2 flex items-center gap-2">
                    <span className={data.risk === 'HIGH' ? "text-red-600 font-bold" : "text-foreground"}>{data.variance} ({data.variancePercent})</span>
                </div>
            </div>

             <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Cost Impact</Label>
                <div className="col-span-2">{data.costImpact}</div>
            </div>
             <div className="grid grid-cols-3 items-center gap-4">
                <Label className="text-right text-muted-foreground">Risk Level</Label>
                <div className="col-span-2">
                    <Badge variant={data.risk === 'HIGH' ? 'destructive' : 'outline'}>
                        {data.risk}
                    </Badge>
                </div>
            </div>

            <Separator />

            <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2">
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${data.lmApprovedDate ? 'bg-green-100 border-green-500 text-green-700' : 'border-muted-foreground'}`}>
                        {data.lmApprovedDate && <span>✓</span>}
                    </div>
                     <div className="text-sm">
                        <div className="font-medium">Line Manager</div>
                        <div className="text-muted-foreground text-xs">{data.lmApprovedDate ? `Approved - ${data.lmApprovedDate}` : 'Pending'}</div>
                     </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${data.pmApprovedDate ? 'bg-green-100 border-green-500 text-green-700' : 'border-muted-foreground'}`}>
                         {data.pmApprovedDate && <span>✓</span>}
                    </div>
                     <div className="text-sm">
                        <div className="font-medium">Project Mgr</div>
                         <div className="text-muted-foreground text-xs">{data.pmApprovedDate ? `Approved - ${data.pmApprovedDate}` : 'Pending'}</div>
                     </div>
                </div>
            </div>

        </div>
      </SheetContent>
    </Sheet>
  )
}
