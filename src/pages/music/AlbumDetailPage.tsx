import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, ShoppingBag, Quote, ListMusic } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { StreamingLinks } from '@/components/music/StreamingLinks';
import { AlbumCard } from '@/components/music/AlbumCard';
import { ALBUMS, getAlbumBySlug } from '@/data/albums';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const AlbumDetailPage: React.FC = () => {
  const { albumSlug } = useParams<{ albumSlug: string }>();
  const album = albumSlug ? getAlbumBySlug(albumSlug) : undefined;

  if (!album) {
    return (
      <PageContainer title="Album Not Found">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
          <h1 className="font-serif text-3xl font-bold text-[#174B55]">Album Not Found</h1>
          <p className="text-[#746E63]">
            The requested album could not be found in Jim Valley’s discography.
          </p>
          <Button asChild>
            <Link to="/music">Back to Discography</Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  const related = ALBUMS.filter((a) => a.slug !== album.slug && a.category === album.category).slice(0, 3);

  return (
    <PageContainer
      title={`${album.title} (${album.year})`}
      description={album.description}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <Breadcrumbs
          items={[
            { label: 'Music & Discography', to: '/music' },
            { label: album.title },
          ]}
        />

        {/* Top Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-3 shadow-lg">
              <ResponsiveImage
                assetKey={album.coverImage}
                alt={`${album.title} front cover`}
                fit="contain"
                className="aspect-square w-full rounded-xl bg-[#F4EFDF]"
                priority
              />
            </div>
            {album.backCoverImage && (
              <div className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-2">
                <ResponsiveImage
                  assetKey={album.backCoverImage}
                  alt={`${album.title} back cover`}
                  fit="contain"
                  className="aspect-square w-full rounded-lg bg-[#F4EFDF]"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="amber">{album.year}</Badge>
              <Badge variant="secondary">
                {album.category === 'adult-contemporary' ? 'Adult Contemporary' : 'Rainbow Planet Series'}
              </Badge>
            </div>

            <h1 className="font-serif text-hero font-bold text-[#174B55]">{album.title}</h1>
            <p className="font-display text-xl italic text-[#235F68]">{album.subtitle}</p>
            <p className="text-base text-[#29251F]/90 leading-relaxed">{album.description}</p>

            {/* Buy / Press Release Actions */}
            <div className="flex flex-wrap gap-3">
              {album.price && (
                <Button asChild variant="amber" size="lg">
                  <Link to={album.category === 'adult-contemporary' ? '/shop' : '/rainbow-planet/store'}>
                    <ShoppingBag className="h-4 w-4" />
                    <span>Buy CD ({album.price})</span>
                  </Link>
                </Button>
              )}
              {album.pressReleasePdf && (
                <Button asChild variant="outline" size="lg">
                  <a href={album.pressReleasePdf} target="_blank" rel="noreferrer">
                    <FileText className="h-4 w-4" />
                    <span>Press Release (PDF)</span>
                  </a>
                </Button>
              )}
              <Button asChild variant="ghost" size="lg">
                <Link to="/music">
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Albums</span>
                </Link>
              </Button>
            </div>

            {album.availability && (
              <p className="text-xs text-[#746E63]">{album.availability}</p>
            )}

            {/* Streaming Links */}
            <div className="space-y-2 border-t border-[#DCD3BE] pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#746E63]">
                Stream on Official Platforms
              </p>
              <StreamingLinks links={album.streamingLinks} />
            </div>

            {/* Verified Tracklist */}
            {album.tracks && album.tracks.length > 0 && (
              <div className="space-y-3 border-t border-[#DCD3BE] pt-5">
                <h2 className="font-serif text-xl font-bold text-[#174B55] flex items-center gap-2">
                  <ListMusic className="h-5 w-5 text-[#C68A22]" />
                  <span>Tracklist</span>
                </h2>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {album.tracks.map((track, idx) => (
                    <li
                      key={track}
                      className="flex items-center gap-2.5 rounded-lg border border-[#DCD3BE] bg-[#FCFAF3] px-3.5 py-2 text-sm"
                    >
                      <span className="text-xs font-semibold text-[#C68A22]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{track}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Credits */}
            {album.credits && album.credits.length > 0 && (
              <div className="space-y-2 border-t border-[#DCD3BE] pt-5">
                <h2 className="font-serif text-xl font-bold text-[#174B55]">Album Credits</h2>
                <ul className="space-y-1.5 text-sm text-[#746E63]">
                  {album.credits.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reviews */}
            {album.reviews && album.reviews.length > 0 && (
              <div className="space-y-3 border-t border-[#DCD3BE] pt-5">
                <h2 className="font-serif text-xl font-bold text-[#174B55]">Reviews</h2>
                {album.reviews.map((r, idx) => (
                  <Card key={idx}>
                    <CardContent className="p-5 space-y-2">
                      <Quote className="h-5 w-5 text-[#C68A22]" />
                      <p className="font-display text-lg italic text-[#29251F]">&ldquo;{r.quote}&rdquo;</p>
                      {r.author && (
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#746E63]">
                          — {r.author}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Official YouTube Embed */}
            {album.youtubeEmbed && (
              <div className="space-y-3 border-t border-[#DCD3BE] pt-5">
                <h2 className="font-serif text-xl font-bold text-[#174B55]">Official Video</h2>
                <div className="aspect-video overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#25201C]">
                  <iframe
                    src={album.youtubeEmbed}
                    title={`${album.title} video`}
                    className="h-full w-full"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Albums */}
        {related.length > 0 && (
          <section className="border-t border-[#DCD3BE] pt-12 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#174B55]">More Albums</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <AlbumCard key={item.slug} album={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageContainer>
  );
};
