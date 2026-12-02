import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Sparkles } from 'lucide-react';
import { RAINBOW_PLANET_NAV } from '@/data/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const SECTIONS = [
  { label: 'About Jim', items: RAINBOW_PLANET_NAV.about },
  { label: 'Programs', items: RAINBOW_PLANET_NAV.programs },
  { label: 'Teachers', items: RAINBOW_PLANET_NAV.teachers },
  { label: 'Kids', items: RAINBOW_PLANET_NAV.kids },
  { label: "What's New", items: RAINBOW_PLANET_NAV.whatsNew },
  { label: 'Music & Store', items: RAINBOW_PLANET_NAV.musicAndStore },
];

export const RainbowHeader: React.FC = () => {
  const location = useLocation();

  return (
    <div className="border-b border-[#DCD3BE] bg-gradient-to-r from-[#4D8B55]/10 via-[#4E8FB5]/10 to-[#D9A738]/15">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          to="/rainbow-planet"
          className="inline-flex items-center gap-2 font-serif text-sm sm:text-base font-bold text-[#174B55] hover:text-[#4D8B55] transition-colors"
        >
          <Sparkles className="h-4 w-4 text-[#D96B52]" />
          <span>Rainbow Planet</span>
        </Link>

        <nav aria-label="Rainbow Planet Sections" className="flex flex-wrap items-center gap-1">
          <Link
            to="/rainbow-planet/home"
            className={cn(
              'rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-[#FCFAF3] hover:text-[#174B55]',
              location.pathname === '/rainbow-planet/home'
                ? 'bg-[#FCFAF3] text-[#174B55] font-semibold shadow-xs'
                : 'text-[#29251F]'
            )}
          >
            RP Home
          </Link>
          {SECTIONS.map((sec) => (
            <DropdownMenu key={sec.label}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#29251F] transition-colors hover:bg-[#FCFAF3] hover:text-[#174B55] cursor-pointer"
                >
                  <span>{sec.label}</span>
                  <ChevronDown className="h-3 w-3 opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {sec.items.map((item) => (
                  <DropdownMenuItem key={item.to} asChild>
                    <Link to={item.to} className="w-full">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </nav>
      </div>
    </div>
  );
};
