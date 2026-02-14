import { useState } from "react"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { OTDetailDrawer } from "@/components/ot-detail-drawer"

interface ActualEntry {
    date: string;
    employee: string;
    project: string;
    hours: number;
    status: string;
    risk: "HIGH" | "MEDIUM" | "LOW";
    // Mock data expansion for detail view
    period: string;
    forecasted: number;
    variance: string;
    variancePercent: string;
    costImpact: string;
    lmApprovedDate?: string;
    pmApprovedDate?: string;
}

const actuals: ActualEntry[] = [
  { 
      date: "10 Feb", 
      employee: "Ramesh Kumar", 
      project: "Project Alpha", 
      hours: 4, 
      status: "Approved", 
      risk: "HIGH",
      period: "01–15 Feb 2026",
      forecasted: 2,
      variance: "+2 hrs",
      variancePercent: "+100%",
      costImpact: "₹3,200",
      lmApprovedDate: "11 Feb 2026",
      pmApprovedDate: "12 Feb 2026"
  },
  { 
      date: "11 Feb", 
      employee: "Anita Sharma", 
      project: "Project Alpha", 
      hours: 3, 
      status: "Pending", 
      risk: "MEDIUM",
      period: "01–15 Feb 2026",
      forecasted: 2,
      variance: "+1 hrs",
      variancePercent: "+50%",
      costImpact: "₹2,400"
  },
  { 
      date: "12 Feb", 
      employee: "Manoj Verma", 
      project: "Project Beta", 
      hours: 2, 
      status: "Approved", 
      risk: "LOW",
      period: "01–15 Feb 2026",
      forecasted: 2,
      variance: "0 hrs",
      variancePercent: "0%",
      costImpact: "₹1,600",
      lmApprovedDate: "13 Feb 2026",
      pmApprovedDate: "14 Feb 2026"
  },
]

export function Actuals() {
  const [selectedEntry, setSelectedEntry] = useState<ActualEntry | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleRowClick = (entry: ActualEntry) => {
      setSelectedEntry(entry);
      setIsDetailOpen(true);
  };

  return (
    <Layout className="px-4 sm:px-6 pt-0 md:pt-0 pb-4 sm:pb-4 md:gap-4">
      <div className="flex items-center justify-between">
         {/* Hidden since we moved header inside card */}
      </div>

      <Card className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm">
        <div className="p-4 flex items-center justify-between border-b bg-green-50">
            <h3 className="text-lg font-semibold text-green-600">OT ACTUALS LIST</h3>
            <Sheet>
            <SheetTrigger asChild>
                <Button size="sm" className="gap-1 bg-green-600 hover:bg-green-700 shadow-md">
                <Clock className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Log Overtime
                </span>
                </Button>
            </SheetTrigger>
            <SheetContent className="sm:max-w-md">
                <SheetHeader>
                <SheetTitle>Log Actual Overtime</SheetTitle>
                <SheetDescription>
                    Record your actual overtime hours for the day.
                </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="employee" className="text-right">
                    Employee
                    </Label>
                    <Select defaultValue="ramesh">
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ramesh">Ramesh Kumar</SelectItem>
                        <SelectItem value="anita">Anita Sharma</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="project" className="text-right">
                    Project
                    </Label>
                    <Select defaultValue="alpha">
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="alpha">Project Alpha</SelectItem>
                        <SelectItem value="beta">Project Beta</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">
                    Date
                    </Label>
                    <Input type="date" className="col-span-3" defaultValue="2026-02-10" />
                </div>
                
                <Separator />

                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Forecasted for period:</span>
                        <span className="font-medium">8 hrs</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Already used:</span>
                        <span className="font-medium">6 hrs</span>
                    </div>
                    <div className="flex justify-between text-sm text-blue-600">
                        <span>Balance:</span>
                        <span className="font-bold">2 hrs</span>
                    </div>
                </div>

                <Separator />

                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="hours" className="text-right">
                    Actual Hrs
                    </Label>
                    <Input id="hours" type="number" defaultValue="4" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-start gap-4">
                    <Label htmlFor="reason" className="text-right pt-2">
                    Reason
                    </Label>
                    <Textarea id="reason" placeholder="Deployment delay due to vendor dependency" className="col-span-3" />
                </div>
                </div>
                <SheetFooter className="flex-col sm:justify-between gap-2">
                    <SheetClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </SheetClose>
                    <div className="flex gap-2">
                        <Button variant="secondary">Save Draft</Button>
                        <Button type="submit">Submit</Button>
                    </div>
                </SheetFooter>
            </SheetContent>
            </Sheet>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Date</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {actuals.map((entry, index) => (
                <TableRow 
                    key={index} 
                    className="border-0 cursor-pointer hover:bg-slate-50/50"
                    onClick={() => handleRowClick(entry)}
                >
                  <TableCell className="pl-4">{entry.date}</TableCell>
                  <TableCell>{entry.employee}</TableCell>
                  <TableCell>{entry.project}</TableCell>
                  <TableCell>{entry.hours}</TableCell>
                  <TableCell>
                    <Badge variant={entry.status === 'Approved' ? 'default' : 'secondary'}>
                        {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={entry.risk === 'HIGH' ? 'destructive' : entry.risk === 'MEDIUM' ? 'secondary' : 'outline'} 
                           className={entry.risk === 'MEDIUM' ? 'bg-orange-100 text-orange-800' : entry.risk === 'LOW' ? 'text-green-700 bg-green-50 border-green-200' : ''}>
                        {entry.risk}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <OTDetailDrawer 
        open={isDetailOpen} 
        onOpenChange={setIsDetailOpen} 
        data={selectedEntry ? {
            employee: selectedEntry.employee,
            project: selectedEntry.project,
            period: selectedEntry.period,
            forecasted: selectedEntry.forecasted,
            actual: selectedEntry.hours,
            variance: selectedEntry.variance,
            variancePercent: selectedEntry.variancePercent,
            costImpact: selectedEntry.costImpact,
            risk: selectedEntry.risk,
            lmApprovedDate: selectedEntry.lmApprovedDate,
            pmApprovedDate: selectedEntry.pmApprovedDate
        } : null}
      />
    </Layout>
  )
}
