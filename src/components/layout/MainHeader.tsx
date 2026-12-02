import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Guitar, Menu, Sparkles } from 'lucide-react';
import { MAIN_NAV_GROUPS, RAINBOW_PLANET_NAV } from '@/data/navigation';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

export const MainHeader: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#235F68] bg-[#174B55] text-[#FCFAF3] shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5AD62] rounded-md px-1 py-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5AD62]/50 bg-[#235F68] text-[#D5AD62] transition-transform group-hover:scale-105">
            <Guitar className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wider uppercase text-[#FCFAF3]">
              Jim Valley
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#D5AD62]">
              Music &amp; Rainbow Planet
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          {MAIN_NAV_GROUPS.map((group) =>
            group.items ? (
              <DropdownMenu key={group.label}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-[#235F68] hover:text-[#D5AD62] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5AD62] cursor-pointer',
                      isActive(group.to) ? 'text-[#D5AD62] bg-[#235F68]/60' : 'text-[#FCFAF3]'
                    )}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64">
                  <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {group.items.map((item) => (
                    <DropdownMenuItem key={item.to} asChild>
                      <Link to={item.to} className="flex flex-col items-start gap-0.5">
                        <span className="font-medium text-[#174B55]">{item.label}</span>
                        {item.description && (
                          <span className="text-xs text-[#746E63]">{item.description}</span>
                        )}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={group.label}
                to={group.to}
                className={cn(
                  'rounded-md px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-[#235F68] hover:text-[#D5AD62]',
                  isActive(group.to) ? 'text-[#D5AD62] bg-[#235F68]/60' : 'text-[#FCFAF3]'
                )}
              >
                {group.label}
              </Link>
            )
          )}
          <Button asChild variant="amber" size="sm" className="ml-2 uppercase tracking-wider text-xs">
            <Link to="/schedule">Booking</Link>
          </Button>
        </nav>

        {/* Mobile Menu Sheet */}
        <div className="lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-[#FCFAF3] hover:bg-[#235F68] hover:text-[#D5AD62]"
                aria-label="Open navigation menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <SheetHeader className="border-b border-[#DCD3BE] pb-4">
                <SheetTitle className="flex items-center gap-2 font-serif text-xl text-[#174B55]">
                  <Guitar className="h-5 w-5 text-[#C68A22]" />
                  <span>Jim Valley</span>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-5 flex flex-col gap-1">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#174B55] hover:bg-[#F4EFDF]"
                >
                  Home
                </Link>
                <Link
                  to="/bio"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#174B55] hover:bg-[#F4EFDF]"
                >
                  Biography
                </Link>
                <Link
                  to="/journey"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#174B55] hover:bg-[#F4EFDF]"
                >
                  Jim Valley’s Journey
                </Link>
                <Link
                  to="/jvp"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#174B55] hover:bg-[#F4EFDF]"
                >
                  Jim Valley Project
                </Link>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="music">
                    <AccordionTrigger className="px-3 py-2.5 text-sm font-semibold text-[#174B55]">
                      Music &amp; Discography
                    </AccordionTrigger>
                    <AccordionContent className="pl-4 flex flex-col gap-1">
                      <Link to="/music" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm hover:text-[#174B55]">
                        All Music &amp; Discography
                      </Link>
                      <Link to="/music/hidden-gems" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm hover:text-[#174B55]">
                        Hidden Gems (2025)
                      </Link>
                      <Link to="/music/toward-the-sacred" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm hover:text-[#174B55]">
                        Toward the Sacred (2023)
                      </Link>
                      <Link to="/music/sit-upon-the-moon" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm hover:text-[#174B55]">
                        Sit Upon the Moon (2021)
                      </Link>
                      <Link to="/music/a-garden-faire" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm hover:text-[#174B55]">
                        A Garden Faire (2020)
                      </Link>
                      <Link to="/music/rolling-sea" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm hover:text-[#174B55]">
                        Rolling Sea (2002)
                      </Link>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="rainbow">
                    <AccordionTrigger className="px-3 py-2.5 text-sm font-semibold text-[#174B55]">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-[#C68A22]" />
                        Rainbow Planet
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-4 flex flex-col gap-1">
                      <Link to="/rainbow-planet" onClick={() => setMobileOpen(false)} className="py-1.5 text-sm font-medium text-[#174B55]">
                        Rainbow Planet Overview
                      </Link>
                      {[
                        ...RAINBOW_PLANET_NAV.about,
                        ...RAINBOW_PLANET_NAV.programs,
                        ...RAINBOW_PLANET_NAV.teachers,
                        ...RAINBOW_PLANET_NAV.kids,
                        ...RAINBOW_PLANET_NAV.musicAndStore,
                      ].map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="py-1 text-sm text-[#746E63] hover:text-[#174B55]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Link
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#174B55] hover:bg-[#F4EFDF]"
                >
                  Music Shop
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#174B55] hover:bg-[#F4EFDF]"
                >
                  Contact
                </Link>
                <div className="pt-3">
                  <Button asChild variant="amber" className="w-full">
                    <Link to="/schedule" onClick={() => setMobileOpen(false)}>
                      Schedule / Booking Inquiry
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
