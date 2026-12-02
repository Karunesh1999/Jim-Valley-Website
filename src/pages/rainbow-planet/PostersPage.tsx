import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ImageGallery } from '@/components/common/ImageGallery';
import { TEACHER_POSTERS } from '@/data/resources';
import { Badge } from '@/components/ui/badge';

export const PostersPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="School Posters — Rainbow Planet"
      description="Examples of welcome posters and classroom art created by students for Jim Valley's school visits."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Teachers', to: '/rainbow-planet/teachers' },
            { label: 'Posters' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Classroom &amp; Hallway Art</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Posters</h1>
          <p className="text-base text-[#746E63]">
            Examples of posters students and teachers created to welcome Jim Valley to their
            schools around the world. Click any poster to view full size.
          </p>
        </header>

        <ImageGallery items={TEACHER_POSTERS} columns={3} />
      </div>
    </PageContainer>
  );
};
