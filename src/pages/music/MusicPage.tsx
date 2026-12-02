import React, { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ALBUMS } from '@/data/albums';
import { STREAMING_PLATFORMS } from '@/data/navigation';
import { MusicPlayer } from '@/components/music/MusicPlayer';
import { AlbumCard } from '@/components/music/AlbumCard';
import { StreamingLinks } from '@/components/music/StreamingLinks';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const MusicPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const adultAlbums = ALBUMS.filter((a) => a.category === 'adult-contemporary');
  const rainbowAlbums = ALBUMS.filter((a) => a.category === 'rainbow-planet');

  return (
    <PageContainer
      title="Music & Discography"
      description="Explore Jim Valley's adult contemporary albums (Hidden Gems, Toward the Sacred, Sit Upon the Moon, A Garden Faire, Rolling Sea) and Rainbow Planet children's music series."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Music & Discography' }]} />

        <header className="max-w-3xl space-y-4 mb-10">
          <Badge variant="amber">Discography</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Music &amp; Discography
          </h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            From adult contemporary folk-rock and solo piano to award-winning Rainbow Planet
            children’s albums. Select any album to preview its verified tracklist, credits, and
            official streaming links.
          </p>
          <div className="pt-1">
            <StreamingLinks
              links={{
                spotify: STREAMING_PLATFORMS.spotify,
                appleMusic: STREAMING_PLATFORMS.appleMusic,
                amazonMusic: STREAMING_PLATFORMS.amazonMusic,
                tidal: STREAMING_PLATFORMS.tidal,
                youtube: STREAMING_PLATFORMS.youtubeChannel,
              }}
            />
          </div>
        </header>

        {/* Two-Column Desktop Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left: Featured Music Showcase */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <MusicPlayer
              albums={ALBUMS}
              selectedIndex={selectedIndex}
              onSelectIndex={setSelectedIndex}
            />
          </div>

          {/* Right: Album Collection Grid */}
          <div className="lg:col-span-7 space-y-6">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All Releases ({ALBUMS.length})</TabsTrigger>
                <TabsTrigger value="adult">Adult Contemporary ({adultAlbums.length})</TabsTrigger>
                <TabsTrigger value="rainbow">Rainbow Planet ({rainbowAlbums.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {ALBUMS.map((album) => (
                    <AlbumCard key={album.slug} album={album} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="adult">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {adultAlbums.map((album) => (
                    <AlbumCard key={album.slug} album={album} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="rainbow">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {rainbowAlbums.map((album) => (
                    <AlbumCard key={album.slug} album={album} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
