import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, FileDown } from "lucide-react"

export function Admin() {
  return (
    <Layout className="px-4 sm:px-6 pt-0 md:pt-0 pb-4 md:gap-4">
      <Card className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm">
        <div className="p-4 border-b">
            <h3 className="text-lg leading-none tracking-tight">OT POLICY & EXPORT</h3>
        </div>
        <CardContent className="p-4">
          <Tabs defaultValue="policies" className="space-y-4">
            <TabsList>
                <TabsTrigger value="policies">Policies</TabsTrigger>
                <TabsTrigger value="exports">Exports</TabsTrigger>
            </TabsList>
            <TabsContent value="policies" className="space-y-4 pt-2">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="pl-4">Resource Type</TableHead>
                            <TableHead>Max OT / 15 Days</TableHead>
                            <TableHead>Rate</TableHead>
                            <TableHead>Approval Flow</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow className="border-0">
                            <TableCell className="pl-4">Full-time</TableCell>
                            <TableCell>40 hrs</TableCell>
                            <TableCell>1.5x</TableCell>
                            <TableCell>LM → PM</TableCell>
                        </TableRow>
                        <TableRow className="border-0">
                            <TableCell className="pl-4">Part-time</TableCell>
                            <TableCell>20 hrs</TableCell>
                            <TableCell>1.25x</TableCell>
                            <TableCell>LM</TableCell>
                        </TableRow>
                        <TableRow className="border-0">
                            <TableCell className="pl-4">Contractor</TableCell>
                            <TableCell>60 hrs</TableCell>
                            <TableCell>2.0x</TableCell>
                            <TableCell>LM → PM</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TabsContent>
            <TabsContent value="exports" className="space-y-6 pt-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 px-2">
                    <div className="space-y-1">
                        <span className="text-sm text-muted-foreground">Period</span>
                        <div className="text-2xl font-semibold tracking-tight">Feb 2026</div>
                    </div>
                    <div className="space-y-1">
                        <span className="text-sm text-muted-foreground">Approved Records</span>
                        <div className="text-2xl font-semibold tracking-tight">126</div>
                    </div>
                    <div className="space-y-1">
                        <span className="text-sm text-muted-foreground">Total OT Hours</span>
                        <div className="text-2xl font-semibold tracking-tight">1,240</div>
                    </div>
                    <div className="space-y-1">
                         <span className="text-sm text-muted-foreground">Total Cost</span>
                        <div className="text-2xl font-semibold tracking-tight">₹18,40,000</div>
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 px-2">
                    <Button className="w-full sm:w-auto gap-2 bg-slate-900 hover:bg-slate-800">
                        <Download className="h-4 w-4" /> Export to Payroll
                    </Button>
                    <Button variant="outline" className="w-full sm:w-auto gap-2">
                        <FileDown className="h-4 w-4" /> Download Excel
                    </Button>
                </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </Layout>
  )
}
