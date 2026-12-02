import React from 'react';
import { Flower2 } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ImageGallery } from '@/components/common/ImageGallery';
import { Badge } from '@/components/ui/badge';

const GARDEN_PHOTOS = [
  {
    image: '2011-garden1.jpg',
    title: 'Zinnias in Jim’s Garden',
    caption: 'Zinnias are really what got Jim started creating a flower garden back in 1980.',
  },
  {
    image: '2011-garden2.jpg',
    title: 'Lupine Sloping Down to the Sea',
    caption: 'Lupine at the top of the garden, sloping down toward Puget Sound.',
  },
  {
    image: '2011-garden3.jpg',
    title: 'Rhododendrons',
    caption: 'Rhododendrons — the State Flower of Washington.',
  },
  {
    image: 'gateway.jpg',
    title: '2011 Gig Harbor Garden Tour Feature',
    caption: 'Featured in the Peninsula Gateway (June 2011).',
  },
];

export const JimsGardenPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Jim's Garden — Rainbow Planet"
      description="Explore Jim Valley's Gig Harbor flower garden, featured on the 2011 Gig Harbor Garden Tour and the inspiration for Rainbow Garden."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: "Jim's Garden" },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow" className="inline-flex items-center gap-1.5">
            <Flower2 className="h-3.5 w-3.5" />
            <span>Nature &amp; Stewardship</span>
          </Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Jim’s Garden</h1>
          <p className="text-base sm:text-lg text-[#29251F]/85 leading-relaxed">
            &ldquo;One of my greatest joys apart from creating with children is playing in the
            garden. For 30 years growing and tending flowers, shrubs and trees has brought such
            pleasure, relaxation and beauty to my life.&rdquo;
          </p>
          <p className="text-sm text-[#746E63]">
            In June 2011, Jim’s garden was featured as part of the Gig Harbor Garden Tour and also
            inspired his children’s album <em>Rainbow Garden</em>.
          </p>
        </header>

        <ImageGallery items={GARDEN_PHOTOS} columns={2} />
      </div>
    </PageContainer>
  );
};
