import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';
import { RAINBOW_PROGRAMS } from '@/data/programs';

export const SchoolWorkshopsPage: React.FC = () => {
  const prog = RAINBOW_PROGRAMS.find((p) => p.slug === 'school-workshops')!;
  return (
    <ProgramDetailLayout
      title={prog.title}
      eyebrow="School Residencies"
      subtitle={prog.subtitle}
      description={prog.summary}
      image={prog.image}
      imageAlt="Rainbow Planet School Workshops"
      highlights={prog.highlights}
      pdfUrl={prog.pdfLink}
      pdfLabel="Download Workshop Format (PDF)"
    />
  );
};
