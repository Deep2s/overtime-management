import { useState } from "react"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { PlusCircle, Upload, Copy, Search, Filter, Info, ChevronRight } from "lucide-react"
import { RightDrawer } from "@/components/right-drawer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

interface Forecast {
  id: number;
  project: string;
  dept: string;
  period: string;
  resourceType: string;
  forecastHrs: number;
  approvedHrs: number;
  variancePct: string;
  estimatedCost: string;
  status: 'Locked' | 'Open' | 'Draft' | 'Pending';
  justification: string;
}

const initialForecasts: Forecast[] = [
  { id: 1, project: 'Project Alpha', dept: 'Engineering', period: '01–15 Feb 2026', resourceType: 'Full-time', forecastHrs: 120, approvedHrs: 120, variancePct: '+14%', estimatedCost: '₹18,000', status: 'Locked', justification: 'Major deployment milestone requiring extended coordination.' },
  { id: 2, project: 'Project Alpha', dept: 'Engineering', period: '01–15 Feb 2026', resourceType: 'Contractor', forecastHrs: 80, approvedHrs: 80, variancePct: '+9%', estimatedCost: '₹24,000', status: 'Locked', justification: 'Contractor support for deployment activities.' },
  { id: 3, project: 'Project Beta', dept: 'Design', period: '01–15 Feb 2026', resourceType: 'Full-time', forecastHrs: 100, approvedHrs: 90, variancePct: '+5%', estimatedCost: '₹15,000', status: 'Open', justification: 'UI revamp sprint requiring additional design hours.' },
  { id: 4, project: 'Internal Ops', dept: 'Operations', period: '01–15 Feb 2026', resourceType: 'Support', forecastHrs: 60, approvedHrs: 0, variancePct: '—', estimatedCost: '₹9,000', status: 'Draft', justification: 'Quarterly audit support.' },
];

const statusBadge: Record<string, string> = {
  Locked: 'badge-locked',
  Open: 'badge-open',
  Draft: 'badge-draft',
  Pending: 'badge-pending',
};

