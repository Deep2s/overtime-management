import { useState } from "react"
import { Layout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Search, Filter, CheckCircle, XCircle, AlertTriangle, Clock, MessageSquare } from "lucide-react"
import { RightDrawer } from "@/components/right-drawer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ChevronRight } from "lucide-react"

interface ApprovalItem {
  id: number;
  employee: string;
  initials: string;
  project: string;
  dept: string;
  date: string;
  hours: number;
  forecasted: number;
  varianceHrs: number;
  variancePct: string;
  risk: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'Pending' | 'Approved' | 'Rejected';
  cost: string;
  multiplier: string;
  reason: string;
  submittedAt: string;
  pendingDays: number;
}

const initialApprovals: ApprovalItem[] = [
  { id: 1, employee: 'Anita Sharma', initials: 'AS', project: 'Project Alpha', dept: 'Engineering', date: '11 Feb 2026', hours: 3, forecasted: 8, varianceHrs: 1, variancePct: '+50%', risk: 'MEDIUM', status: 'Pending', cost: '₹2,100', multiplier: '1.5x', reason: 'Critical bug fix before release', submittedAt: '11 Feb 2026, 22:05', pendingDays: 3 },
  { id: 2, employee: 'Priya Nair', initials: 'PN', project: 'Project Alpha', dept: 'Engineering', date: '13 Feb 2026', hours: 5, forecasted: 8, varianceHrs: 3, variancePct: '+150%', risk: 'HIGH', status: 'Pending', cost: '₹4,000', multiplier: '1.5x', reason: 'Server migration support', submittedAt: '13 Feb 2026, 22:15', pendingDays: 1 },
  { id: 3, employee: 'Ramesh Kumar', initials: 'RK', project: 'Project Alpha', dept: 'Engineering', date: '10 Feb 2026', hours: 4, forecasted: 8, varianceHrs: 2, variancePct: '+100%', risk: 'HIGH', status: 'Approved', cost: '₹3,200', multiplier: '1.5x', reason: 'Deployment delay due to vendor API outage', submittedAt: '10 Feb 2026, 22:10', pendingDays: 0 },
  { id: 4, employee: 'Manoj Verma', initials: 'MV', project: 'Project Beta', dept: 'Design', date: '12 Feb 2026', hours: 2, forecasted: 8, varianceHrs: 0, variancePct: '0%', risk: 'LOW', status: 'Approved', cost: '₹1,500', multiplier: '1.5x', reason: 'UI revamp sprint completion', submittedAt: '12 Feb 2026, 20:35', pendingDays: 0 },
];

const riskBadge = { HIGH: 'badge-high', MEDIUM: 'badge-medium', LOW: 'badge-low' };
const statusBadge = { Pending: 'badge-pending', Approved: 'badge-approved', Rejected: 'badge-rejected' };
const avatarColors = ['bg-purple-500', 'bg-orange-500', 'bg-blue-500', 'bg-green-500'];

