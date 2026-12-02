import React from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { StreamingLinks } from '@/components/music/StreamingLinks';
import { STREAMING_PLATFORMS } from '@/data/navigation';
import { ALBUMS } from '@/data/albums';
import { AlbumCard } from '@/components/music/AlbumCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const SampleMusicPage: React.FC = () => {
  const featured = ALBUMS.filter((a) => a.category === 'rainbow-planet').slice(0, 6);

  return (
    <PageContainer
      rainbow
      title="Sample Jim's Music — Rainbow Planet"
      description="Listen to Jim Valley's Rainbow Planet children's music on official streaming platforms."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: "Sample Jim's Music" },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Listen Online</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Sample Jim’s Music
          </h1>
          <p className="text-base text-[#746E63]">
            Stream Jim Valley’s Rainbow Planet and adult contemporary catalog on Spotify, Apple
            Music, Amazon Music, Tidal, and YouTube.
          </p>
          <StreamingLinks
            links={{
              spotify: STREAMING_PLATFORMS.spotify,
              appleMusic: STREAMING_PLATFORMS.appleMusic,
              amazonMusic: STREAMING_PLATFORMS.amazonMusic,
              tidal: STREAMING_PLATFORMS.tidal,
              youtube: STREAMING_PLATFORMS.youtubeChannel,
            }}
          />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((album) => (
            <AlbumCard key={album.slug} album={album} />
          ))}
        </div>

        <div className="text-center pt-4">
          <Button asChild variant="default" size="lg">
            <Link to="/music">Open Full Discography &amp; Player</Link>
          </Button>
        </div>
      </div>
    </PageContainer>
  );
};
