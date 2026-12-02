import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border border-[#DCD3BE] bg-[#FCFAF3] px-3.5 py-2 text-sm text-[#29251F] placeholder:text-[#746E63]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B55] focus-visible:border-[#174B55] disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[110px] w-full rounded-md border border-[#DCD3BE] bg-[#FCFAF3] px-3.5 py-2.5 text-sm text-[#29251F] placeholder:text-[#746E63]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B55] focus-visible:border-[#174B55] disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Input, Textarea };
