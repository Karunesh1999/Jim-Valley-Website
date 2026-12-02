import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';
import { RAINBOW_PROGRAMS } from '@/data/programs';
import { ImageGallery } from '@/components/common/ImageGallery';

const CONCERT_GALLERY = [
  { image: 'nightconcert.jpg', title: 'Family Evening Concert' },
  { image: 'concert2.jpg', title: 'Community Concert Performance' },
  { image: 'columbiaconcert.jpg', title: 'Columbia Concert' },
  { image: 'maritime-gig-2.jpg', title: 'Maritime Gig Performance' },
];

export const FamilyConcertsPage: React.FC = () => {
  const prog = RAINBOW_PROGRAMS.find((p) => p.slug === 'family-concerts')!;
  return (
    <ProgramDetailLayout
      title={prog.title}
      eyebrow="Community & Family Events"
      subtitle={prog.subtitle}
      description={prog.summary}
      image={prog.image}
      imageAlt="Jim Valley Family Concert"
      highlights={prog.highlights}
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#174B55]">Concert Photography</h2>
        <ImageGallery items={CONCERT_GALLERY} columns={2} />
      </section>
    </ProgramDetailLayout>
  );
};
