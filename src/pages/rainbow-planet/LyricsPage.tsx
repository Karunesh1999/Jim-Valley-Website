import React, { useState } from 'react';
import { Search, ExternalLink, FileText } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SONG_LYRICS_INDEX } from '@/data/resources';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const LyricsPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = SONG_LYRICS_INDEX.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.album.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PageContainer
      rainbow
      title="Song Lyrics Index — Rainbow Planet"
      description="Searchable index of Rainbow Planet song lyric resources with links to authorized originals."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Teachers', to: '/rainbow-planet/teachers' },
            { label: 'Song Lyrics' },
          ]}
        />

        <header className="space-y-4">
          <Badge variant="rainbow">Teacher Resources</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Song Lyrics Index</h1>
          <p className="text-base text-[#746E63]">
            Search songs across Jim Valley’s Rainbow Planet albums. To respect copyright, each
            entry links directly to its authorized resource on rainbowplanet.com, or download the
            authorized <em>Rainbow Dreams</em> PDF lyric sheet below.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#746E63]" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by song title or album..."
                className="pl-9"
              />
            </div>
            <Button asChild variant="outline">
              <a
                href="/assets/pdfs/rainbow-planet/rainbowdreamslyrics.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <FileText className="h-4 w-4" />
                <span>Rainbow Dreams Lyrics (PDF)</span>
              </a>
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((song) => (
            <Card key={song.title}>
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif font-semibold text-[#174B55]">{song.title}</p>
                  <p className="text-xs text-[#746E63]">{song.album}</p>
                </div>
                <Button asChild size="sm" variant="outline">
                  <a href={song.sourceUrl} target="_blank" rel="noreferrer">
                    <span>View</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
