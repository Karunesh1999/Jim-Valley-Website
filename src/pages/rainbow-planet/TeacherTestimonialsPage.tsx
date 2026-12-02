import React from 'react';
import { Quote } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const TEACHER_QUOTES = [
  {
    quote:
      'Jim brings something special to our schools—music, song, dance, poetry and a sense of community and friendship.',
    source: 'Rainbow Planet Educator Review',
  },
  {
    quote:
      'Jim Valley spent a week in my school. Each student participated in a large group assembly and each classroom wrote cooperative poetry.',
    source: 'School Residency Host Teacher',
  },
  {
    quote:
      'I enjoy listening to Jim’s music and playing it for my students. The songs are happy and silly, uplifting and inspirational. The "Rainbow" song reminds us that together we can do more than we can do alone.',
    source: 'Victoria Bien, Classroom Teacher',
  },
];

export const TeacherTestimonialsPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="What Teachers Say — Rainbow Planet"
      description="Verified educator reflections on Jim Valley's Rainbow Planet school assemblies and residencies."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Teachers', to: '/rainbow-planet/teachers' },
            { label: 'What Teachers Say' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Educator Voices</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">What Teachers Say</h1>
          <p className="text-base text-[#746E63]">
            Verified feedback from teachers and school communities who have hosted Rainbow Planet
            workshops and assemblies.
          </p>
        </header>

        <div className="space-y-6">
          {TEACHER_QUOTES.map((item, idx) => (
            <Card key={idx}>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <Quote className="h-6 w-6 text-[#4D8B55]" />
                <blockquote className="font-display text-xl italic text-[#29251F] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#746E63]">
                  — {item.source}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
