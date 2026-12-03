import React from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const RainbowHomePage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Rainbow Planet Home"
      description="Bringing the joy and magic of music to children everywhere — Rainbow Planet by Jim Valley."
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Home' },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Badge variant="rainbow">Welcome to Rainbow Planet</Badge>
            <h1 className="font-serif text-hero font-bold text-[#174B55]">
              Bringing the Joy &amp; Magic of Music to Children Everywhere
            </h1>
            <p className="text-base text-[#29251F]/85 leading-relaxed">
              Jim Valley, a Parent’s Choice award winner, is a musician, composer, entertainer, and
              world-renowned performing artist. Across a thirty-plus-year career, he has created
              numerous albums, books, a musical play, and a DVD—touted by educators as an
              International Troubadour bringing music and motion to twenty countries on five
              continents.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="default">
                <Link to="/rainbow-planet/about-jim">About Jim</Link>
              </Button>
              <Button asChild variant="amber">
                <Link to="/rainbow-planet/videos">Watch Videos</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-[#25201C]">
                <iframe
                  src="https://www.youtube.com/embed/fYJ5AhU2v1E"
                  title="The Rainbow Planet Experience"
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
              <CardContent className="p-4 flex items-center justify-between text-xs text-[#746E63]">
                <span>The Rainbow Planet Experience — Official Video</span>
                <Link to="/rainbow-planet/media" className="text-[#174B55] font-medium hover:underline">
                  More Media
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-4">
          <ResponsiveImage
            assetKey="top.jpg"
            alt="Jim Valley's Rainbow Planet banner"
            className="w-full rounded-lg"
            imgClassName="object-contain"
          />
        </div>
      </div>
    </PageContainer>
  );
};
