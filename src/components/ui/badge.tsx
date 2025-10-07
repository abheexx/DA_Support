import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline';
}

export function Badge({ children, className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        {
          'bg-orange-100 text-orange-800': variant === 'default',
          'bg-blue-100 text-blue-800': variant === 'secondary',
          'border border-gray-300 bg-white text-gray-700': variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
