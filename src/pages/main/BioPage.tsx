import React from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { BIOGRAPHY_SECTIONS } from '@/data/biography';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const BioPage: React.FC = () => {
  return (
    <PageContainer
      title="Biography — A Saga of Rock, Roll... and Rainbows"
      description="The complete editorial biography of Jim Valley: Early Days, The Viceroys, Don & The Goodtimes, Paul Revere & The Raiders, Rainbow Planet, Rolling Sea, and Jim Valley Project."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Biography' }]} />

        {/* Header */}
        <header className="max-w-3xl space-y-4 border-b border-[#DCD3BE] pb-10">
          <Badge variant="amber">Biography</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            A Saga of Rock, Roll... and Rainbows
          </h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            Singer, songwriter, musician, rock and roller, teen idol, television star, philosopher,
            educator, adventurer, world traveler, father, grandfather, and gardener—Jim Valley has
            taken a long and winding road discovering the color and magic of life.
          </p>
        </header>

        {/* Alternating Editorial Sections */}
        <div className="mt-14 space-y-16">
          {BIOGRAPHY_SECTIONS.map((section, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article
                key={section.id}
                id={section.id}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-7 space-y-4 ${isEven ? '' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-3">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C68A22]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C68A22]">
                      {section.era}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#174B55]">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-base text-[#29251F]/90 leading-relaxed">
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>

                {section.image && (
                  <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-1'}`}>
                    <figure className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-3 shadow-md">
                      <div className="overflow-hidden rounded-lg bg-[#F4EFDF]">
                        <ResponsiveImage
                          assetKey={section.image}
                          alt={section.imageCaption || section.title}
                          fit="natural"
                          className="w-full"
                          imgClassName="max-h-[460px] w-full object-cover object-top"
                        />
                      </div>
                      {section.imageCaption && (
                        <figcaption className="mt-2.5 px-1 text-xs italic text-[#746E63]">
                          {section.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-8">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#174B55]">
              Explore the Interactive Timeline
            </h3>
            <p className="text-sm text-[#746E63] mt-1">
              Follow every milestone from 1953 to 2025 in chronological order.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="default">
              <Link to="/journey">View Journey Timeline</Link>
            </Button>
            <Button asChild variant="amber">
              <Link to="/music">Listen to Discography</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
