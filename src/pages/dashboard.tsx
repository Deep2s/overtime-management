import { Layout } from "@/components/layout"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle } from "lucide-react"
import { 
    LineChart, Line, 
    BarChart, Bar, 
    PieChart, Pie, Cell, 
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts"

const weeklyTrendData = [
  { week: 'Week 1', actual: 135, forecast: 140 },
  { week: 'Week 2', actual: 155, forecast: 140 },
  { week: 'Week 3', actual: 175, forecast: 140 },
];

const departmentData = [
  { name: 'Eng', value: 350, fill: '#93C5FD' },
  { name: 'Design', value: 200, fill: '#C4B5FD' },
  { name: 'Mktg', value: 150, fill: '#86EFAC' },
  { name: 'Ops', value: 100, fill: '#FCA5A5' },
  { name: 'Sales', value: 80, fill: '#FDBA74' },
  { name: 'HR', value: 50, fill: '#D1D5DB' },
];

const statusData = [
  { name: 'Approved', value: 65, color: '#10B981' },
  { name: 'Pending', value: 25, color: '#F59E0B' },
  { name: 'Rejected', value: 10, color: '#EF4444' },
];

const riskMatrixData = [
    { name: 'Project A', variance: '+14%', risk: 'HIGH', riskColor: 'text-red-600 bg-red-100' },
    { name: 'Project B', variance: '+6%', risk: 'MEDIUM', riskColor: 'text-orange-600 bg-orange-100' },
    { name: 'Internal', variance: '+2%', risk: 'LOW', riskColor: 'text-green-600 bg-green-100' },
]

export function Dashboard() {
  return (
    <Layout className="px-4 sm:px-6 pt-0 md:pt-0 pb-4 sm:pb-4 md:gap-4">
      <div className="grid auto-rows-max items-start gap-2 md:gap-4 lg:col-span-2">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-2 mb-2">
             <Select defaultValue="alpha">
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alpha">Project Alpha</SelectItem>
                  <SelectItem value="beta">Project Beta</SelectItem>
                  <SelectItem value="internal">Internal Ops</SelectItem>
                </SelectContent>
             </Select>

             <Select defaultValue="current">
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current">01-15 Feb 2026</SelectItem>
                  <SelectItem value="last">16-31 Jan 2026</SelectItem>
                </SelectContent>
             </Select>

             <Select defaultValue="engineering">
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Team" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                </SelectContent>
             </Select>

             <Select defaultValue="all">
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
             </Select>
        </div>

        {/* KPI Summary */}
        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
          <div className="rounded-2xl p-4 bg-blue-500 flex flex-col justify-center shadow-md">
             <div className="text-sm font-medium text-blue-100 mb-2">Forecast Hrs</div>
             <div className="flex items-baseline gap-2">
                 <div className="text-3xl font-bold text-white">420</div>
                 <div className="text-sm text-blue-100 font-medium">hrs</div>
             </div>
          </div>
          
          <div className="rounded-2xl p-4 bg-purple-500 flex flex-col justify-center shadow-md">
             <div className="text-sm font-medium text-purple-100 mb-2">Actual Hrs</div>
             <div className="flex items-baseline gap-2">
                 <div className="text-3xl font-bold text-white">465</div>
                 <div className="text-sm text-purple-100 font-medium">hrs</div>
             </div>
          </div>

          <div className="rounded-2xl p-4 bg-orange-500 flex flex-col justify-center shadow-md">
             <div className="text-sm font-medium text-orange-100 mb-2">Variance</div>
             <div className="flex items-baseline gap-2">
                 <div className="text-3xl font-bold text-white">+45</div>
                 <div className="text-sm text-orange-100 font-medium">hrs <span className="text-xs ml-1">(+11%)</span></div>
             </div>
          </div>

          <div className="rounded-2xl p-4 bg-red-500 flex flex-col justify-center shadow-md">
             <div className="text-sm font-medium text-red-100 mb-2">Risk Level</div>
             <div className="flex items-baseline gap-2">
                 <div className="text-3xl font-bold text-white">HIGH</div>
                 <div className="text-sm text-red-100 font-medium flex items-center gap-1">
                    <AlertTriangle className="h-4 w-4" />
                 </div>
             </div>
          </div>
        </div>

        <div className="grid gap-2 md:gap-4 lg:grid-cols-3">
             {/* Line Chart - Forecast vs Actual (Weekly View) */}
            <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm p-4">
                <div className="flex items-center justify-between mb-6">
                    <div className="space-y-1">
                        <h3 className="text-lg leading-none tracking-tight">Forecast vs Actual (Weekly View)</h3>
                        <p className="text-sm text-muted-foreground">Weekly comparison</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                             <span className="h-3 w-3 rounded-full bg-blue-500 shadow-sm"></span> <span className="font-medium text-blue-600">Forecast</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full bg-purple-600 shadow-sm"></span> <span className="font-medium text-purple-600">Actual</span>
                        </div>
                    </div>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={weeklyTrendData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                            <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                cursor={{ stroke: '#F1F5F9', strokeWidth: 2 }}
                            />
                            <Line type="monotone" dataKey="actual" stroke="#1E293B" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="forecast" stroke="#93C5FD" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* List Widget - Risk Matrix */}
            <div className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm p-4">
                <h3 className="text-lg leading-none tracking-tight mb-6">Risk Matrix (By Project)</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left font-medium text-muted-foreground pb-2 pl-1">Project</th>
                                <th className="text-left font-medium text-muted-foreground pb-2">Variance %</th>
                                <th className="text-right font-medium text-muted-foreground pb-2 pr-1">Risk Level</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {riskMatrixData.map((project, i) => (
                                <tr key={i} className="group hover:bg-slate-50/50">
                                    <td className="py-3 pl-1 font-medium text-slate-700">{project.name}</td>
                                    <td className="py-3 text-slate-600">{project.variance}</td>
                                    <td className="py-3 pr-1 text-right">
                                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ring-slate-500/10 ${project.riskColor}`}>
                                            {project.risk}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div className="grid gap-2 md:gap-4 lg:grid-cols-2">
            {/* Bar Chart - By Department */}
             <div className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm p-4">
                 <h3 className="text-lg leading-none tracking-tight mb-6">Overtime by Department</h3>
                 <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={departmentData} barSize={32}>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                            <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                                {departmentData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                 </div>
            </div>

            {/* Pie Chart - Status Distribution */}
             <div className="rounded-2xl border border-slate-100 bg-card text-card-foreground shadow-sm p-4">
                 <h3 className="text-lg leading-none tracking-tight mb-6">Status Distribution</h3>
                 <div className="flex items-center justify-center h-[300px]">
                    <div className="w-[60%] h-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="w-[40%] space-y-3">
                        {statusData.map((entry, i) => (
                             <div key={i} className="flex items-center gap-2 text-sm">
                                <span className="h-3 w-3 rounded-full" style={{backgroundColor: entry.color}}></span>
                                <span className="text-slate-600">{entry.name}</span>
                                <span className="ml-auto font-medium">{entry.value}%</span>
                             </div>
                        ))}
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}
