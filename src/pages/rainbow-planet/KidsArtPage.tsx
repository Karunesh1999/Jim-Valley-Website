import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ImageGallery } from '@/components/common/ImageGallery';
import { KIDS_ART_GALLERY } from '@/data/resources';
import { Badge } from '@/components/ui/badge';

export const KidsArtPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Kids' Art Gallery — Rainbow Planet"
      description="Artwork created by children inspired by Rainbow Planet songs and school workshops."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Kids', to: '/rainbow-planet/kids' },
            { label: "Kids' Art Gallery" },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Student Creativity</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Kids’ Art Gallery</h1>
          <p className="text-base text-[#746E63]">
            Drawings and paintings shared by students during Rainbow Planet school visits—celebrating
            diversity, friendship, nature, and imagination.
          </p>
        </header>

        <ImageGallery items={KIDS_ART_GALLERY} columns={3} />
      </div>
    </PageContainer>
  );
};
