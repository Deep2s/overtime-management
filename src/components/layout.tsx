import React from 'react';
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, LayoutDashboard, LineChart, History, CheckCircle2, FileText, LogOut, Bell, ChevronRight, Home, Calendar as CalendarIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom';
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand-logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function Layout({ children, className }: { children: React.ReactNode; className?: string }) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ href, icon: Icon, label, short }: { href: string; icon: any; label: string; short?: boolean }) => {
     if (!short) {
         return (
            <Link
              to={href}
              className={cn(
                "flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground",
                isActive(href) ? "text-foreground" : ""
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
         )
     }
     
     return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              to={href}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:text-foreground md:h-8 md:w-8",
                isActive(href) ? "bg-accent text-accent-foreground" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="sr-only">{label}</span>
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">{label}</TooltipContent>
        </Tooltip>
      );
  }

  return (
    <TooltipProvider>
    <div className="flex min-h-screen w-full flex-col bg-muted/40 font-sans">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <Link
            to="/"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
          >
            <Logo className="h-4 w-4 transition-all group-hover:scale-110" />
            <span className="sr-only">Overtime Inc</span>
          </Link>
          <NavItem href="/ot/dashboard" icon={LayoutDashboard} label="Dashboard" short />
          <NavItem href="/ot/schedule" icon={CalendarIcon} label="Schedule" short />
          <NavItem href="/ot/forecast" icon={LineChart} label="Forecast" short />
          <NavItem href="/ot/actuals" icon={History} label="Actuals" short />
          <NavItem href="/ot/approvals" icon={CheckCircle2} label="Approvals" short />
          <NavItem href="/ot/admin" icon={FileText} label="Reports / Admin" short />
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
          <NavItem href="/login" icon={LogOut} label="Logout" short />
        </nav>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:pl-14">
        <header className="sticky top-0 z-30 flex h-12 items-center gap-4 border-b bg-background px-4 sm:h-auto sm:px-6 py-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <nav className="grid gap-6 text-lg font-medium">
                <Link
                  to="/"
                  className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
                >
                  <Logo className="h-5 w-5 transition-all group-hover:scale-110" />
                  <span className="sr-only">Overtime Inc</span>
                </Link>
                <NavItem href="/ot/dashboard" icon={LayoutDashboard} label="Dashboard" />
                <NavItem href="/ot/schedule" icon={CalendarIcon} label="Schedule" />
                <NavItem href="/ot/forecast" icon={LineChart} label="Forecast" />
                <NavItem href="/ot/actuals" icon={History} label="Actuals" />
                <NavItem href="/ot/approvals" icon={CheckCircle2} label="Approvals" />
                <NavItem href="/ot/admin" icon={FileText} label="Reports / Admin" />
              </nav>
            </SheetContent>
          </Sheet>
          <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <div className="hidden md:flex items-center text-sm text-muted-foreground">
                <Link to="/" className="hover:text-foreground flex items-center gap-1">
                    <Home className="h-4 w-4" />
                </Link>
                {location.pathname.split('/').filter(Boolean).map((path, index, array) => (
                    <React.Fragment key={path}>
                        <ChevronRight className="h-4 w-4 mx-1" />
                        <span className={cn(index === array.length - 1 ? "font-medium text-foreground capitalize" : "hover:text-foreground capitalize")}>
                            {path}
                        </span>
                    </React.Fragment>
                ))}
            </div>
            <div className="ml-auto flex items-center gap-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-8 w-8 relative">
                        <Bell className="h-4 w-4" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-600 border border-background"></span>
                        <span className="sr-only">Notifications</span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0" align="end">
                    <div className="flex items-center justify-between border-b px-4 py-3 bg-muted/50">
                        <h4 className="font-semibold text-sm">Notifications</h4>
                        <span className="text-xs text-muted-foreground">3 New</span>
                    </div>
                    <div className="divide-y max-h-[300px] overflow-y-auto">
                        <div className="flex flex-col gap-1 p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-blue-600">Approval Request</span>
                                <span className="text-[10px] text-muted-foreground">2m ago</span>
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                                <span className="font-medium text-foreground">Sarah Connor</span> submitted 5 hours of overtime for "Project Alpha".
                            </p>
                        </div>
                        <div className="flex flex-col gap-1 p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-orange-600">Threshold Alert</span>
                                <span className="text-[10px] text-muted-foreground">1h ago</span>
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                                Engineering department is approaching 90% of allocated overtime budget.
                            </p>
                        </div>
                        <div className="flex flex-col gap-1 p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-green-600">System</span>
                                <span className="text-[10px] text-muted-foreground">5h ago</span>
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                                Monthly forecast report has been generated successfully.
                            </p>
                        </div>
                    </div>
                    <div className="border-t p-2">
                        <Button variant="ghost" className="w-full justify-center text-xs h-8">
                            View All Notifications
                        </Button>
                    </div>
                  </PopoverContent>
                </Popover>
                <div className="hidden md:flex items-center gap-2 text-sm">
                    <span className="font-medium">John Doe</span>
                    <span className="text-muted-foreground">(Manager)</span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <img
                        src="https://github.com/shadcn.png"
                        width={36}
                        height={36}
                        alt="Avatar"
                        className="overflow-hidden rounded-full"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem>Support</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Logout</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </div>
        </header>
        <main className={cn("grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8", className)}>
          {children}
        </main>
      </div>
    </div>
    </TooltipProvider>
  )
}
