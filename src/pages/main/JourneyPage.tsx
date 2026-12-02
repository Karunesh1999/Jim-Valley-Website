import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { TIMELINE_MILESTONES } from '@/data/timeline';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const JourneyPage: React.FC = () => {
  return (
    <PageContainer
      title="Jim Valley's Journey"
      description="Interactive chronological timeline of Jim Valley's musical journey from 1953 to 2025."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Jim Valley's Journey" }]} />

        <header className="max-w-3xl space-y-4 mb-14">
          <Badge variant="amber">Interactive Timeline</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Jim Valley’s Journey
          </h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            Seven interconnected chapters—from Northwest garage rock pioneer and Raider to
            international children’s troubadour and adult contemporary recording artist.
          </p>
        </header>

        {/* Responsive Timeline: Vertical on mobile, alternating on desktop */}
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-[#DCD3BE]" />
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-0.5 bg-[#DCD3BE]" />

          <div className="space-y-10">
            {TIMELINE_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={`${item.year}-${item.title}`}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
                >
                  {/* Timeline Node */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-[#FCFAF3] bg-[#C68A22] shadow" />
                  <div className="md:hidden absolute left-4 top-6 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#FCFAF3] bg-[#C68A22]" />

                  <div
                    className={`pl-10 md:pl-0 ${
                      isLeft ? 'md:pr-6' : 'md:col-start-2 md:pl-6'
                    }`}
                  >
                    <Card className="overflow-hidden hover:shadow-md transition-shadow">
                      {item.image && (
                        <div className="aspect-[16/10] w-full bg-[#F4EFDF] overflow-hidden border-b border-[#DCD3BE] p-2">
                          <ResponsiveImage
                            assetKey={item.image}
                            alt={item.title}
                            fit="contain"
                            className="h-full w-full"
                          />
                        </div>
                      )}
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="default">{item.year}</Badge>
                          <span className="text-xs font-medium text-[#C68A22]">{item.era}</span>
                        </div>
                        <CardTitle className="text-xl mt-2">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-[#746E63] leading-relaxed">
                          {item.description}
                        </p>
                        {item.link && (
                          <Link
                            to={item.link}
                            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#174B55] hover:text-[#C68A22]"
                          >
                            <span>Explore Chapter</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
