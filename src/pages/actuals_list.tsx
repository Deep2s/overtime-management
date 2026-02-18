import { useState } from "react"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Clock, Download, Upload, Search, Filter, AlertTriangle, ChevronRight } from "lucide-react"
import { RightDrawer } from "@/components/right-drawer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

interface ActualEntry {
  id: number;
  date: string;
  employee: string;
  initials: string;
  project: string;
  dept: string;
  hours: number;
  startTime: string;
  endTime: string;
  forecasted: number;
  usedSoFar: number;
  varianceHrs: number;
  variancePct: string;
  risk: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'Approved' | 'Pending' | 'Draft' | 'Rejected';
  cost: string;
  multiplier: string;
  reason: string;
}

const initialActuals: ActualEntry[] = [
  { id: 1, date: '10 Feb 2026', employee: 'Ramesh Kumar', initials: 'RK', project: 'Project Alpha', dept: 'Engineering', hours: 4, startTime: '18:00', endTime: '22:00', forecasted: 8, usedSoFar: 6, varianceHrs: 2, variancePct: '+100%', risk: 'HIGH', status: 'Approved', cost: '₹3,200', multiplier: '1.5x', reason: 'Deployment delay due to vendor API outage' },
  { id: 2, date: '11 Feb 2026', employee: 'Anita Sharma', initials: 'AS', project: 'Project Alpha', dept: 'Engineering', hours: 3, startTime: '19:00', endTime: '22:00', forecasted: 8, usedSoFar: 5, varianceHrs: 1, variancePct: '+50%', risk: 'MEDIUM', status: 'Pending', cost: '₹2,100', multiplier: '1.5x', reason: 'Critical bug fix before release' },
  { id: 3, date: '12 Feb 2026', employee: 'Manoj Verma', initials: 'MV', project: 'Project Beta', dept: 'Design', hours: 2, startTime: '18:30', endTime: '20:30', forecasted: 8, usedSoFar: 4, varianceHrs: 0, variancePct: '0%', risk: 'LOW', status: 'Approved', cost: '₹1,500', multiplier: '1.5x', reason: 'UI revamp sprint completion' },
  { id: 4, date: '13 Feb 2026', employee: 'Priya Nair', initials: 'PN', project: 'Project Alpha', dept: 'Engineering', hours: 5, startTime: '17:00', endTime: '22:00', forecasted: 8, usedSoFar: 7, varianceHrs: 3, variancePct: '+150%', risk: 'HIGH', status: 'Pending', cost: '₹4,000', multiplier: '1.5x', reason: 'Server migration support' },
  { id: 5, date: '14 Feb 2026', employee: 'Suresh Patel', initials: 'SP', project: 'Internal Ops', dept: 'Operations', hours: 2, startTime: '18:00', endTime: '20:00', forecasted: 6, usedSoFar: 3, varianceHrs: 0, variancePct: '0%', risk: 'LOW', status: 'Draft', cost: '₹1,200', multiplier: '1.5x', reason: 'Monthly audit preparation' },
];

const riskBadge = { HIGH: 'badge-high', MEDIUM: 'badge-medium', LOW: 'badge-low' };
const statusBadge = { Approved: 'badge-approved', Pending: 'badge-pending', Draft: 'badge-draft', Rejected: 'badge-rejected' };
const avatarColors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500'];

