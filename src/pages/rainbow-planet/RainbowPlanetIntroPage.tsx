import React from 'react';
import { Link } from 'react-router-dom';
import { Music, BookOpen, Palette, School, Calendar, HeartHandshake, Smile, Globe, Leaf } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { RAINBOW_PILLARS, RAINBOW_PROGRAMS } from '@/data/programs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const RainbowPlanetIntroPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Rainbow Planet — Children's Music & Joyful Education"
      description="Rainbow Planet Children's Music Workshops take kids and teachers on a cooperative adventure of creative expression through music, movement, and art."
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs items={[{ label: 'Rainbow Planet' }]} />

        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
<h1 className="font-serif text-hero font-bold text-[#174B55]">
              RAINBOW PLANET
            </h1>
            <p className="font-display text-xl sm:text-2xl italic text-[#4D8B55]">
              Children’s Music, Joyful Education &amp; Nature Workshops
            </p>
            <p className="text-base sm:text-lg text-[#29251F]/85 leading-relaxed">
              Rainbow Planet Children’s Music Workshops take kids and teachers on a cooperative
              adventure of creative expression—exploring group singing, movement, creative writing,
              and art through themes of Friendship, Self-Esteem, Diversity, Ecology, and
              Imagination.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="amber" size="lg">
                <Link to="/schedule">
                  <Calendar className="h-4 w-4" />
                  <span>Book a School Visit</span>
                </Link>
              </Button>
              <Button asChild variant="default" size="lg">
                <Link to="/rainbow-planet/school-workshops">Explore Workshops</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/rainbow-planet/store">Visit RP Store</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-4 shadow-lg space-y-3">
              <ResponsiveImage
                assetKey="rainbowplanet-blue.png"
                alt="Welcome to Rainbow Planet"
                fit="contain"
                className="w-full rounded-lg bg-[#FCFAF3]"
                priority
              />
              <ResponsiveImage
                assetKey="kids.jpg"
                alt="Children participating in Rainbow Planet assembly"
                fit="cover-top"
                className="aspect-[4/3] w-full rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Core Themes of Rainbow Planet"
            subtitle="Since 1980, Jim Valley has helped children in 20 countries on 5 continents feel special and creative."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RAINBOW_PILLARS.map((pillar, idx) => {
              const PILLAR_ICONS = [Palette, HeartHandshake, Smile, Globe, Leaf, Music];
              const PillarIcon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Card key={pillar} className="border-l-4 border-l-[#4D8B55]">
                  <CardContent className="p-5 flex items-start gap-3">
                    <PillarIcon className="h-5 w-5 shrink-0 text-[#4D8B55] mt-0.5" />
                    <p className="font-medium text-sm sm:text-base text-[#174B55]">{pillar}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Quick Hubs */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <School className="h-7 w-7 text-[#4E8FB5] mb-1" />
              <CardTitle>School Programs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63]">
              <p>Assemblies, one-day workshops, week-long residencies, family concerts, and keynotes.</p>
              <Button asChild size="sm" variant="outline">
                <Link to="/rainbow-planet/school-assemblies">View Programs</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <BookOpen className="h-7 w-7 text-[#4D8B55] mb-1" />
              <CardTitle>Teachers Resource Hub</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63]">
              <p>Song lyrics index, illustrated movement sheets, lesson plans, posters, and reviews.</p>
              <Button asChild size="sm" variant="outline">
                <Link to="/rainbow-planet/teachers">Teachers Hub</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <Palette className="h-7 w-7 text-[#D96B52] mb-1" />
              <CardTitle>Kids Activity Hub</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63]">
              <p>Printable coloring pages, student art gallery, kids poetry, and student feedback.</p>
              <Button asChild size="sm" variant="outline">
                <Link to="/rainbow-planet/kids">Kids Hub</Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Featured Programs */}
        <section className="space-y-8">
          <SectionHeading eyebrow="Programs" title="Assemblies, Workshops &amp; Concerts" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RAINBOW_PROGRAMS.slice(0, 3).map((prog) => (
              <Card key={prog.slug} className="overflow-hidden flex flex-col">
                <div className="aspect-[16/10] bg-[#F4EFDF]">
                  <ResponsiveImage assetKey={prog.image} alt={prog.title} fit="cover-top" className="h-full w-full" />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">{prog.title}</CardTitle>
                  <p className="text-xs text-[#C68A22] font-medium">{prog.subtitle}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between gap-4 text-sm text-[#746E63]">
                  <p>{prog.summary}</p>
                  <Button asChild size="sm" variant="default" className="w-fit">
                    <Link to={`/rainbow-planet/${prog.slug}`}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Children's Music Callout */}
        <section className="rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#4D8B55]">
              <Music className="h-4 w-4" />
              <span>Parent’s Choice Award Winner</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#174B55]">
              Children’s Music CDs, Books &amp; DVD
            </h2>
            <p className="text-sm text-[#746E63] max-w-2xl">
              Explore <em>Rainbow Planet</em>, <em>Friendship Train</em>, <em>Rainbow Garden</em>,{' '}
              <em>We Have a Dream</em>, <em>Rainbow Dreams</em>, and the 6-title Rainbow Planet Book
              Series.
            </p>
          </div>
          <Button asChild variant="amber" size="lg" className="shrink-0">
            <Link to="/rainbow-planet/cds">Browse Children’s Music</Link>
          </Button>
        </section>
      </div>
    </PageContainer>
  );
};
