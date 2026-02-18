import React, { useState } from 'react';
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu, LayoutDashboard, TrendingUp, History, CheckCircle2,
  LogOut, Bell, ChevronRight, Settings, Search, X,
  BarChart3, CalendarDays, Shield, ChevronDown, User
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface NavGroup {
  label: string;
  items: { href: string; icon: any; label: string; badge?: number }[];
}

const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { href: '/ot/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    ]
  },
  {
    label: 'Planning',
    items: [
      { href: '/ot/forecast', icon: TrendingUp, label: 'Forecasts' },
      { href: '/ot/schedule', icon: CalendarDays, label: 'Schedule' },
    ]
  },
  {
    label: 'Execution',
    items: [
      { href: '/ot/actuals', icon: History, label: 'Actuals' },
    ]
  },
  {
    label: 'Governance',
    items: [
      { href: '/ot/approvals', icon: CheckCircle2, label: 'Approvals', badge: 2 },
    ]
  },
  {
    label: 'Insights',
    items: [
      { href: '/ot/analytics', icon: BarChart3, label: 'Analytics' },
    ]
  },
  {
    label: 'Administration',
    items: [
      { href: '/ot/admin', icon: Settings, label: 'Policies & Exports' },
    ]
  },
];

const notifications = [
  { type: 'Approval Request', color: 'text-blue-600', bg: 'bg-blue-50', time: '2m ago', msg: 'Ramesh Kumar submitted 4 hrs OT for "Project Alpha".' },
  { type: 'Threshold Alert', color: 'text-amber-600', bg: 'bg-amber-50', time: '1h ago', msg: 'Engineering dept approaching 90% of OT budget.' },
  { type: 'System', color: 'text-green-600', bg: 'bg-green-50', time: '5h ago', msg: 'Monthly forecast report generated successfully.' },
];

const routeLabels: Record<string, string> = {
  'ot': 'Overtime',
  'dashboard': 'Dashboard',
  'forecast': 'Forecasts',
  'actuals': 'Actuals',
  'approvals': 'Approvals',
  'analytics': 'Analytics',
  'admin': 'Policies & Exports',
  'schedule': 'Schedule',
};

export function Layout({ children, className }: { children: React.ReactNode; className?: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (path: string) => location.pathname === path;

  const breadcrumbs = location.pathname.split('/').filter(Boolean).map(p => routeLabels[p] || p);

  const SidebarNavItem = ({ href, icon: Icon, label, badge }: { href: string; icon: any; label: string; badge?: number }) => {
    const active = isActive(href);
    return (
      <Link
        to={href}
        className={cn(
          "sidebar-item",
          active && "active"
        )}
      >
        <Icon className={cn("h-4 w-4 shrink-0", active ? "text-blue-600" : "text-gray-400")} />
        <span className="flex-1">{label}</span>
        {badge && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
            {badge}
          </span>
        )}
      </Link>
    );
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-gray-100">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-12 border-b border-gray-100 shrink-0">
        <div className="h-7 w-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
          <Shield className="h-3.5 w-3.5 text-white" />
        </div>
        <div>
          <div className="text-sm font-bold text-gray-900 leading-tight">OT Manager</div>
          <div className="text-[10px] text-gray-400">Enterprise</div>
        </div>
      </div>



      {/* Nav Groups */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map(item => (
                <SidebarNavItem key={item.href} {...item} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* User at bottom */}
      <div className="border-t border-gray-100 p-3">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
          <img
            src="https://github.com/shadcn.png"
            alt="User"
            className="h-7 w-7 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-800 truncate">John Doe</div>
            <div className="text-[10px] text-gray-400 truncate">Manager</div>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-gray-50 font-sans">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col sm:flex">
        <SidebarContent />
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1 sm:pl-64 min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-12 items-center gap-3 border-b border-gray-100 bg-white px-4 sm:px-6">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="sm:hidden h-8 w-8 text-gray-500">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>

          {/* Breadcrumb */}
          <div className="hidden md:flex items-center gap-1 text-sm text-gray-400">
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={i}>
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-gray-300" />}
                <span className={cn(
                  i === breadcrumbs.length - 1 ? "text-gray-700 font-medium" : "text-gray-400"
                )}>
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Right side */}
          <div className="ml-auto flex items-center gap-1.5">
            {/* Search */}
            {searchOpen ? (
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                <Search className="h-3.5 w-3.5 text-gray-400" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search employees, projects..."
                  className="bg-transparent text-sm outline-none w-44 text-gray-700 placeholder:text-gray-400"
                />
                <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
                  <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="h-4 w-4" />
              </Button>
            )}

            {/* Notifications */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-red-500 border border-white" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0 shadow-lg border-gray-100" align="end">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                  <h4 className="font-semibold text-sm text-gray-800">Notifications</h4>
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">3 New</span>
                </div>
                <div className="divide-y divide-gray-50 max-h-[300px] overflow-y-auto">
                  {notifications.map((n, i) => (
                    <div key={i} className="flex gap-3 p-3.5 hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className={cn("h-7 w-7 rounded-full flex items-center justify-center shrink-0", n.bg)}>
                        <Bell className={cn("h-3 w-3", n.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={cn("text-xs font-semibold", n.color)}>{n.type}</span>
                          <span className="text-[10px] text-gray-400">{n.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-2">{n.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 p-2">
                  <Button variant="ghost" className="w-full justify-center text-xs h-8 text-blue-600 hover:bg-blue-50">
                    View All Notifications
                  </Button>
                </div>
              </PopoverContent>
            </Popover>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 gap-2 px-2 text-gray-600 hover:bg-gray-100">
                  <img
                    src="https://github.com/shadcn.png"
                    width={24}
                    height={24}
                    alt="Avatar"
                    className="rounded-full"
                  />
                  <span className="hidden sm:block text-sm font-medium text-gray-700">John Doe</span>
                  <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44 shadow-lg border-gray-100">
                <DropdownMenuLabel className="text-xs text-gray-500 font-normal">Signed in as</DropdownMenuLabel>
                <DropdownMenuLabel className="pt-0 text-sm font-semibold text-gray-800">John Doe</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-sm gap-2"><User className="h-3.5 w-3.5" /> Profile</DropdownMenuItem>
                <DropdownMenuItem className="text-sm gap-2"><Settings className="h-3.5 w-3.5" /> Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => navigate('/login')}
                  className="text-sm gap-2 text-red-600 focus:text-red-700 focus:bg-red-50"
                >
                  <LogOut className="h-3.5 w-3.5" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className={cn("flex-1 p-5 sm:p-6 animate-fade-in", className)}>
          {children}
        </main>
      </div>
    </div>
  );
}
