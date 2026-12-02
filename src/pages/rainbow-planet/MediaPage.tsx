import React from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { VERIFIED_VIDEOS } from '@/data/resources';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

export const MediaPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Rainbow Planet Media"
      description="Official media, videos, and press coverage for Jim Valley and Rainbow Planet."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Media' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Media &amp; Broadcasts</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Media</h1>
          <p className="text-base text-[#746E63]">
            Watch official Rainbow Planet workshop highlights, television appearances, and concert
            clips, or browse the archived press articles.
          </p>
          <Button asChild variant="outline">
            <Link to="/rainbow-planet/press">View Press Archive</Link>
          </Button>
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
