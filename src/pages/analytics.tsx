import { Layout } from "@/components/layout"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area
} from "recharts"

const trendData = [
  { period: 'Oct-1', forecast: 320, actual: 340, cost: 51000 },
  { period: 'Oct-2', forecast: 350, actual: 380, cost: 57000 },
  { period: 'Nov-1', forecast: 360, actual: 370, cost: 55500 },
  { period: 'Nov-2', forecast: 370, actual: 400, cost: 60000 },
  { period: 'Dec-1', forecast: 380, actual: 390, cost: 58500 },
  { period: 'Dec-2', forecast: 390, actual: 420, cost: 63000 },
  { period: 'Jan-1', forecast: 380, actual: 410, cost: 61500 },
  { period: 'Jan-2', forecast: 395, actual: 430, cost: 64500 },
  { period: 'Feb-1', forecast: 420, actual: 465, cost: 69750 },
];

const deptData = [
  { name: 'Engineering', forecast: 180, actual: 210, cost: 31500 },
  { name: 'Design', forecast: 80, actual: 90, cost: 13500 },
  { name: 'Operations', forecast: 100, actual: 105, cost: 15750 },
  { name: 'Marketing', forecast: 60, actual: 60, cost: 9000 },
];

const statusData = [
  { name: 'Approved', value: 65, color: '#22C55E' },
  { name: 'Pending', value: 25, color: '#F59E0B' },
  { name: 'Rejected', value: 10, color: '#EF4444' },
];

const employeeData = [
  { name: 'Ramesh Kumar', hours: 24, cost: '₹19,200', risk: 'HIGH', project: 'Project Alpha' },
  { name: 'Priya Nair', hours: 20, cost: '₹16,000', risk: 'HIGH', project: 'Project Alpha' },
  { name: 'Anita Sharma', hours: 15, cost: '₹12,000', risk: 'MEDIUM', project: 'Project Alpha' },
  { name: 'Manoj Verma', hours: 8, cost: '₹6,400', risk: 'LOW', project: 'Project Beta' },
  { name: 'Suresh Patel', hours: 6, cost: '₹4,800', risk: 'LOW', project: 'Internal Ops' },
];

const riskBadge = { HIGH: 'badge-high', MEDIUM: 'badge-medium', LOW: 'badge-low' };

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-lg p-2.5 shadow-lg text-xs">
        <p className="font-semibold text-gray-700 mb-1.5">{label}</p>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-gray-500">{p.name}:</span>
            <span className="font-semibold text-gray-800">{typeof p.value === 'number' && p.name === 'cost' ? `₹${p.value.toLocaleString('en-IN')}` : `${p.value} hrs`}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function Analytics() {
  const [period, setPeriod] = useState('all');
  const [dept, setDept] = useState('all');

  return (
    <Layout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Analytics</h1>
            <p className="text-sm text-gray-500 mt-0.5">Overtime trends, cost analysis, and workforce insights</p>
          </div>
          <div className="flex gap-2">
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="h-8 w-[140px] text-xs bg-white border-gray-200 rounded-lg">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Periods</SelectItem>
                <SelectItem value="q4">Q4 2025</SelectItem>
                <SelectItem value="q1">Q1 2026</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dept} onValueChange={setDept}>
              <SelectTrigger className="h-8 w-[130px] text-xs bg-white border-gray-200 rounded-lg">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Depts</SelectItem>
                <SelectItem value="eng">Engineering</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="ops">Operations</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Total OT Hours', value: '3,615', sub: 'Last 9 periods', color: 'text-blue-600', border: 'border-blue-100' },
            { label: 'Avg Variance', value: '+9.8%', sub: 'vs forecast', color: 'text-red-600', border: 'border-red-100' },
            { label: 'Total OT Cost', value: '₹5.79L', sub: 'Last 9 periods', color: 'text-purple-600', border: 'border-purple-100' },
            { label: 'Approval Rate', value: '65%', sub: 'Of all requests', color: 'text-green-600', border: 'border-green-100' },
          ].map((item, i) => (
            <div key={i} className={`kpi-card border ${item.border}`}>
              <div className={`text-2xl font-bold ${item.color}`}>{item.value}</div>
              <div className="text-xs font-medium text-gray-700 mt-0.5">{item.label}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-gray-800 text-sm">Forecast vs Actual Trend (9 Periods)</h3>
              <p className="text-xs text-gray-400 mt-0.5">Oct 2025 – Feb 2026</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-400" /><span className="text-gray-500">Forecast</span></div>
              <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-600" /><span className="text-gray-500">Actual</span></div>
            </div>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#93C5FD" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#93C5FD" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="forecast" stroke="#93C5FD" strokeWidth={2} fill="url(#forecastGrad)" name="Forecast" dot={false} />
                <Area type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2} fill="url(#actualGrad)" name="Actual" dot={{ r: 3, fill: '#3B82F6', strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Bar Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
            <div className="mb-4">
              <h3 className="font-semibold text-gray-800 text-sm">OT by Department</h3>
              <p className="text-xs text-gray-400 mt-0.5">Forecast vs Actual · Current Period</p>
            </div>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData} barSize={14} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #F3F4F6', fontSize: '11px' }} />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                  <Bar dataKey="forecast" fill="#BFDBFE" radius={[3, 3, 0, 0]} name="Forecast" />
                  <Bar dataKey="actual" fill="#3B82F6" radius={[3, 3, 0, 0]} name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status Pie */}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="mb-4">
              <h3 className="font-semibold text-gray-800 text-sm">Status Distribution</h3>
              <p className="text-xs text-gray-400 mt-0.5">All requests this period</p>
            </div>
            <div className="flex justify-center">
              <div className="w-[160px] h-[160px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={statusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #F3F4F6', fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="space-y-2 mt-3">
              {statusData.map((entry, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                  <span className="text-xs text-gray-500 flex-1">{entry.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${entry.value}%`, backgroundColor: entry.color }} />
                    </div>
                    <span className="text-xs font-bold text-gray-700 w-8 text-right">{entry.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Employees */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 text-sm">Top OT Employees</h3>
            <p className="text-xs text-gray-400 mt-0.5">Ranked by total overtime hours this period</p>
          </div>
          <table className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left pl-0">#</th>
                <th className="text-left">Employee</th>
                <th className="text-left">Project</th>
                <th className="text-right">OT Hours</th>
                <th className="text-right">Cost</th>
                <th className="text-left">Risk</th>
                <th className="text-left pr-0">Usage Bar</th>
              </tr>
            </thead>
            <tbody>
              {employeeData.map((emp, i) => (
                <tr key={i}>
                  <td className="pl-0 text-gray-400 font-medium">{i + 1}</td>
                  <td className="font-medium text-gray-800">{emp.name}</td>
                  <td className="text-gray-500">{emp.project}</td>
                  <td className="text-right font-semibold text-gray-800">{emp.hours} hrs</td>
                  <td className="text-right text-gray-600">{emp.cost}</td>
                  <td><span className={(riskBadge as any)[emp.risk]}>{emp.risk}</span></td>
                  <td className="pr-0">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${emp.risk === 'HIGH' ? 'bg-red-400' : emp.risk === 'MEDIUM' ? 'bg-amber-400' : 'bg-green-400'}`}
                          style={{ width: `${(emp.hours / 24) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-gray-400 w-8 text-right">{Math.round((emp.hours / 24) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
