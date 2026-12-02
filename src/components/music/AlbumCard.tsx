import React from 'react';
import { Link } from 'react-router-dom';
import { Disc3, ExternalLink, ShoppingBag } from 'lucide-react';
import type { Album } from '@/data/albums';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const AlbumCard: React.FC<{ album: Album }> = ({ album }) => {
  return (
    <Card className="flex flex-col overflow-hidden group hover:shadow-lg transition-all duration-300">
      <Link to={`/music/${album.slug}`} className="block relative aspect-square bg-[#F4EFDF] overflow-hidden p-2">
        <ResponsiveImage
          assetKey={album.coverImage}
          alt={`${album.title} album cover`}
          fit="contain"
          className="h-full w-full rounded-md"
          imgClassName="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge variant={album.category === 'adult-contemporary' ? 'default' : 'rainbow'}>
            {album.year}
          </Badge>
        </div>
      </Link>

      <CardHeader className="pb-2">
        <CardTitle className="text-xl leading-snug">
          <Link to={`/music/${album.slug}`} className="hover:text-[#C68A22] transition-colors">
            {album.title}
          </Link>
        </CardTitle>
        <p className="text-xs font-medium text-[#746E63]">{album.subtitle}</p>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm text-[#29251F]/85 line-clamp-3 leading-relaxed">
          {album.description}
        </p>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 pt-2 border-t border-[#DCD3BE]/60">
        <Button asChild size="sm" variant="default" className="flex-1">
          <Link to={`/music/${album.slug}`}>
            <Disc3 className="h-4 w-4" />
            <span>View Details</span>
          </Link>
        </Button>
        {album.streamingLinks.spotify && (
          <Button asChild size="sm" variant="outline">
            <a href={album.streamingLinks.spotify} target="_blank" rel="noreferrer">
              <span>Spotify</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        )}
        {album.price && (
          <Button asChild size="sm" variant="amber">
            <Link to={album.category === 'adult-contemporary' ? '/shop' : '/rainbow-planet/store'}>
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{album.price}</span>
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
