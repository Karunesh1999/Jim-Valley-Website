import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, Brush, Feather, MessageCircleHeart } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const KIDS_SECTIONS = [
  {
    title: 'Coloring Pages',
    to: '/rainbow-planet/coloring-pages',
    icon: Palette,
    desc: 'Print and color 10 classic Rainbow Planet illustrations including Bunny Bounce, Friendship Train, and Unicorn Song.',
  },
  {
    title: "Kids' Art Gallery",
    to: '/rainbow-planet/kids-art',
    icon: Brush,
    desc: 'See creative drawings and paintings shared by children from Rainbow Planet workshops.',
  },
  {
    title: "Kids' Poetry",
    to: '/rainbow-planet/kids-poetry',
    icon: Feather,
    desc: 'Read poems and song verses inspired by students during school residencies.',
  },
  {
    title: 'What Kids Say',
    to: '/rainbow-planet/kids-testimonials',
    icon: MessageCircleHeart,
    desc: 'Heartwarming reflections from young learners (anonymized to protect student privacy).',
  },
];

export const KidsHubPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Kids Activity Hub — Rainbow Planet"
      description="Printable coloring pages, kids art gallery, poetry, and reflections from Rainbow Planet students."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Kids Hub' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">For Kids &amp; Families</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Kids Activity Hub</h1>
          <p className="text-base sm:text-lg text-[#746E63]">
            Welcome to the Rainbow Planet Kids Zone! Color, create, read poetry, and explore art
            inspired by friendship, nature, and imagination.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {KIDS_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <Card key={sec.to} className="flex flex-col hover:shadow-md transition-shadow">
                <CardHeader>
                  <Icon className="h-8 w-8 text-[#D96B52] mb-1" />
                  <CardTitle className="text-2xl">{sec.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between gap-4 text-sm sm:text-base text-[#746E63]">
                  <p>{sec.desc}</p>
                  <Button asChild variant="amber" className="w-fit">
                    <Link to={sec.to}>Explore {sec.title}</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </PageContainer>
  );
};