export function Approvals() {
  const [approvals, setApprovals] = useState<ApprovalItem[]>(initialApprovals);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null);
  const [search, setSearch] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [comment, setComment] = useState('');

  const openDetail = (item: ApprovalItem) => {
    setSelectedItem(item);
    setComment('');
    setDrawerOpen(true);
  };

  const handleApprove = () => {
    if (!selectedItem) return;
    setApprovals(prev => prev.map(a => a.id === selectedItem.id ? { ...a, status: 'Approved' as const } : a));
    setSelectedItem(prev => prev ? { ...prev, status: 'Approved' } : null);
    setDrawerOpen(false);
  };

  const handleReject = () => {
    if (!selectedItem) return;
    setApprovals(prev => prev.map(a => a.id === selectedItem.id ? { ...a, status: 'Rejected' as const } : a));
    setSelectedItem(prev => prev ? { ...prev, status: 'Rejected' } : null);
    setDrawerOpen(false);
  };

  const filtered = approvals.filter(a => {
    const matchSearch = a.employee.toLowerCase().includes(search.toLowerCase()) || a.project.toLowerCase().includes(search.toLowerCase());
    const matchRisk = filterRisk === 'all' || a.risk.toLowerCase() === filterRisk;
    const matchStatus = filterStatus === 'all' || a.status.toLowerCase() === filterStatus;
    return matchSearch && matchRisk && matchStatus;
  });

  const pendingCount = approvals.filter(a => a.status === 'Pending').length;
  const highRiskPending = approvals.filter(a => a.status === 'Pending' && a.risk === 'HIGH').length;

  return (
    <Layout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Approvals</h1>
            <p className="text-sm text-gray-500 mt-0.5">Review and action overtime approval requests</p>
          </div>
          {pendingCount > 0 && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
              <Clock className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-amber-700">{pendingCount} pending approval{pendingCount > 1 ? 's' : ''}</span>
              {highRiskPending > 0 && (
                <span className="badge-high">{highRiskPending} High Risk</span>
              )}
            </div>
          )}
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Requests', value: approvals.length.toString(), sub: 'This period', color: 'text-blue-600', border: 'border-blue-100' },
            { label: 'Pending', value: approvals.filter(a => a.status === 'Pending').length.toString(), sub: 'Awaiting action', color: 'text-amber-600', border: 'border-amber-100' },
            { label: 'Approved', value: approvals.filter(a => a.status === 'Approved').length.toString(), sub: 'This period', color: 'text-green-600', border: 'border-green-100' },
            { label: 'Rejected', value: approvals.filter(a => a.status === 'Rejected').length.toString(), sub: 'This period', color: 'text-red-600', border: 'border-red-100' },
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="ml-auto text-xs text-gray-400">{filtered.length} records</div>
          </div>

          <table className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left pl-5">Employee</th>
                <th className="text-left">Project</th>
                <th className="text-left">Date</th>
                <th className="text-right">Hours</th>
                <th className="text-right">Variance</th>
                <th className="text-right">Cost</th>
                <th className="text-left">Risk</th>
                <th className="text-left">Pending</th>
                <th className="text-left">Status</th>
                <th className="text-right pr-5">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, idx) => (
                <tr key={item.id} className="cursor-pointer" onClick={() => openDetail(item)}>
                  <td className="pl-5">
                    <div className="flex items-center gap-2.5">
                      <div className={`h-7 w-7 rounded-full ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                        {item.initials}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800 text-sm">{item.employee}</div>
                        <div className="text-[10px] text-gray-400">{item.dept}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-gray-700 text-sm">{item.project}</td>
                  <td className="text-gray-500 text-sm">{item.date}</td>
                  <td className="text-right font-semibold text-gray-800">{item.hours} hrs</td>
                  <td className="text-right">
                    <span className={`text-xs font-semibold ${item.varianceHrs > 0 ? 'text-red-500' : 'text-green-500'}`}>
                      {item.varianceHrs > 0 ? '+' : ''}{item.varianceHrs} hrs
                    </span>
                  </td>
                  <td className="text-right font-medium text-gray-700">{item.cost}</td>
                  <td><span className={riskBadge[item.risk]}>{item.risk}</span></td>
                  <td>
                    {item.pendingDays > 0 ? (
                      <span className="text-xs text-amber-600 font-medium flex items-center gap-1">
                        <Clock className="h-3 w-3" />{item.pendingDays}d
                      </span>
                    ) : <span className="text-gray-300 text-xs">—</span>}
                  </td>
                  <td><span className={statusBadge[item.status]}>{item.status}</span></td>
                  <td className="text-right pr-5" onClick={e => e.stopPropagation()}>
                    {item.status === 'Pending' ? (
                      <Button
                        size="sm"
                        className="h-7 text-xs bg-blue-600 hover:bg-blue-700 text-white gap-1"
                        onClick={() => openDetail(item)}
                      >
                        Review <ChevronRight className="h-3 w-3" />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-gray-400 hover:text-gray-600" onClick={() => openDetail(item)}>
                        View
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Drawer */}
      {selectedItem && (
        <RightDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Approval Review"
          subtitle={
            <div className="flex items-center gap-2">
              <div className={`h-6 w-6 rounded-full ${avatarColors[0]} flex items-center justify-center text-white text-[10px] font-bold`}>
                {selectedItem.initials}
              </div>
              <span className="text-sm font-medium text-gray-700">{selectedItem.employee}</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-gray-500">{selectedItem.project}</span>
              <span className={`ml-auto ${statusBadge[selectedItem.status]}`}>{selectedItem.status}</span>
            </div>
          }
          footer={
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 h-9 text-sm border-gray-200" onClick={() => setDrawerOpen(false)}>
                {selectedItem.status === 'Pending' ? 'Cancel' : 'Close'}
              </Button>
              {selectedItem.status === 'Pending' && (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 h-9 text-sm border-red-200 text-red-600 hover:bg-red-50 gap-1.5"
                    onClick={handleReject}
                  >
                    <XCircle className="h-4 w-4" /> Reject
                  </Button>
                  <Button
                    className="flex-1 h-9 text-sm bg-green-600 hover:bg-green-700 gap-1.5"
                    onClick={handleApprove}
                  >
                    <CheckCircle className="h-4 w-4" /> Approve
                  </Button>
                </>
              )}
            </div>
          }
        >
          <div className="px-6 py-5 space-y-5">
            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Date', value: selectedItem.date },
                { label: 'Department', value: selectedItem.dept },
                { label: 'OT Hours', value: `${selectedItem.hours} hrs` },
                { label: 'Multiplier', value: selectedItem.multiplier },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-3">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm font-semibold text-gray-800 mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>

            <Separator />

            {/* OT Analysis */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">OT Analysis</h4>
              <div className="space-y-1.5">
                {[
                  { label: 'Forecasted (Period)', value: `${selectedItem.forecasted} hrs` },
                  { label: 'Actual Hours', value: `${selectedItem.hours} hrs`, highlight: true },
                  { label: 'Variance', value: `+${selectedItem.varianceHrs} hrs (${selectedItem.variancePct})`, isVariance: true },
                  { label: 'Estimated Cost', value: selectedItem.cost, isCost: true },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${item.highlight ? 'bg-blue-50' : item.isCost ? 'bg-green-50' : ''}`}>
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className={`text-sm font-semibold ${item.highlight ? 'text-blue-700' : item.isVariance ? 'text-red-600' : item.isCost ? 'text-green-700' : 'text-gray-700'}`}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Alert */}
            {selectedItem.risk === 'HIGH' && (
              <div className="alert-danger">
                <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-red-700">High Risk — Requires Careful Review</div>
                  <div className="text-xs text-red-500 mt-0.5">Variance exceeds forecast by {selectedItem.variancePct}. This may impact project budget.</div>
                </div>
              </div>
            )}

            {selectedItem.pendingDays > 0 && (
              <div className="alert-warning">
                <Clock className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                <div className="text-sm text-amber-700">
                  Pending for <strong>{selectedItem.pendingDays} day{selectedItem.pendingDays > 1 ? 's' : ''}</strong> — submitted on {selectedItem.submittedAt}
                </div>
              </div>
            )}

            <Separator />

            {/* Reason */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Employee's Reason</h4>
              <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 italic">"{selectedItem.reason}"</div>
            </div>

            {/* Comment */}
            {selectedItem.status === 'Pending' && (
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-600 flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" /> Approver Comment (Optional)
                </Label>
                <Textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder="Add a comment for the employee..."
                  className="text-sm resize-none border-gray-200"
                  rows={3}
                />
              </div>
            )}
          </div>
        </RightDrawer>
      )}
    </Layout>
  );
}
