import { useState } from "react"
import { Layout } from "@/components/layout"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import {
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts"

const trendData = [
  { period: 'Jan-1', forecast: 320, actual: 380 },
  { period: 'Jan-2', forecast: 340, actual: 290 },
  { period: 'Feb-1', forecast: 290, actual: 340 },
  { period: 'Feb-2', forecast: 380, actual: 420 },
  { period: 'Mar-1', forecast: 420, actual: 465 },
  { period: 'Mar-2', forecast: 400, actual: 390 },
  { period: 'Apr-1', forecast: 430, actual: 410 },
];

const deptData = [
  { name: 'Engineering', forecast: 180, actual: 210 },
  { name: 'Design', forecast: 80, actual: 90 },
  { name: 'Operations', forecast: 100, actual: 105 },
  { name: 'Marketing', forecast: 60, actual: 60 },
];

const statusData = [
  { name: 'Approved', value: 65, color: '#22C55E' },
  { name: 'Pending', value: 25, color: '#F59E0B' },
  { name: 'Rejected', value: 10, color: '#EF4444' },
];

const riskItems = [
  { project: 'Project Alpha', dept: 'Engineering', variance: '+14%', risk: 'HIGH', hours: 120 },
  { project: 'Project Beta', dept: 'Engineering', variance: '+6%', risk: 'MEDIUM', hours: 90 },
  { project: 'Internal Ops', dept: 'Operations', variance: '+2%', risk: 'LOW', hours: 60 },
  { project: 'Project Alpha', dept: 'Operations', variance: '+8%', risk: 'MEDIUM', hours: 75 },
];

const kpis = [
  { label: 'Forecast Hours', value: '420', unit: 'hrs', change: '+11.01%', changeType: 'up', bg: 'bg-[#EBF4FF]' },
  { label: 'Actual Hours', value: '465', unit: 'hrs', change: '-0.03%', changeType: 'down', bg: 'bg-[#EEF0F4]' },
  { label: 'Total OT Cost', value: '₹18.4L', unit: '', change: '+15.03%', changeType: 'up', bg: 'bg-[#EBF4FF]' },
  { label: 'High Risk Items', value: '3', unit: '', change: '+6.08%', changeType: 'up', bg: 'bg-[#EEF0F4]' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-lg p-2.5 shadow-lg text-xs">
        <p className="font-semibold text-gray-700 mb-1.5">{label}</p>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-gray-500">{p.name}:</span>
            <span className="font-semibold text-gray-800">{p.value} hrs</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};


export function Dashboard() {
  const [project, setProject] = useState('all');
  const [period, setPeriod] = useState('feb1');
  const [dept, setDept] = useState('all');

  return (
    <Layout>
      <div className="space-y-5">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">Overtime control overview · 01–15 Feb 2026</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={project} onValueChange={setProject}>
              <SelectTrigger className="h-8 w-[130px] text-xs bg-white border-gray-200 rounded-lg">
                <SelectValue placeholder="Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="alpha">Project Alpha</SelectItem>
                <SelectItem value="beta">Project Beta</SelectItem>
                <SelectItem value="internal">Internal Ops</SelectItem>
              </SelectContent>
            </Select>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="h-8 w-[140px] text-xs bg-white border-gray-200 rounded-lg">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="feb1">01–15 Feb 2026</SelectItem>
                <SelectItem value="jan2">16–31 Jan 2026</SelectItem>
                <SelectItem value="jan1">01–15 Jan 2026</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dept} onValueChange={setDept}>
              <SelectTrigger className="h-8 w-[120px] text-xs bg-white border-gray-200 rounded-lg">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Depts</SelectItem>
                <SelectItem value="eng">Engineering</SelectItem>
                <SelectItem value="ops">Operations</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {kpis.map((kpi, i) => (
            <div key={i} className={`rounded-2xl px-5 py-4 ${kpi.bg}`}>
              <div className="text-sm text-gray-500 mb-3">{kpi.label}</div>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-900">
                  {kpi.value}{kpi.unit ? <span className="text-base font-semibold text-gray-500 ml-1">{kpi.unit}</span> : null}
                </span>
                {kpi.change && (
                  <span className={`flex items-center gap-1 text-xs font-semibold ${
                    kpi.changeType === 'up' ? 'text-green-600' : 'text-red-500'
                  }`}>
                    {kpi.changeType === 'up'
                      ? <TrendingUp className="h-3.5 w-3.5" />
                      : <TrendingDown className="h-3.5 w-3.5" />
                    }
                    {kpi.change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row 1: Area Chart + Watchlist */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Area / Line Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5">
            {/* Tab-style header */}
            <div className="flex items-center gap-1 mb-5">
              {['Forecast vs Actual', 'By Department', 'Risk Status'].map((tab, i) => (
                <button
                  key={tab}
                  className={`text-sm font-semibold px-1 mr-3 pb-0.5 transition-colors ${
                    i === 0
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
              <span className="mx-2 text-gray-200">|</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500 ml-1">
                <span className="h-2 w-2 rounded-full bg-gray-800 inline-block" /> This period
              </span>
              <span className="flex items-center gap-1.5 text-xs text-gray-400 ml-3">
                <span className="h-2 w-2 rounded-full bg-blue-300 inline-block" /> Last period
              </span>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1F2937" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#1F2937" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradForecast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#93C5FD" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#93C5FD" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="actual" stroke="#1F2937" strokeWidth={2} fill="url(#gradActual)" dot={false} activeDot={{ r: 4 }} name="Actual" />
                  <Area type="monotone" dataKey="forecast" stroke="#93C5FD" strokeWidth={1.5} strokeDasharray="5 4" fill="url(#gradForecast)" dot={false} activeDot={{ r: 4 }} name="Forecast" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Watchlist */}
          <div className="bg-white rounded-2xl p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Project Watchlist</h3>
            <div className="space-y-3">
              {riskItems.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-700 truncate">{item.project}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{item.dept} · {item.hours} hrs</div>
                  </div>
                  {/* Dashed progress bar */}
                  <div className="flex items-center gap-1 mx-3">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span
                        key={j}
                        className={`h-0.5 w-4 rounded-full ${
                          item.risk === 'HIGH' && j < 4 ? 'bg-gray-800' :
                          item.risk === 'MEDIUM' && j < 3 ? 'bg-gray-500' :
                          j < 2 ? 'bg-gray-400' : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className={`text-xs font-bold ${
                    item.variance.startsWith('+') ? 'text-red-500' : 'text-green-500'
                  }`}>{item.variance}</span>
                </div>
              ))}
            </div>
            <Link to="/ot/analytics">
              <Button variant="ghost" className="w-full mt-4 h-8 text-xs text-blue-600 hover:bg-blue-50 gap-1">
                Full Analytics <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Charts Row 2: Bar Chart + Donut */}
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Bar Chart — OT by Dept */}
          <div className="bg-white rounded-2xl p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Overtime by Department</h3>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData} barSize={18} barGap={4} margin={{ top: 0, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                  <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', fontSize: '11px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }} />
                  <Bar dataKey="forecast" radius={[4, 4, 0, 0]} name="Forecast">
                    {deptData.map((_, i) => (
                      <Cell key={i} fill={['#C4B5FD', '#86EFAC', '#1F2937', '#93C5FD'][i % 4]} />
                    ))}
                  </Bar>
                  <Bar dataKey="actual" radius={[4, 4, 0, 0]} name="Actual">
                    {deptData.map((_, i) => (
                      <Cell key={i} fill={['#A78BFA', '#4ADE80', '#374151', '#60A5FA'][i % 4]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut Chart — Status Distribution */}
          <div className="bg-white rounded-2xl p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Approval Status</h3>
            <div className="flex items-center gap-6">
              <div className="w-[160px] h-[160px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%" cy="50%"
                      innerRadius={48} outerRadius={72}
                      paddingAngle={3}
                      dataKey="value"
                      startAngle={90} endAngle={-270}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {statusData.map((entry, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                      <span className="text-sm text-gray-600">{entry.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
