import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}) => {
  return (
    <div
      className={cn(
        'space-y-2.5',
        align === 'center' && 'text-center mx-auto max-w-3xl',
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C68A22]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-section-title font-bold text-[#174B55]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
