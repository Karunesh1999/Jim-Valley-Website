import React from 'react';
import { MessageCircleHeart } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const STUDENT_REFLECTIONS = [
  'Students at Bittersweet Elementary School saw their classroom poem transformed into an instant song during Jim’s assembly.',
  'At Libby School in Spokane, a student shared their songwriting secret: "I just start out with singing ‘bip bop... bip bop’ over and over again until words and music pop out"—sparking a whole-class song.',
  'Across 20 countries on 5 continents, students have welcomed Jim with hand-painted friendship posters, poems, and singalongs.',
];

export const KidsTestimonialsPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="What Kids Say — Rainbow Planet"
      description="Reflections and stories from students who participated in Rainbow Planet workshops (with student privacy protected)."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Kids', to: '/rainbow-planet/kids' },
            { label: 'What Kids Say' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Student Voices</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">What Kids Say</h1>
          <p className="text-base text-[#746E63]">
            Memorable moments and student reactions from Rainbow Planet school visits. To protect
            children’s privacy, no personal student names or identifying details are published.
          </p>
        </header>

        <div className="space-y-4">
          {STUDENT_REFLECTIONS.map((text, idx) => (
            <Card key={idx}>
              <CardContent className="p-6 flex items-start gap-3">
                <MessageCircleHeart className="h-5 w-5 shrink-0 text-[#D96B52] mt-0.5" />
                <p className="text-base text-[#29251F]/90 leading-relaxed">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
