import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-[#C68A22]',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[#174B55] text-[#FCFAF3]',
        secondary: 'border-transparent bg-[#F4EFDF] text-[#174B55] border-[#DCD3BE]',
        amber: 'border-transparent bg-[#C68A22]/15 text-[#9a6710] border-[#C68A22]/30',
        olive: 'border-transparent bg-[#737B4B]/15 text-[#535a34] border-[#737B4B]/30',
        outline: 'text-[#29251F] border-[#DCD3BE]',
        rainbow: 'border-transparent bg-[#4D8B55]/15 text-[#2d5d33]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