export function Actuals() {
  const [actuals, setActuals] = useState<ActualEntry[]>(initialActuals);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<ActualEntry | null>(null);
  const [search, setSearch] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [form, setForm] = useState({
    employee: 'ramesh',
    project: 'alpha',
    date: '2026-02-18',
    startTime: '18:00',
    endTime: '22:00',
    reason: '',
  });

  const openCreate = () => { setSelectedEntry(null); setDrawerOpen(true); };
  const openDetail = (entry: ActualEntry) => { setSelectedEntry(entry); setDrawerOpen(true); };

  const handleSubmit = (asDraft: boolean) => {
    const newEntry: ActualEntry = {
      id: Date.now(),
      date: new Date(form.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      employee: form.employee === 'ramesh' ? 'Ramesh Kumar' : form.employee === 'anita' ? 'Anita Sharma' : form.employee === 'manoj' ? 'Manoj Verma' : 'Priya Nair',
      initials: form.employee === 'ramesh' ? 'RK' : form.employee === 'anita' ? 'AS' : form.employee === 'manoj' ? 'MV' : 'PN',
      project: form.project === 'alpha' ? 'Project Alpha' : form.project === 'beta' ? 'Project Beta' : 'Internal Ops',
      dept: 'Engineering',
      hours: 4,
      startTime: form.startTime,
      endTime: form.endTime,
      forecasted: 8,
      usedSoFar: 6,
      varianceHrs: 2,
      variancePct: '+50%',
      risk: 'MEDIUM',
      status: asDraft ? 'Draft' : 'Pending',
      cost: '₹3,200',
      multiplier: '1.5x',
      reason: form.reason,
    };
    setActuals(prev => [newEntry, ...prev]);
    setDrawerOpen(false);
  };

  const filtered = actuals.filter(a => {
    const matchSearch = a.employee.toLowerCase().includes(search.toLowerCase()) || a.project.toLowerCase().includes(search.toLowerCase());
    const matchRisk = filterRisk === 'all' || a.risk.toLowerCase() === filterRisk;
    const matchStatus = filterStatus === 'all' || a.status.toLowerCase() === filterStatus;
    return matchSearch && matchRisk && matchStatus;
  });

  const totalCost = actuals.reduce((sum, a) => sum + parseInt(a.cost.replace(/[₹,]/g, '')), 0);

  return (
    <Layout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Overtime Actuals</h1>
            <p className="text-sm text-gray-500 mt-0.5">Log and track actual overtime hours by employee and project</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs border-gray-200 text-gray-600 hover:bg-gray-50">
              <Upload className="h-3.5 w-3.5" /> Import
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs border-gray-200 text-gray-600 hover:bg-gray-50">
              <Download className="h-3.5 w-3.5" /> Export
            </Button>
            <Button size="sm" className="gap-1.5 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white" onClick={openCreate}>
              <Clock className="h-3.5 w-3.5" /> Log Overtime
            </Button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Entries', value: actuals.length.toString(), sub: 'This period', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
            { label: 'High Risk', value: actuals.filter(a => a.risk === 'HIGH').length.toString(), sub: 'Need attention', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
            { label: 'Pending Approval', value: actuals.filter(a => a.status === 'Pending').length.toString(), sub: 'Awaiting review', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
            { label: 'Total Cost', value: `₹${(totalCost / 1000).toFixed(1)}K`, sub: 'This period', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
          ].map((item, i) => (
            <div key={i} className={`kpi-card border ${item.border}`}>
              <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
              <div className="text-xs font-medium text-gray-700 mt-0.5">{item.label}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="page-card">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
              <Input placeholder="Search employee, project..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-8 text-xs border-gray-200 bg-gray-50 rounded-lg" />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-3.5 w-3.5 text-gray-400" />
              <Select value={filterRisk} onValueChange={setFilterRisk}>
                <SelectTrigger className="h-8 w-[100px] text-xs border-gray-200 rounded-lg"><SelectValue placeholder="Risk" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Risk</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="h-8 w-[110px] text-xs border-gray-200 rounded-lg"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="ml-auto text-xs text-gray-400">{filtered.length} records</div>
          </div>

          <table className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left pl-5">Employee</th>
                <th className="text-left">Date</th>
                <th className="text-left">Project</th>
                <th className="text-right">Actual Hrs</th>
                <th className="text-right">Forecast</th>
                <th className="text-right">Variance</th>
                <th className="text-left">Risk</th>
                <th className="text-right">Cost</th>
                <th className="text-left">Status</th>
                <th className="text-right pr-5"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, idx) => (
                <tr key={entry.id} className="cursor-pointer" onClick={() => openDetail(entry)}>
                  <td className="pl-5">
                    <div className="flex items-center gap-2.5">
                      <div className={`h-7 w-7 rounded-full ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                        {entry.initials}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800 text-sm">{entry.employee}</div>
                        <div className="text-[10px] text-gray-400">{entry.dept}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-gray-500 text-sm">{entry.date}</td>
                  <td className="text-gray-700 text-sm">{entry.project}</td>
                  <td className="text-right font-semibold text-gray-800">{entry.hours} hrs</td>
                  <td className="text-right text-gray-400">{entry.forecasted} hrs</td>
                  <td className="text-right">
                    <span className={`text-xs font-semibold ${entry.varianceHrs > 0 ? 'text-red-500' : 'text-green-500'}`}>
                      {entry.varianceHrs > 0 ? '+' : ''}{entry.varianceHrs} hrs
                    </span>
                  </td>
                  <td><span className={riskBadge[entry.risk]}>{entry.risk}</span></td>
                  <td className="text-right font-medium text-gray-700">{entry.cost}</td>
                  <td><span className={statusBadge[entry.status]}>{entry.status}</span></td>
                  <td className="text-right pr-5">
                    <ChevronRight className="h-4 w-4 text-gray-300 ml-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer */}
      <RightDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={selectedEntry ? 'Overtime Entry Details' : 'Log Overtime'}
        subtitle={
          selectedEntry ? (
            <div className="flex items-center gap-2">
              <div className={`h-6 w-6 rounded-full ${avatarColors[0]} flex items-center justify-center text-white text-[10px] font-bold`}>
                {selectedEntry.initials}
              </div>
              <span className="text-sm font-medium text-gray-700">{selectedEntry.employee}</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-gray-500">{selectedEntry.date}</span>
              <span className={`ml-auto ${statusBadge[selectedEntry.status]}`}>{selectedEntry.status}</span>
            </div>
          ) : (
            <p className="text-xs text-gray-500">Record actual overtime hours</p>
          )
        }
        footer={
          selectedEntry ? (
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-9 text-sm border-gray-200" onClick={() => setDrawerOpen(false)}>Close</Button>
              {selectedEntry.status === 'Pending' && (
                <Button className="flex-1 h-9 text-sm bg-blue-600 hover:bg-blue-700">Submit for Approval</Button>
              )}
            </div>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-9 text-sm border-gray-200" onClick={() => setDrawerOpen(false)}>Cancel</Button>
              <Button variant="secondary" className="flex-1 h-9 text-sm" onClick={() => handleSubmit(true)}>Save Draft</Button>
              <Button className="flex-1 h-9 text-sm bg-blue-600 hover:bg-blue-700" onClick={() => handleSubmit(false)}>Submit</Button>
            </div>
          )
        }
      >
        {selectedEntry ? (
          <div className="px-6 py-5 space-y-5">
            {/* Basic Info Grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Project', value: selectedEntry.project },
                { label: 'Department', value: selectedEntry.dept },
                { label: 'Start Time', value: selectedEntry.startTime },
                { label: 'End Time', value: selectedEntry.endTime },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm font-semibold text-gray-800 mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>

            <Separator />

            {/* OT Summary */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">OT Summary</h4>
              <div className="space-y-1.5">
                {[
                  { label: 'Calculated OT Hours', value: `${selectedEntry.hours} hrs`, highlight: true },
                  { label: 'Forecasted (Period)', value: `${selectedEntry.forecasted} hrs`, highlight: false },
                  { label: 'Used So Far', value: `${selectedEntry.usedSoFar} hrs`, highlight: false },
                  { label: 'Remaining Forecast', value: `${selectedEntry.forecasted - selectedEntry.usedSoFar} hrs`, highlight: false },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${item.highlight ? 'bg-blue-50' : ''}`}>
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className={`text-sm font-semibold ${item.highlight ? 'text-blue-700' : 'text-gray-700'}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Alert */}
            {selectedEntry.risk === 'HIGH' && (
              <div className="alert-danger">
                <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-red-700">High Risk Variance</div>
                  <div className="text-xs text-red-500 mt-0.5">Variance: +{selectedEntry.varianceHrs} hrs ({selectedEntry.variancePct}) — Exceeds forecast significantly</div>
                </div>
              </div>
            )}

            <Separator />

            {/* Cost */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Cost Details</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider">OT Multiplier</div>
                  <div className="text-lg font-bold text-gray-800 mt-0.5">{selectedEntry.multiplier}</div>
                </div>
                <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                  <div className="text-[10px] text-green-500 uppercase tracking-wider">Estimated Cost</div>
                  <div className="text-lg font-bold text-green-700 mt-0.5">{selectedEntry.cost}</div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Reason */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Reason</h4>
              <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 italic">"{selectedEntry.reason}"</div>
            </div>
          </div>
        ) : (
          <div className="px-6 py-5 space-y-5">
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Employee Details</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">Employee *</Label>
                  <Select value={form.employee} onValueChange={v => setForm(f => ({ ...f, employee: v }))}>
                    <SelectTrigger className="h-9 text-sm border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ramesh">Ramesh Kumar</SelectItem>
                      <SelectItem value="anita">Anita Sharma</SelectItem>
                      <SelectItem value="manoj">Manoj Verma</SelectItem>
                      <SelectItem value="priya">Priya Nair</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">Project *</Label>
                  <Select value={form.project} onValueChange={v => setForm(f => ({ ...f, project: v }))}>
                    <SelectTrigger className="h-9 text-sm border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alpha">Project Alpha</SelectItem>
                      <SelectItem value="beta">Project Beta</SelectItem>
                      <SelectItem value="internal">Internal Ops</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5 col-span-2">
                  <Label className="text-xs font-medium text-gray-600">Date *</Label>
                  <Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="h-9 text-sm border-gray-200" />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Time Details</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">Start Time *</Label>
                  <Input type="time" value={form.startTime} onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))} className="h-9 text-sm border-gray-200" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">End Time *</Label>
                  <Input type="time" value={form.endTime} onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))} className="h-9 text-sm border-gray-200" />
                </div>
              </div>
              <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
                <span className="text-sm text-blue-700">Calculated OT Hours</span>
                <span className="text-lg font-bold text-blue-800">4 hrs</span>
              </div>
            </div>

            <Separator />

            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Forecast Context</h4>
              {[
                { label: 'Forecasted (Period)', value: '8 hrs' },
                { label: 'Used So Far', value: '6 hrs' },
                { label: 'Remaining', value: '2 hrs' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-500">{item.label}</span>
                  <span className="font-semibold text-gray-700">{item.value}</span>
                </div>
              ))}
              <Separator className="my-2" />
              <div className="flex justify-between text-sm">
                <span className="text-red-600 font-medium">Variance if Submit</span>
                <span className="font-bold text-red-600">+2 hrs (HIGH RISK)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 uppercase tracking-wider">OT Multiplier</div>
                <div className="text-lg font-bold text-gray-800 mt-0.5">1.5x</div>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                <div className="text-[10px] text-green-500 uppercase tracking-wider">Estimated Cost</div>
                <div className="text-lg font-bold text-green-700 mt-0.5">₹3,200</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-600">Reason *</Label>
              <Textarea value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="Describe the reason for overtime..." className="text-sm resize-none border-gray-200" rows={3} />
            </div>
          </div>
        )}
      </RightDrawer>
    </Layout>
  );
}
