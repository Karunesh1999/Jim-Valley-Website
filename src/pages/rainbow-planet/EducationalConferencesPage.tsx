import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';
import { RAINBOW_PROGRAMS } from '@/data/programs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ARCHIVED_CONFERENCES = [
  '2006 Keynote Speaker — Gifted and Special Ed State Conference (Sun Valley, ID)',
  '2005 Keynote Speaker — Early Childhood / Librarian Teachers Conference, NESA (Dubai, U.A.E.)',
  '2004 Keynote Speaker — KTOTS, Kindergarten Teachers of Texas (Houston, TX)',
];

export const EducationalConferencesPage: React.FC = () => {
  const prog = RAINBOW_PROGRAMS.find((p) => p.slug === 'educational-conferences')!;
  return (
    <ProgramDetailLayout
      title={prog.title}
      eyebrow="Keynotes & Educator Training"
      subtitle={prog.subtitle}
      description={prog.summary}
      image={prog.image}
      imageAlt="Jim Valley Educational Conference Keynote"
      highlights={prog.highlights}
    >
      <Card>
        <CardHeader>
          <CardTitle>Selected Historical Keynote Appearances</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#746E63]">
            {ARCHIVED_CONFERENCES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </ProgramDetailLayout>
  );
};
