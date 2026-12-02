import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Music2 } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BAND_MEMBERS = [
  {
    name: 'Jim Valley',
    role: 'Vocals, Guitar & Songwriter — Founder',
    status: 'Founding Member',
    note: 'Lead singer-songwriter performing originals from Rolling Sea, Hidden Gems, and classic Northwest rock.',
  },
  {
    name: 'Billy Odden',
    role: 'Bass',
    status: 'Original JVP Member',
    note: 'Brought together with Jim Valley at the formation of the Jim Valley Project.',
  },
  {
    name: 'Russ Salton',
    role: 'Guitar, Vocals & Songwriter',
    status: 'Original JVP Member',
    note: 'Contributes guitar, vocals, and original songs to the band’s live repertoire.',
  },
  {
    name: 'Jamie LeMessurier',
    role: 'Drums',
    status: 'Founding Drummer (Later Took a Break)',
    note: 'Original drummer when the Jim Valley Project formed in 2017; later elected to take a break.',
  },
  {
    name: 'Billy "Pocket" Barner',
    role: 'Drums',
    status: 'Subsequent Drummer',
    note: 'Stepped in on drums following Jamie LeMessurier’s break.',
  },
  {
    name: 'Peter Beresford',
    role: 'Drums',
    status: 'Subsequent / Recent Drummer',
    note: 'Later joined the drum chair and appears on Hidden Gems (2025) recordings with the band.',
  },
];

export const JvpPage: React.FC = () => {
  return (
    <PageContainer
      title="Jim Valley Project"
      description="Official band profile of the Jim Valley Project — formation story, musicians, live concert videos, and booking."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs items={[{ label: 'Jim Valley Project' }]} />

        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <Badge variant="amber">Live Band • Formed 2017</Badge>
            <h1 className="font-serif text-hero font-bold text-[#174B55]">
              Jim Valley Project
            </h1>
            <p className="text-base sm:text-lg text-[#29251F]/85 leading-relaxed">
              For over three decades, Jim Valley was mostly engaged in solo projects, albums, and
              children’s workshops—with occasional exceptions like the &ldquo;Rainbow Revue&rdquo;
              band or guesting with The Kingsmen and The Daily Flash. In March 2017, an all-star
              tribute concert celebrating Buck Ormsby of the Fabulous Wailers inspired Jim to form
              a new band at last.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="amber" size="lg">
                <Link to="/schedule">
                  <Calendar className="h-4 w-4" />
                  <span>Book the Band</span>
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/music/hidden-gems">Hear Hidden Gems (2025)</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-4 shadow-lg space-y-3">
              <ResponsiveImage
                assetKey="jim-valley-project-logo-2.jpg"
                alt="Jim Valley Project Logo"
                fit="contain"
                className="rounded-lg aspect-[3/2] w-full bg-[#F4EFDF]"
              />
              <ResponsiveImage
                assetKey="jvp-main.jpg"
                alt="Jim Valley Project performing live"
                fit="contain"
                className="rounded-lg aspect-[16/9] w-full bg-[#F4EFDF]"
              />
            </div>
          </div>
        </section>

        {/* Band Members */}
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Musicians &amp; Lineup History"
            title="Band Members"
            subtitle="Distinguishing founding members and subsequent drummers as documented on jimvalley.com."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BAND_MEMBERS.map((member) => (
              <Card key={member.name}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Users className="h-4 w-4 text-[#C68A22]" />
                    <Badge variant="secondary">{member.status}</Badge>
                  </div>
                  <CardTitle className="text-xl mt-2">{member.name}</CardTitle>
                  <p className="text-xs font-medium text-[#174B55]">{member.role}</p>
                </CardHeader>
                <CardContent className="text-sm text-[#746E63] leading-relaxed">
                  {member.note}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Repertoire & Live Highlights */}
        <section className="rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-8 space-y-6">
          <div className="flex items-center gap-2 text-[#C68A22] text-xs font-semibold uppercase tracking-widest">
            <Music2 className="h-4 w-4" />
            <span>Repertoire</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#174B55]">
            Originals &amp; Danceable Classic Covers
          </h2>
          <p className="text-base text-[#29251F]/85 leading-relaxed">
            The Jim Valley Project performs Jim’s originals—including many drawn from{' '}
            <em>Rolling Sea</em> and <em>Hidden Gems</em>—plus Russ Salton’s originals and an
            eclectic, danceable batch of cover tunes from Paul Revere &amp; The Raiders, Jerry Lee
            Lewis, Roy Orbison, The Beatles, The Band, Elton John, Dire Straits, and Stevie Ray
            Vaughan.
          </p>
        </section>

        {/* Concert Videos */}
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Live Footage"
            title="Watch the Jim Valley Project"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#25201C] aspect-video shadow-md">
              <iframe
                src="https://www.youtube.com/embed/iBdHXvyoX68"
                title="Jim Valley Project Live Performance 1"
                className="h-full w-full"
                loading="lazy"
                allowFullScreen
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#25201C] aspect-video shadow-md">
              <iframe
                src="https://www.youtube.com/embed/50J2E8GM_VU"
                title="Jim Valley Project Live Performance 2"
                className="h-full w-full"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </div>
    </PageContainer>
  );
};
