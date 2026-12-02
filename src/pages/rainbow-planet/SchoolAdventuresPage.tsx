import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';
import { RAINBOW_PROGRAMS } from '@/data/programs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const SchoolAdventuresPage: React.FC = () => {
  const prog = RAINBOW_PROGRAMS.find((p) => p.slug === 'school-adventures')!;
  return (
    <ProgramDetailLayout
      title={prog.title}
      eyebrow="Stories From the Road"
      subtitle={prog.subtitle}
      description={prog.summary}
      image={prog.image}
      imageAlt="Rainbow Planet School Adventures"
      highlights={prog.highlights}
    >
      <Card>
        <CardHeader>
          <CardTitle>Libby School — Spokane, Washington</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm sm:text-base text-[#29251F]/85 leading-relaxed">
          <p>
            During week-long residencies, classes create friendship posters portraying kindness and
            stewardship of our fragile planet, and compose cooperative poems for Jim to set to
            music on the spot—asking students whether they hear it as a slow ballad, rock &amp;
            roll, or country tune.
          </p>
          <p>
            At Libby School, while discussing how a song &ldquo;happens,&rdquo; a student shared:
            &ldquo;I just start out with singing ‘bip bop... bip bop’ over and over again until
            words and music pop out.&rdquo; The whole class joined in singing &ldquo;bip
            bop,&rdquo; and it became a happy song all its own.
          </p>
        </CardContent>
      </Card>
    </ProgramDetailLayout>
  );
};
