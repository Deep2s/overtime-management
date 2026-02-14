import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
    >
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.93 4.93l2.83 2.83" />
      <path d="M16.24 16.24l2.83 2.83" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.93 19.07l2.83-2.83" />
      <path d="M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="10" className="opacity-25" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

export function BrandLogo({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 40 40"
            fill="none"
            className={cn("h-10 w-10", className)}
        >
            <rect x="2" y="2" width="36" height="36" rx="12" className="fill-primary" />
            <path 
                d="M20 8V12M20 28V32M8 20H12M28 20H32M11.5 11.5L14.3 14.3M25.7 25.7L28.5 28.5M11.5 28.5L14.3 25.7M25.7 11.5L28.5 14.3" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                className="text-primary-foreground opacity-50"
            />
             <path 
                d="M20 12V20H26" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="text-primary-foreground"
            />
            <circle cx="28" cy="12" r="4" className="fill-primary-foreground" />
             <path 
                d="M26 12H30M28 10V14" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                className="text-primary" 
             />
        </svg>
    )
}
