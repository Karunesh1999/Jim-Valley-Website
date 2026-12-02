import React from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const AboutJimPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="About Jim — Rainbow Planet"
      description="Poet, Songwriter, Educator and Friend — how Jim Valley began Rainbow Planet in 1980."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'About Jim' },
          ]}
        />

        <header className="space-y-4">
          <Badge variant="rainbow">Poet, Songwriter, Educator &amp; Friend</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">About Jim Valley</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-4 text-base text-[#29251F]/90 leading-relaxed">
            <p>
              Jim’s work in schools began in 1980 when he was invited by an administrator to create a
              &ldquo;Friendship Workshop&rdquo; in a troubled school, and to write a song that would
              &ldquo;help us learn to get along.&rdquo; The song <em>Rainbow Planet</em> was born.
            </p>
            <p>
              The workshop was so successful that Jim was soon traveling to schools throughout
              Washington state where he wove children’s words and feelings into songs, helping them
              feel special about themselves. He went on to travel around the world presenting
              workshops and concerts to children, teachers, and families.
            </p>
            <p>
              Rainbow Planet Workshops help foster creativity, friendship, self-esteem, and an
              appreciation of world cultures and our planet—enlivening school communities with a
              sense of shared joy.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="default">
                <Link to="/rainbow-planet/history">Musical History</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/rainbow-planet/press">Press Archive</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/rainbow-planet/jims-garden">Jim’s Garden</Link>
              </Button>
            </div>
          </div>

          <div className="md:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-3 shadow">
              <ResponsiveImage
                assetKey="jimbio-photo.gif"
                alt="Jim Valley songwriter portrait"
                fit="natural"
                className="w-full rounded-lg"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-3 shadow">
              <ResponsiveImage
                assetKey="jimvalley1b.jpg"
                alt="Jim Valley working with Rainbow Planet students"
                fit="natural"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
