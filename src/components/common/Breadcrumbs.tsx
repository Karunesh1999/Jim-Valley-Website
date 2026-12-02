import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#746E63]">
      <Link to="/" className="inline-flex items-center gap-1 hover:text-[#174B55] transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          <ChevronRight className="h-3.5 w-3.5 text-[#DCD3BE]" />
          {item.to ? (
            <Link to={item.to} className="hover:text-[#174B55] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-[#174B55]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
