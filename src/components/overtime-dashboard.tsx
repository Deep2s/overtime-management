import { useState } from "react"
import { Layout } from "./layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, Clock, CalendarDays, CheckCircle2, History } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function OvertimeDashboard() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <Layout>
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
          <Card>
            <CardHeader className="pb-2 space-y-0 flex flex-row items-center justify-between">
              <div>
                <CardDescription>Total Overtime</CardDescription>
                <CardTitle className="text-4xl">32h</CardTitle>
              </div>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">+2h from last week</div>
            </CardContent>
            <CardFooter>
              <div className="w-full h-1 bg-muted overflow-hidden rounded-full">
                <div className="h-full bg-primary w-3/4" />
              </div>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader className="pb-2 space-y-0 flex flex-row items-center justify-between">
              <div>
                <CardDescription>Pending Approval</CardDescription>
                <CardTitle className="text-4xl">4h</CardTitle>
              </div>
              <Clock className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground">Waiting for manager</div>
            </CardContent>
             <CardFooter>
               <div className="w-full h-1 bg-muted overflow-hidden rounded-full">
                <div className="h-full bg-orange-500 w-1/4" />
              </div>
            </CardFooter>
          </Card>
          <Card>
             <CardHeader className="pb-2 space-y-0 flex flex-row items-center justify-between">
              <div>
                <CardDescription>Approved</CardDescription>
                <CardTitle className="text-4xl">12h</CardTitle>
              </div>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
             <CardContent>
              <div className="text-xs text-muted-foreground">This Month</div>
            </CardContent>
             <CardFooter>
               <div className="w-full h-1 bg-muted overflow-hidden rounded-full">
                <div className="h-full bg-green-500 w-1/2" />
              </div>
            </CardFooter>
          </Card>
           <Card>
             <CardHeader className="pb-2">
              <CardDescription>Earnings</CardDescription>
              <CardTitle className="text-4xl">$1.2k</CardTitle>
            </CardHeader>
             <CardContent>
              <div className="text-xs text-muted-foreground">Estimated extra pay</div>
            </CardContent>
             <CardFooter>
               <div className="w-full h-1 bg-muted overflow-hidden rounded-full">
                <div className="h-full bg-blue-500 w-full" />
              </div>
            </CardFooter>
          </Card>
        </div>
        <div className="flex items-center">
             <h1 className="text-lg font-semibold md:text-2xl">Overtime Requests</h1>
             <div className="ml-auto flex items-center gap-2">
                   <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            New Request
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request Overtime</DialogTitle>
          <DialogDescription>
            Submit your overtime hours for approval. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Date
            </Label>
             <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                            "w-[240px] justify-start text-left font-normal col-span-3",
                            !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarDays className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                    />
                </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
             <Label htmlFor="project" className="text-right">
              Project
            </Label>
            <Select>
              <SelectTrigger className="w-[180px] col-span-3 w-full">
                <SelectValue placeholder="Select a project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="alpha">Project Alpha</SelectItem>
                <SelectItem value="beta">Beta Redesign</SelectItem>
                <SelectItem value="internal">Internal Ops</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="hours" className="text-right">
              Hours
            </Label>
            <Input id="hours" type="number" defaultValue="2" className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reason" className="text-right">
              Reason
            </Label>
            <Input id="reason" placeholder="Project deadline..." className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Submit Request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
             </div>
        </div>
        <Card>
          <CardHeader className="px-7">
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Recent overtime requests and their current status.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="hidden sm:table-cell">Details</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="text-right">Hours</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="bg-accent/50">
                  <TableCell>
                    <div className="font-medium">Feb 14, 2026</div>
                     <div className="hidden text-sm text-muted-foreground md:inline">
                      Today
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    Urgent client deliverables for Project Alpha
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary" className="text-xs font-normal">
                      Pending
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">4h</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Feb 10, 2026</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    Server maintenance window
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200 font-normal">
                      Approved
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">2h</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell>
                    <div className="font-medium">Feb 05, 2026</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    Quarterly report preparation
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200 font-normal">
                      Approved
                    </Badge>
                  </TableCell>
                   <TableCell className="text-right">3h</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell>
                    <div className="font-medium">Jan 28, 2026</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                     Late team meeting with APAC
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="destructive" className="text-xs font-normal">
                      Rejected
                    </Badge>
                  </TableCell>
                   <TableCell className="text-right">1h</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
