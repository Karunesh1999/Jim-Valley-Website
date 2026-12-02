import React from 'react';
import { Globe } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ImageGallery } from '@/components/common/ImageGallery';
import { Badge } from '@/components/ui/badge';

const TRAVEL_STOPS = [
  {
    image: 'welcometobolivia.gif',
    title: 'Bolivia — South America',
    caption: 'Welcome poster from Jim Valley’s Rainbow Planet school workshops in Bolivia.',
  },
  {
    image: 'poster_kuwait.jpg',
    title: 'Kuwait — Middle East',
    caption: 'Welcome banner from students in Kuwait.',
  },
  {
    image: 'angkorwat1.jpg',
    title: 'Southeast Asia & International Travels',
    caption: 'Jim Valley at Angkor Wat during his international journeys.',
  },
  {
    image: 'jim-at-maui.gif',
    title: 'Maui, Hawaii',
    caption: 'Leading a Rainbow Planet children’s workshop in Maui.',
  },
];

export const TraveloguePage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Travelogue — 20 Countries on 5 Continents"
      description="Follow Jim Valley's international Rainbow Planet travels across 20 countries on 5 continents."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Travelogue' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow" className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" />
            <span>International Troubadour</span>
          </Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Travelogue</h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            Touted by educators as an International Troubadour, Jim Valley has brought the magic of
            music and motion to children in 20 countries on 5 continents—including the United
            States, Bolivia, Russia, India, Egypt, Saudi Arabia, Kuwait, Dubai (U.A.E.), and Japan.
          </p>
        </header>

        <ImageGallery items={TRAVEL_STOPS} columns={2} />
      </div>
    </PageContainer>
  );
};
