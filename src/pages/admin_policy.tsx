import { useState } from "react"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Download, Plus, Edit2, Save, X, Shield, FileText, Settings, CheckCircle } from "lucide-react"

interface Policy {
  id: number;
  name: string;
  dept: string;
  maxOTPerPeriod: number;
  maxOTPerMonth: number;
  multiplier: string;
  approvalRequired: boolean;
  notifyThreshold: number;
  active: boolean;
}

const initialPolicies: Policy[] = [
  { id: 1, name: 'Engineering OT Policy', dept: 'Engineering', maxOTPerPeriod: 40, maxOTPerMonth: 80, multiplier: '1.5x', approvalRequired: true, notifyThreshold: 80, active: true },
  { id: 2, name: 'Design OT Policy', dept: 'Design', maxOTPerPeriod: 30, maxOTPerMonth: 60, multiplier: '1.5x', approvalRequired: true, notifyThreshold: 75, active: true },
  { id: 3, name: 'Operations OT Policy', dept: 'Operations', maxOTPerPeriod: 25, maxOTPerMonth: 50, multiplier: '1.5x', approvalRequired: false, notifyThreshold: 70, active: true },
  { id: 4, name: 'Contractor Policy', dept: 'All', maxOTPerPeriod: 20, maxOTPerMonth: 40, multiplier: '2.0x', approvalRequired: true, notifyThreshold: 90, active: false },
];

const exportReports = [
  { name: 'OT Summary Report', desc: 'Period-wise forecast vs actual summary', format: 'XLSX', size: '24 KB', date: '15 Feb 2026' },
  { name: 'Employee OT Report', desc: 'Individual employee overtime details', format: 'XLSX', size: '48 KB', date: '15 Feb 2026' },
  { name: 'Cost Analysis Report', desc: 'OT cost breakdown by dept and project', format: 'PDF', size: '156 KB', date: '15 Feb 2026' },
  { name: 'Approval Audit Log', desc: 'Complete approval/rejection history', format: 'XLSX', size: '32 KB', date: '15 Feb 2026' },
];

