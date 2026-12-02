import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, Image as ImageIcon, Music, Quote, Footprints } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TEACHER_SECTIONS = [
  {
    title: 'Song Lyrics Index',
    to: '/rainbow-planet/lyrics',
    icon: Music,
    desc: 'Searchable directory of Rainbow Planet songs with links to original authorized lyric pages.',
  },
  {
    title: 'Song Movements',
    to: '/rainbow-planet/movements',
    icon: Footprints,
    desc: 'Illustrated movement sheets for Hand Jive, Penguins, Splish Splash, and Joy-oy-oy.',
  },
  {
    title: 'Lesson Plans & PDFs',
    to: '/rainbow-planet/lesson-plans',
    icon: FileText,
    desc: 'Poetry writing activities, workshop format guides, and downloadable classroom PDFs.',
  },
  {
    title: 'Classroom Posters',
    to: '/rainbow-planet/posters',
    icon: ImageIcon,
    desc: 'Gallery of welcoming school posters created by students and teachers.',
  },
  {
    title: 'What Teachers Say',
    to: '/rainbow-planet/teacher-testimonials',
    icon: Quote,
    desc: 'Verified reflections from educators who hosted Rainbow Planet residencies.',
  },
];

export const TeachersHubPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Teacher Resources Hub — Rainbow Planet"
      description="Classroom resources for teachers: song lyrics index, movement sheets, lesson plans, posters, and educator testimonials."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Teachers Hub' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow" className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            <span>For Educators</span>
          </Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Teacher Resources Hub
          </h1>
          <p className="text-base sm:text-lg text-[#746E63]">
            Tools to prepare students for a Rainbow Planet visit and integrate music, movement,
            poetry, and character education into your classroom.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEACHER_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <Card key={sec.to} className="flex flex-col hover:shadow-md transition-shadow">
                <CardHeader>
                  <Icon className="h-7 w-7 text-[#4D8B55] mb-1" />
                  <CardTitle className="text-xl">{sec.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between gap-4 text-sm text-[#746E63]">
                  <p>{sec.desc}</p>
                  <Button asChild size="sm" variant="default" className="w-fit">
                    <Link to={sec.to}>Open Resource</Link>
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
