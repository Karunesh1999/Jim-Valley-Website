import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Disc3, ExternalLink, ListMusic, Play, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import type { Album } from '@/data/albums';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { StreamingLinks } from './StreamingLinks';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface MusicPlayerProps {
  albums: Album[];
  selectedIndex: number;
  onSelectIndex: (idx: number) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  albums,
  selectedIndex,
  onSelectIndex,
}) => {
  const album = albums[selectedIndex] ?? albums[0];
  const tracks = album.tracks && album.tracks.length > 0 ? album.tracks : [];
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  const handlePrevAlbum = () => {
    setActiveTrackIdx(0);
    setShowVideo(false);
    onSelectIndex((selectedIndex - 1 + albums.length) % albums.length);
  };

  const handleNextAlbum = () => {
    setActiveTrackIdx(0);
    setShowVideo(false);
    onSelectIndex((selectedIndex + 1) % albums.length);
  };

  return (
    <div className="rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-6 shadow-md space-y-6">
      <div className="flex items-center justify-between gap-2 border-b border-[#DCD3BE] pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C68A22]">
          <Disc3 className="h-4 w-4 animate-spin" style={{ animationDuration: '12s' }} />
          <span>Featured Album Showcase</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={handlePrevAlbum} aria-label="Previous album">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={handleNextAlbum} aria-label="Next album">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Album Cover or Authorized YouTube Embed */}
      <div className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#25201C] aspect-square">
        {showVideo && album.youtubeEmbed ? (
          <iframe
            src={album.youtubeEmbed}
            title={`${album.title} official video`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <ResponsiveImage
            assetKey={album.coverImage}
            alt={`${album.title} cover`}
            fit="contain"
            className="h-full w-full bg-[#F4EFDF] p-2"
            priority
          />
        )}
      </div>

      {/* Metadata */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{album.year}</Badge>
          {album.price && <Badge variant="amber">{album.price} CD</Badge>}
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#174B55]">{album.title}</h3>
        <p className="text-sm text-[#746E63]">{album.subtitle}</p>
        <p className="text-sm text-[#29251F]/90 leading-relaxed">{album.description}</p>
      </div>

      {/* Tracklist (if verified in source) */}
      {tracks.length > 0 ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#174B55]">
            <ListMusic className="h-4 w-4 text-[#C68A22]" />
            <span>Verified Tracklist ({tracks.length} tracks)</span>
          </div>
          <div className="max-h-52 overflow-y-auto rounded-lg border border-[#DCD3BE] bg-[#F4EFDF]/70 divide-y divide-[#DCD3BE]/60">
            {tracks.map((track, idx) => (
              <button
                key={track}
                type="button"
                onClick={() => setActiveTrackIdx(idx)}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                  activeTrackIdx === idx
                    ? 'bg-[#174B55] text-[#FCFAF3] font-medium'
                    : 'hover:bg-[#F4EFDF] text-[#29251F]'
                }`}
              >
                <span className="truncate">
                  <span className="mr-2.5 text-xs opacity-70">{String(idx + 1).padStart(2, '0')}</span>
                  {track}
                </span>
                {activeTrackIdx === idx && (
                  <span className="text-[11px] uppercase tracking-wider text-[#D5AD62]">Selected</span>
                )}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-[#DCD3BE] bg-[#F4EFDF]/70 p-3.5 text-xs text-[#746E63]">
          Full track playback is available on authorized streaming platforms below.
        </div>
      )}

      {/* Authorized Video / Streaming Actions */}
      <div className="space-y-3 pt-2 border-t border-[#DCD3BE]">
        <div className="flex flex-wrap gap-2">
          {album.youtubeEmbed && (
            <Button
              type="button"
              variant={showVideo ? 'secondary' : 'amber'}
              size="sm"
              onClick={() => setShowVideo(!showVideo)}
            >
              <Play className="h-3.5 w-3.5" />
              <span>{showVideo ? 'Show Album Cover' : 'Watch Official Video'}</span>
            </Button>
          )}
          <Button asChild size="sm" variant="default">
            <Link to={`/music/${album.slug}`}>
              <span>Full Album Page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </Button>
          {album.price && (
            <Button asChild size="sm" variant="outline">
              <Link to={album.category === 'adult-contemporary' ? '/shop' : '/rainbow-planet/store'}>
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Order CD</span>
              </Link>
            </Button>
          )}
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#746E63]">
            Official Streaming Platforms
          </p>
          <StreamingLinks links={album.streamingLinks} />
        </div>
      </div>
    </div>
  );
};
