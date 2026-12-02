import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { AlbumCard } from '@/components/music/AlbumCard';
import { ALBUMS } from '@/data/albums';
import { Badge } from '@/components/ui/badge';

export const ChildrensCdsPage: React.FC = () => {
  const kidsAlbums = ALBUMS.filter((a) => a.category === 'rainbow-planet');

  return (
    <PageContainer
      rainbow
      title="Children's Music CDs — Rainbow Planet"
      description="Explore all Rainbow Planet children's music CDs by Jim Valley."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: "Children's Music CDs" },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Parent’s Choice Award-Winning Series</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Children’s Music CDs
          </h1>
          <p className="text-base text-[#746E63]">
            Six acclaimed Rainbow Planet albums plus archival children’s releases—designed for
            classroom singalongs, movement, and family listening.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {kidsAlbums.map((album) => (
            <AlbumCard key={album.slug} album={album} />
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
