import { cn } from '@/lib/utils';
import { type LucideProps } from 'lucide-react';

export function Logo({ className, ...props }: LucideProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
        {...props}
      >
        <path d="M4 18h16" />
        <path d="M4 12h16" />
        <path d="M4 6h16" />
      </svg>
      <span className="font-bold text-lg">TieredSaaS</span>
    </div>
  );
}