export function AdminPolicy() {
  const [policies, setPolicies] = useState<Policy[]>(initialPolicies);
  const [activeTab, setActiveTab] = useState<'policies' | 'exports'>('policies');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Policy>>({});
  const [showNewForm, setShowNewForm] = useState(false);
  const [newPolicy, setNewPolicy] = useState<Partial<Policy>>({
    name: '', dept: 'Engineering', maxOTPerPeriod: 40, maxOTPerMonth: 80, multiplier: '1.5x', approvalRequired: true, notifyThreshold: 80, active: true
  });
  const [exportPeriod, setExportPeriod] = useState('feb1');
  const [exportDept, setExportDept] = useState('all');
  const [exportFormat, setExportFormat] = useState('xlsx');
  const [exportSuccess, setExportSuccess] = useState(false);

  const startEdit = (policy: Policy) => {
    setEditingId(policy.id);
    setEditForm({ ...policy });
  };

  const saveEdit = () => {
    setPolicies(prev => prev.map(p => p.id === editingId ? { ...p, ...editForm } as Policy : p));
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  const toggleActive = (id: number) => {
    setPolicies(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  const addPolicy = () => {
    if (!newPolicy.name) return;
    setPolicies(prev => [...prev, { ...newPolicy, id: Date.now() } as Policy]);
    setShowNewForm(false);
    setNewPolicy({ name: '', dept: 'Engineering', maxOTPerPeriod: 40, maxOTPerMonth: 80, multiplier: '1.5x', approvalRequired: true, notifyThreshold: 80, active: true });
  };

  const handleExport = () => {
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  };

  return (
    <Layout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Policies & Exports</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage overtime policies and generate reports</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {[
            { key: 'policies', label: 'OT Policies', icon: Shield },
            { key: 'exports', label: 'Reports & Exports', icon: FileText },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'policies' && (
          <div className="space-y-4">
            {/* Policies Table */}
            <div className="page-card">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm">Overtime Policies</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{policies.filter(p => p.active).length} active policies</p>
                </div>
                <Button size="sm" className="gap-1.5 h-8 text-xs bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setShowNewForm(true)}>
                  <Plus className="h-3.5 w-3.5" /> New Policy
                </Button>
              </div>

              <div className="divide-y divide-gray-50">
                {policies.map(policy => (
                  <div key={policy.id} className="p-4">
                    {editingId === policy.id ? (
                      // Edit Form
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-gray-800">Editing: {policy.name}</span>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={cancelEdit}>
                              <X className="h-3 w-3" /> Cancel
                            </Button>
                            <Button size="sm" className="h-7 text-xs gap-1 bg-blue-600 hover:bg-blue-700" onClick={saveEdit}>
                              <Save className="h-3 w-3" /> Save
                            </Button>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">Policy Name</Label>
                            <Input value={editForm.name || ''} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} className="h-8 text-xs border-gray-200" />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">Max OT / Period (hrs)</Label>
                            <Input type="number" value={editForm.maxOTPerPeriod || ''} onChange={e => setEditForm(f => ({ ...f, maxOTPerPeriod: parseInt(e.target.value) }))} className="h-8 text-xs border-gray-200" />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">Max OT / Month (hrs)</Label>
                            <Input type="number" value={editForm.maxOTPerMonth || ''} onChange={e => setEditForm(f => ({ ...f, maxOTPerMonth: parseInt(e.target.value) }))} className="h-8 text-xs border-gray-200" />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">OT Multiplier</Label>
                            <Select value={editForm.multiplier} onValueChange={v => setEditForm(f => ({ ...f, multiplier: v }))}>
                              <SelectTrigger className="h-8 text-xs border-gray-200"><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="1.5x">1.5x</SelectItem>
                                <SelectItem value="2.0x">2.0x</SelectItem>
                                <SelectItem value="2.5x">2.5x</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs text-gray-500">Notify Threshold (%)</Label>
                            <Input type="number" value={editForm.notifyThreshold || ''} onChange={e => setEditForm(f => ({ ...f, notifyThreshold: parseInt(e.target.value) }))} className="h-8 text-xs border-gray-200" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      // View Row
                      <div className="flex items-start gap-4">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${policy.active ? 'bg-blue-50' : 'bg-gray-100'}`}>
                          <Settings className={`h-4 w-4 ${policy.active ? 'text-blue-600' : 'text-gray-400'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-gray-800 text-sm">{policy.name}</span>
                            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md">{policy.dept}</span>
                            {policy.active ? (
                              <span className="badge-approved">Active</span>
                            ) : (
                              <span className="badge-draft">Inactive</span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                            <span>Max OT/Period: <strong className="text-gray-700">{policy.maxOTPerPeriod} hrs</strong></span>
                            <span>Max OT/Month: <strong className="text-gray-700">{policy.maxOTPerMonth} hrs</strong></span>
                            <span>Multiplier: <strong className="text-gray-700">{policy.multiplier}</strong></span>
                            <span>Approval Required: <strong className="text-gray-700">{policy.approvalRequired ? 'Yes' : 'No'}</strong></span>
                            <span>Notify at: <strong className="text-gray-700">{policy.notifyThreshold}%</strong></span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-gray-500 hover:text-gray-700 gap-1" onClick={() => startEdit(policy)}>
                            <Edit2 className="h-3 w-3" /> Edit
                          </Button>
                          <button
                            onClick={() => toggleActive(policy.id)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${policy.active ? 'bg-blue-600' : 'bg-gray-200'}`}
                          >
                            <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${policy.active ? 'translate-x-4' : 'translate-x-1'}`} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* New Policy Form */}
            {showNewForm && (
              <div className="page-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800 text-sm">New Policy</h3>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400" onClick={() => setShowNewForm(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                  <div className="space-y-1 col-span-2 sm:col-span-1">
                    <Label className="text-xs text-gray-500">Policy Name *</Label>
                    <Input value={newPolicy.name || ''} onChange={e => setNewPolicy(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Marketing OT Policy" className="h-8 text-xs border-gray-200" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500">Department</Label>
                    <Select value={newPolicy.dept} onValueChange={v => setNewPolicy(f => ({ ...f, dept: v }))}>
                      <SelectTrigger className="h-8 text-xs border-gray-200"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="All">All Departments</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500">Max OT / Period (hrs)</Label>
                    <Input type="number" value={newPolicy.maxOTPerPeriod || ''} onChange={e => setNewPolicy(f => ({ ...f, maxOTPerPeriod: parseInt(e.target.value) }))} className="h-8 text-xs border-gray-200" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500">Max OT / Month (hrs)</Label>
                    <Input type="number" value={newPolicy.maxOTPerMonth || ''} onChange={e => setNewPolicy(f => ({ ...f, maxOTPerMonth: parseInt(e.target.value) }))} className="h-8 text-xs border-gray-200" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-500">OT Multiplier</Label>
                    <Select value={newPolicy.multiplier} onValueChange={v => setNewPolicy(f => ({ ...f, multiplier: v }))}>
                      <SelectTrigger className="h-8 text-xs border-gray-200"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1.5x">1.5x</SelectItem>
                        <SelectItem value="2.0x">2.0x</SelectItem>
                        <SelectItem value="2.5x">2.5x</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" className="h-8 text-xs border-gray-200" onClick={() => setShowNewForm(false)}>Cancel</Button>
                  <Button size="sm" className="h-8 text-xs bg-blue-600 hover:bg-blue-700" onClick={addPolicy}>Create Policy</Button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'exports' && (
          <div className="space-y-4">
            {/* Export Config */}
            <div className="page-card p-5">
              <h3 className="font-semibold text-gray-800 text-sm mb-4">Generate Report</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">Period</Label>
                  <Select value={exportPeriod} onValueChange={setExportPeriod}>
                    <SelectTrigger className="h-8 text-xs border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="feb1">01–15 Feb 2026</SelectItem>
                      <SelectItem value="jan2">16–31 Jan 2026</SelectItem>
                      <SelectItem value="jan1">01–15 Jan 2026</SelectItem>
                      <SelectItem value="q1">Q1 2026 (Full)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">Department</Label>
                  <Select value={exportDept} onValueChange={setExportDept}>
                    <SelectTrigger className="h-8 text-xs border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="eng">Engineering</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="ops">Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">Format</Label>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger className="h-8 text-xs border-gray-200"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                      <SelectItem value="csv">CSV (.csv)</SelectItem>
                      <SelectItem value="pdf">PDF (.pdf)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button
                    className={`h-8 text-xs w-full gap-1.5 ${exportSuccess ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                    onClick={handleExport}
                  >
                    {exportSuccess ? (
                      <><CheckCircle className="h-3.5 w-3.5" /> Downloaded!</>
                    ) : (
                      <><Download className="h-3.5 w-3.5" /> Generate & Download</>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Recent Reports */}
            <div className="page-card">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800 text-sm">Recent Reports</h3>
                <p className="text-xs text-gray-400 mt-0.5">Previously generated reports</p>
              </div>
              <div className="divide-y divide-gray-50">
                {exportReports.map((report, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                    <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-800 text-sm">{report.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{report.desc}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-medium text-gray-600">{report.format} · {report.size}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{report.date}</div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-blue-600 hover:bg-blue-50 gap-1 shrink-0">
                      <Download className="h-3 w-3" /> Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
