import React from 'react';
import { ExternalLink, Music2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StreamingLinksProps {
  links: {
    spotify?: string;
    appleMusic?: string;
    amazonMusic?: string;
    tidal?: string;
    youtube?: string;
  };
}

export const StreamingLinks: React.FC<StreamingLinksProps> = ({ links }) => {
  const platforms = [
    { label: 'Spotify', url: links.spotify },
    { label: 'Apple Music', url: links.appleMusic },
    { label: 'Amazon Music', url: links.amazonMusic },
    { label: 'Tidal', url: links.tidal },
    { label: 'YouTube', url: links.youtube },
  ].filter((p) => Boolean(p.url));

  if (platforms.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {platforms.map((p) => (
        <Button key={p.label} asChild variant="outline" size="sm">
          <a href={p.url} target="_blank" rel="noreferrer">
            <Music2 className="h-3.5 w-3.5 text-[#C68A22]" />
            <span>{p.label}</span>
            <ExternalLink className="h-3 w-3 opacity-65" />
          </a>
        </Button>
      ))}
    </div>
  );
};
