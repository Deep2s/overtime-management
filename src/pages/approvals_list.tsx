import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter
} from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const approvals = [
  { employee: "Ramesh Kumar", project: "Project Alpha", date: "10 Feb", hours: 4, variance: "+2 hrs", risk: "HIGH" },
  { employee: "Anita Sharma", project: "Project Alpha", date: "11 Feb", hours: 3, variance: "+1 hr", risk: "MEDIUM" },
]

export function Approvals() {
  return (
    <Layout className="px-4 sm:px-6 pt-0 md:pt-0 pb-4 md:gap-4">
      <Card className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row items-center justify-between border-b gap-4 bg-orange-50">
            <h3 className="text-lg font-semibold text-orange-600">OT APPROVALS</h3>
            <div className="flex gap-2">
                <div className="flex items-center gap-2">
                    <Label htmlFor="filter-project" className="sr-only">Project</Label>
                    <Select defaultValue="alpha">
                        <SelectTrigger id="filter-project" className="w-[160px] h-8 text-xs">
                            <SelectValue placeholder="Project" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="alpha">Project Alpha</SelectItem>
                            <SelectItem value="beta">Project Beta</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center gap-2">
                    <Label htmlFor="filter-risk" className="sr-only">Risk</Label>
                    <Select defaultValue="high">
                        <SelectTrigger id="filter-risk" className="w-[120px] h-8 text-xs">
                            <SelectValue placeholder="Risk" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="high">High Risk</SelectItem>
                            <SelectItem value="medium">Medium Risk</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Employee</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Hours</TableHead>
                <TableHead className="text-right">Variance</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead className="text-right pr-4">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {approvals.map((item, index) => (
                <TableRow key={index} className="border-0 hover:bg-slate-50/50">
                  <TableCell className="pl-4">{item.employee}</TableCell>
                  <TableCell>{item.project}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell className="text-right">{item.hours}</TableCell>
                  <TableCell className="text-right text-red-600 font-medium">{item.variance}</TableCell>
                  <TableCell>
                    <Badge variant="destructive" className={item.risk === 'MEDIUM' ? 'bg-orange-100 text-orange-800 hover:bg-orange-200 border-none shadow-none' : ''}>
                        {item.risk}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-4">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="sm" className="h-8">
                                View
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="sm:max-w-md">
                            <SheetHeader>
                                <SheetTitle>OT Approval</SheetTitle>
                                <SheetDescription>Review details for {item.employee} on {item.date}</SheetDescription>
                            </SheetHeader>
                             <div className="grid gap-4 py-6">
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Employee</Label>
                                    <div className="col-span-2 font-medium">{item.employee}</div>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Project</Label>
                                    <div className="col-span-2">{item.project}</div>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Date</Label>
                                    <div className="col-span-2">{item.date}</div>
                                </div>
                                <Separator />
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Actual Hours</Label>
                                    <div className="col-span-2">{item.hours}</div>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Forecasted</Label>
                                    <div className="col-span-2">2</div>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Variance</Label>
                                    <div className="col-span-2 text-red-600 font-medium flex items-center gap-2">
                                        {item.variance} (HIGH RISK)
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="text-right text-muted-foreground">Estimated Cost</Label>
                                    <div className="col-span-2">₹3,200</div>
                                </div>
                                <Separator />
                                 <div className="space-y-2">
                                    <Label>Justification</Label>
                                    <div className="text-sm">
                                        Deployment delay due to vendor dependency.
                                    </div>
                                </div>
                             </div>
                             <SheetFooter className="flex-col sm:justify-between gap-4 sm:gap-4">
                                <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
                                    Reject
                                </Button>
                                <Button className="w-full bg-slate-900 hover:bg-slate-800">
                                    Approve
                                </Button>
                             </SheetFooter>
                        </SheetContent>
                    </Sheet>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {/* Drawer D4 is implemented inline as the Sheet above */}
    </Layout>
  )
}