export function Forecast() {
  const [forecasts, setForecasts] = useState<Forecast[]>(initialForecasts);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Forecast | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [form, setForm] = useState({
    project: 'alpha',
    dept: 'eng',
    resourceType: 'fte',
    period: 'feb1',
    forecastHrs: '120',
    justification: '',
  });

  const openCreate = () => {
    setEditTarget(null);
    setForm({ project: 'alpha', dept: 'eng', resourceType: 'fte', period: 'feb1', forecastHrs: '120', justification: '' });
    setDrawerOpen(true);
  };

  const openEdit = (f: Forecast) => {
    setEditTarget(f);
    setForm({
      project: f.project.toLowerCase().replace(' ', ''),
      dept: f.dept.toLowerCase().slice(0, 3),
      resourceType: f.resourceType === 'Full-time' ? 'fte' : f.resourceType.toLowerCase(),
      period: 'feb1',
      forecastHrs: f.forecastHrs.toString(),
      justification: f.justification,
    });
    setDrawerOpen(true);
  };

  const handleSubmit = (asDraft: boolean) => {
    if (editTarget) {
      setForecasts(prev => prev.map(f => f.id === editTarget.id ? {
        ...f,
        forecastHrs: parseInt(form.forecastHrs),
        justification: form.justification,
        status: asDraft ? 'Draft' : 'Pending',
      } : f));
    } else {
      const newForecast: Forecast = {
        id: Date.now(),
        project: form.project === 'alpha' ? 'Project Alpha' : form.project === 'beta' ? 'Project Beta' : 'Internal Ops',
        dept: form.dept === 'eng' ? 'Engineering' : form.dept === 'design' ? 'Design' : 'Operations',
        period: '01–15 Feb 2026',
        resourceType: form.resourceType === 'fte' ? 'Full-time' : form.resourceType === 'contractor' ? 'Contractor' : 'Support',
        forecastHrs: parseInt(form.forecastHrs),
        approvedHrs: 0,
        variancePct: '—',
        estimatedCost: `₹${(parseInt(form.forecastHrs) * 150).toLocaleString('en-IN')}`,
        status: asDraft ? 'Draft' : 'Pending',
        justification: form.justification,
      };
      setForecasts(prev => [...prev, newForecast]);
    }
    setDrawerOpen(false);
  };

  const handleDelete = (id: number) => {
    setForecasts(prev => prev.filter(f => f.id !== id));
    setDrawerOpen(false);
  };

  const filtered = forecasts.filter(f => {
    const matchSearch = f.project.toLowerCase().includes(search.toLowerCase()) || f.dept.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || f.status.toLowerCase() === filterStatus;
    return matchSearch && matchStatus;
  });

  const estimatedCost = parseInt(form.forecastHrs || '0') * 150;
  const allowedOT = 40;
  const alreadyForecasted = 110;

  return (
    <Layout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Overtime Forecasts</h1>
            <p className="text-sm text-gray-500 mt-0.5">Plan and manage overtime requirements by project and period</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs border-gray-200 text-gray-600 hover:bg-gray-50">
              <Copy className="h-3.5 w-3.5" /> Copy Previous
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs border-gray-200 text-gray-600 hover:bg-gray-50">
              <Upload className="h-3.5 w-3.5" /> Bulk Upload
            </Button>
            <Button size="sm" className="gap-1.5 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white" onClick={openCreate}>
              <PlusCircle className="h-3.5 w-3.5" /> New Forecast
            </Button>
          </div>
        </div>

        {/* Table Card */}
        <div className="page-card">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
              <Input placeholder="Search project, department..." value={search} onChange={e => setSearch(e.target.value)} className="pl-8 h-8 text-xs border-gray-200 bg-gray-50 rounded-lg" />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-3.5 w-3.5 text-gray-400" />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="h-8 w-[120px] text-xs border-gray-200 rounded-lg">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="locked">Locked</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="ml-auto text-xs text-gray-400">{filtered.length} records</div>
          </div>

          <table className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left pl-5">Project</th>
                <th className="text-left">Department</th>
                <th className="text-left">Period</th>
                <th className="text-left">Resource</th>
                <th className="text-right">Forecast</th>
                <th className="text-right">Approved</th>
                <th className="text-right">Variance</th>
                <th className="text-right">Est. Cost</th>
                <th className="text-left">Status</th>
                <th className="text-right pr-5">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => (
                <tr key={f.id} className="cursor-pointer" onClick={() => openEdit(f)}>
                  <td className="pl-5 font-medium text-gray-800">{f.project}</td>
                  <td className="text-gray-500">{f.dept}</td>
                  <td className="text-gray-500">{f.period}</td>
                  <td>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{f.resourceType}</span>
                  </td>
                  <td className="text-right font-semibold text-gray-800">{f.forecastHrs} hrs</td>
                  <td className="text-right text-gray-500">{f.approvedHrs > 0 ? `${f.approvedHrs} hrs` : '—'}</td>
                  <td className="text-right">
                    {f.variancePct !== '—' ? (
                      <span className={`text-xs font-semibold ${f.variancePct.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>{f.variancePct}</span>
                    ) : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="text-right text-gray-600">{f.estimatedCost}</td>
                  <td><span className={statusBadge[f.status]}>{f.status}</span></td>
                  <td className="text-right pr-5" onClick={e => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-blue-600 hover:bg-blue-50 gap-0.5" onClick={() => openEdit(f)}>
                      Edit <ChevronRight className="h-3 w-3" />
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="text-center py-12 text-gray-400">
                    <Search className="h-6 w-6 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No forecasts found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer */}
      <RightDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editTarget ? 'Edit Forecast' : 'Create Forecast'}
        subtitle={<p className="text-xs text-gray-500">{editTarget ? `${editTarget.project} · ${editTarget.period}` : 'Plan overtime for the upcoming period'}</p>}
        footer={
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 h-9 text-sm border-gray-200" onClick={() => setDrawerOpen(false)}>Cancel</Button>
            <Button variant="secondary" className="flex-1 h-9 text-sm" onClick={() => handleSubmit(true)}>Save Draft</Button>
            <Button className="flex-1 h-9 text-sm bg-blue-600 hover:bg-blue-700" onClick={() => handleSubmit(false)}>Submit for Approval</Button>
          </div>
        }
      >

          <div className="px-6 py-5 space-y-6">
            {/* Project Details */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Project Details</h4>
              <div className="grid grid-cols-2 gap-3">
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
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">Department *</Label>
                  <Select value={form.dept} onValueChange={v => setForm(f => ({ ...f, dept: v }))}>
                    <SelectTrigger className="h-9 text-sm border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="eng">Engineering</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="ops">Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">Resource Type *</Label>
                  <Select value={form.resourceType} onValueChange={v => setForm(f => ({ ...f, resourceType: v }))}>
                    <SelectTrigger className="h-9 text-sm border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fte">Full-time Employee</SelectItem>
                      <SelectItem value="contractor">Contractor</SelectItem>
                      <SelectItem value="support">Support</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-600">Period *</Label>
                  <Select value={form.period} onValueChange={v => setForm(f => ({ ...f, period: v }))}>
                    <SelectTrigger className="h-9 text-sm border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="feb1">01–15 Feb 2026</SelectItem>
                      <SelectItem value="feb2">16–28 Feb 2026</SelectItem>
                      <SelectItem value="mar1">01–15 Mar 2026</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Capacity Overview */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Capacity Overview</h4>
                <Info className="h-3 w-3 text-gray-300" />
              </div>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2.5">
                {[
                  { label: 'Capacity (15 days)', value: '160 hrs', color: 'text-gray-700' },
                  { label: 'Allowed OT (Policy)', value: `${allowedOT} hrs`, color: 'text-blue-600' },
                  { label: 'Already Forecasted', value: `${alreadyForecasted} hrs`, color: 'text-amber-600' },
                  { label: 'Remaining Allowed', value: `${allowedOT - (alreadyForecasted - allowedOT)} hrs`, color: 'text-green-600' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{item.label}</span>
                    <span className={`font-semibold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
                <div className="pt-1">
                  <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                    <span>OT Usage</span>
                    <span>{Math.round(alreadyForecasted / allowedOT * 100)}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(alreadyForecasted / allowedOT * 100, 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Forecast Input */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Forecast Details</h4>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Forecasted OT Hours *</Label>
                <Input
                  type="number"
                  value={form.forecastHrs}
                  onChange={e => setForm(f => ({ ...f, forecastHrs: e.target.value }))}
                  className="h-9 text-sm border-gray-200"
                  placeholder="Enter hours"
                />
              </div>
              <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
                <span className="text-sm text-blue-700 font-medium">Estimated Cost</span>
                <span className="text-lg font-bold text-blue-800">₹{estimatedCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Justification *</Label>
                <Textarea
                  value={form.justification}
                  onChange={e => setForm(f => ({ ...f, justification: e.target.value }))}
                  placeholder="Describe the business reason for this overtime forecast..."
                  className="text-sm resize-none border-gray-200"
                  rows={3}
                />
              </div>
            </div>

            {/* Delete option for existing */}
            {editTarget && (
              <div className="pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-500 hover:text-red-600 hover:bg-red-50 text-xs h-8"
                  onClick={() => handleDelete(editTarget.id)}
                >
                  Delete this forecast
                </Button>
              </div>
            )}
          </div>
      </RightDrawer>
    </Layout>
  );
}
