import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { VERIFIED_VIDEOS } from '@/data/resources';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

export const RainbowVideosPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Videos — Rainbow Planet"
      description="Watch Rainbow Planet workshop videos, Jim's Garden, and classic 1960s Raiders television clips."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Videos' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Video Gallery</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Rainbow Planet Videos
          </h1>
          <p className="text-base text-[#746E63]">
            Workshop highlights, garden inspirations, and archival performance videos from Jim
            Valley’s official YouTube embeds.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VERIFIED_VIDEOS.map((vid) => (
            <Card key={vid.id} className="overflow-hidden">
              <div className="aspect-video bg-[#25201C]">
                <iframe
                  src={`https://www.youtube.com/embed/${vid.id}`}
                  title={vid.title}
                  className="h-full w-full"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
              <CardHeader className="p-4">
                <Badge variant="secondary" className="w-fit mb-1">{vid.category}</Badge>
                <CardTitle className="text-base">{vid.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
