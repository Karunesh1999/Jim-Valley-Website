import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';
import { RAINBOW_PROGRAMS } from '@/data/programs';

export const SchoolAssembliesPage: React.FC = () => {
  const prog = RAINBOW_PROGRAMS.find((p) => p.slug === 'school-assemblies')!;
  return (
    <ProgramDetailLayout
      title={prog.title}
      eyebrow="School Programs"
      subtitle={prog.subtitle}
      description={prog.summary}
      image={prog.image}
      imageAlt="Rainbow Planet School Assembly"
      highlights={prog.highlights}
    />
  );
};
