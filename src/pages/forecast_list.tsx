import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { PlusCircle } from "lucide-react"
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

const forecasts = [
  { project: "Project Alpha", period: "01–15 Feb 2026", type: "Full-time", hours: 120, status: "Approved" },
  { project: "Project Alpha", period: "01–15 Feb 2026", type: "Contractor", hours: 80, status: "Approved" },
  { project: "Project Beta", period: "01–15 Feb 2026", type: "Full-time", hours: 100, status: "Pending" },
  { project: "Internal Ops", period: "01–15 Feb 2026", type: "Support", hours: 60, status: "Draft" },
]

export function Forecast() {
  return (
    <Layout className="px-4 sm:px-6 pt-0 md:pt-0 pb-4 sm:pb-4 md:gap-4">
      <Card className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm">
        <div className="p-4 flex items-center justify-between border-b bg-blue-50">
            <h3 className="text-lg font-semibold text-blue-600">OT FORECAST LIST</h3>
            <Sheet>
            <SheetTrigger asChild>
                <Button size="sm" className="gap-1 bg-blue-600 hover:bg-blue-700 shadow-md">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Create Forecast
                </span>
                </Button>
            </SheetTrigger>
            <SheetContent className="sm:max-w-md">
                <SheetHeader>
                <SheetTitle>Create / Edit OT Forecast</SheetTitle>
                <SheetDescription>
                    Plan your team's overtime requirments for the upcoming period.
                </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-4">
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
                    <Label htmlFor="dept" className="text-right">
                    Dept
                    </Label>
                    <Select defaultValue="eng">
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="eng">Engineering</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">
                    Resource
                    </Label>
                    <Select defaultValue="fte">
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="fte">Full-time Employee</SelectItem>
                        <SelectItem value="contractor">Contractor</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="period" className="text-right">
                    Period
                    </Label>
                    <Select defaultValue="feb1">
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="feb1">01 Feb 2026 – 15 Feb 2026</SelectItem>
                        <SelectItem value="feb2">16 Feb 2026 – 28 Feb 2026</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="hours" className="text-right">
                    Hours
                    </Label>
                    <Input id="hours" type="number" defaultValue="120" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-start gap-4">
                    <Label htmlFor="justification" className="text-right pt-2">
                    Justification
                    </Label>
                    <Textarea id="justification" placeholder="Critical deployment milestone..." className="col-span-3" />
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
                <TableHead className="pl-4">Project</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Resource Type</TableHead>
                <TableHead className="text-right">Forecast Hrs</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {forecasts.map((forecast, index) => (
                <TableRow key={index} className="border-0">
                  <TableCell className="pl-4">{forecast.project}</TableCell>
                  <TableCell>{forecast.period}</TableCell>
                  <TableCell>{forecast.type}</TableCell>
                  <TableCell className="text-right">{forecast.hours}</TableCell>
                  <TableCell>
                    <Badge variant={forecast.status === 'Approved' ? 'default' : forecast.status === 'Pending' ? 'secondary' : 'outline'}>
                        {forecast.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Layout>
  )
}
