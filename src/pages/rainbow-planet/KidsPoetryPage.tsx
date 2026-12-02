import React from 'react';
import { Feather } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const KidsPoetryPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Kids' Poetry — Rainbow Planet"
      description="Collaborative student poetry written during Rainbow Planet school workshops."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Kids', to: '/rainbow-planet/kids' },
            { label: "Kids' Poetry" },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow" className="inline-flex items-center gap-1.5">
            <Feather className="h-3.5 w-3.5" />
            <span>Student Songwriting</span>
          </Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Kids’ Poetry</h1>
          <p className="text-base text-[#746E63]">
            During Rainbow Planet residencies, classrooms write cooperative poems that Jim sets to
            music on the spot—helping young writers hear their own words come alive as songs.
          </p>
        </header>

        <Card className="p-6 sm:p-8 space-y-4">
          <CardHeader className="px-0 pt-0">
            <CardTitle>“Rainbow” — Collaborative Classroom Poem</CardTitle>
            <p className="text-xs text-[#746E63]">
              Written by elementary students in Mrs. Victoria Bien’s class (recorded on{' '}
              <em>Rainbow Garden</em>)
            </p>
          </CardHeader>
          <CardContent className="px-0 pb-0 font-display text-lg italic leading-relaxed text-[#29251F] space-y-2">
            <p>A rainbow is a beautiful thing / Makes your heart want to sing</p>
            <p>As you look into the sky / And see the colors floating by</p>
            <p>Each color is special, each color is different / Like the people of the earth</p>
            <p>When they blend together in friendship / They create a gift of tremendous worth.</p>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};
