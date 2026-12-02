import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68A22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4EFDF] disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-[#174B55] text-[#FCFAF3] hover:bg-[#235F68] shadow-sm',
        amber: 'bg-[#C68A22] text-[#FCFAF3] hover:bg-[#b0791c] shadow-sm',
        destructive: 'bg-red-700 text-white hover:bg-red-800 shadow-sm',
        outline:
          'border border-[#DCD3BE] bg-[#FCFAF3] text-[#29251F] hover:bg-[#F4EFDF] hover:border-[#174B55]',
        secondary: 'bg-[#235F68] text-[#FCFAF3] hover:bg-[#174B55]',
        ghost: 'text-[#29251F] hover:bg-[#DCD3BE]/40 hover:text-[#174B55]',
        link: 'text-[#174B55] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 rounded-md px-3.5 text-xs',
        lg: 'h-12 rounded-md px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
