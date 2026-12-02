import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Disc3, Guitar, Music, Sparkles, Quote, Calendar } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { SectionHeading } from '@/components/common/SectionHeading';
import { NewsletterForm } from '@/components/common/NewsletterForm';
import { ALBUMS } from '@/data/albums';
import { TIMELINE_MILESTONES } from '@/data/timeline';
import { VERIFIED_VIDEOS } from '@/data/resources';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const HomePage: React.FC = () => {
  const newestAlbum = ALBUMS[0]; // Hidden Gems (2025)
  const featuredVideos = VERIFIED_VIDEOS.slice(0, 3);
  const journeyPreview = TIMELINE_MILESTONES.filter((_, i) => [0, 3, 6, 9, 13].includes(i));

  return (
    <PageContainer
      title="Home"
      description="Official website of Jim Valley — American folk-rock singer-songwriter, Northwest Rock & Roll icon, and founder of Rainbow Planet."
    >
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#DCD3BE] bg-gradient-to-br from-[#F4EFDF] via-[#FCFAF3] to-[#F4EFDF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Split */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <Badge variant="amber" className="uppercase tracking-[0.18em]">
                Official Artist Archive &amp; Portfolio
              </Badge>
              <h1 className="font-serif text-hero font-bold text-[#174B55]">
                JIM VALLEY
              </h1>
              <p className="font-display text-xl sm:text-2xl italic text-[#235F68] leading-snug">
                American Folk-Rock Singer-Songwriter &amp; Northwest Rock &amp; Roll Icon
              </p>
              <p className="max-w-2xl text-base sm:text-lg text-[#29251F]/85 leading-relaxed">
                Multi-instrumentalist, flower child, beloved children’s music writer, performer
                and educator, gardener, lover of people and planet. From The Viceroys, Don &amp;
                The Goodtimes, and Paul Revere &amp; The Raiders to Rainbow Planet and{' '}
                <em>Hidden Gems</em> (2025).
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button asChild size="lg" variant="default">
                  <Link to="/music">
                    <Disc3 className="h-4 w-4" />
                    <span>Explore Music</span>
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/bio">
                    <span>Read Biography</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Right Split: Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md rounded-2xl border-2 border-[#DCD3BE] bg-[#FCFAF3] p-4 shadow-xl">
                <div className="aspect-square overflow-hidden rounded-xl bg-[#F4EFDF]">
                  <ResponsiveImage
                    assetKey="jim-young-and-old.jpg"
                    alt="Jim Valley at the piano in 1979 and today"
                    fit="contain"
                    className="h-full w-full"
                    priority
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#DCD3BE] pt-3 text-xs text-[#746E63]">
                  <span className="font-serif italic text-sm text-[#174B55]">
                    &ldquo;A Saga of Rock, Roll... and Rainbows&rdquo;
                  </span>
                  <span>1955 – 2025</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED ARTIST IDENTITIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Three Musical Worlds"
          title="Seven Decades of Song &amp; Storytelling"
          subtitle="From Pacific Northwest garage rock stages to international classrooms and intimate acoustic piano."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-[#174B55]/10 text-[#174B55]">
                <Guitar className="h-6 w-6" />
              </div>
              <CardTitle>Northwest Rock &amp; Roll Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63] leading-relaxed">
              <p>
                Writer and singer of the garage rock classic &ldquo;Little Sally Tease,&rdquo;
                pioneer with The Viceroys and Don &amp; The Goodtimes, and lead guitarist
                &ldquo;Harpo&rdquo; for Paul Revere &amp; The Raiders.
              </p>
              <Link to="/bio" className="inline-flex items-center gap-1 font-medium text-[#174B55] hover:text-[#C68A22]">
                <span>Read the Rock &amp; Roll years</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-[#4D8B55]/15 text-[#4D8B55]">
                <Sparkles className="h-6 w-6" />
              </div>
              <CardTitle>Children’s Music Educator</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63] leading-relaxed">
              <p>
                Founder of Rainbow Planet and Parent’s Choice award-winning troubadour who has
                shared music, movement, and songwriting workshops in 20 countries across 5
                continents.
              </p>
              <Link to="/rainbow-planet" className="inline-flex items-center gap-1 font-medium text-[#174B55] hover:text-[#C68A22]">
                <span>Visit Rainbow Planet</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-[#C68A22]/15 text-[#C68A22]">
                <Music className="h-6 w-6" />
              </div>
              <CardTitle>Singer-Songwriter &amp; Recording Artist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63] leading-relaxed">
              <p>
                From 1960s Laurel Canyon solo recordings to <em>Rolling Sea</em> (2002) and his
                2020–2025 renaissance of folk-rock, sacred poetry, and solo piano albums.
              </p>
              <Link to="/music" className="inline-flex items-center gap-1 font-medium text-[#174B55] hover:text-[#C68A22]">
                <span>Browse Discography</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FEATURED ALBUM: HIDDEN GEMS (2025) */}
      <section className="border-y border-[#DCD3BE] bg-[#FCFAF3]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-[#DCD3BE] shadow-lg bg-[#F4EFDF]">
                <ResponsiveImage
                  assetKey={newestAlbum.coverImage}
                  alt="Hidden Gems album cover"
                  fit="cover"
                  className="aspect-square w-full"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="amber">Newest Album Release • {newestAlbum.year}</Badge>
              <h2 className="font-serif text-section-title font-bold text-[#174B55]">
                {newestAlbum.title}
              </h2>
              <p className="text-base sm:text-lg text-[#29251F]/85 leading-relaxed">
                {newestAlbum.description}
              </p>
              <p className="text-sm text-[#746E63]">
                CDs are personally autographed by Jim Valley with free shipping ({newestAlbum.price})
                via the official shop.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="default" size="lg">
                  <Link to={`/music/${newestAlbum.slug}`}>
                    <Disc3 className="h-4 w-4" />
                    <span>Explore Hidden Gems</span>
                  </Link>
                </Button>
                <Button asChild variant="amber" size="lg">
                  <Link to="/shop">Buy Autographed CD</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RAINBOW PLANET FEATURE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#DCD3BE] bg-gradient-to-br from-[#174B55] to-[#235F68] text-[#FCFAF3] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-7 space-y-5">
              <Badge className="bg-[#D5AD62] text-[#25201C] border-none">
                Educational Platform &amp; Workshops
              </Badge>
              <h2 className="font-serif text-section-title font-bold text-[#FCFAF3]">
                The Magic of Rainbow Planet
              </h2>
              <p className="text-base sm:text-lg text-[#F4EFDF]/90 leading-relaxed">
                Children’s music, joyful education, and creative expression. Since 1980, Rainbow
                Planet Workshops have invited kids and teachers on a cooperative adventure of
                singing, movement, creative writing, and art—centered on Friendship, Self-Esteem,
                Diversity, Ecology, and Imagination.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="amber" size="lg">
                  <Link to="/rainbow-planet">Explore Rainbow Planet</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="bg-transparent text-[#FCFAF3] border-[#FCFAF3]/40 hover:bg-[#FCFAF3]/10 hover:text-[#FCFAF3]">
                  <Link to="/rainbow-planet/teachers">Teachers Hub</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 bg-[#25201C]/30 p-6 flex items-center justify-center">
              <div className="w-full max-w-sm overflow-hidden rounded-xl border border-[#FCFAF3]/20 shadow-lg">
                <ResponsiveImage
                  assetKey="workshops.jpg"
                  alt="Jim Valley leading a Rainbow Planet school workshop"
                  fit="cover-top"
                  className="aspect-[4/3] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JIM VALLEY PROJECT */}
      <section className="border-y border-[#DCD3BE] bg-[#FCFAF3]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Live Band • Formed 2017"
                title="The Jim Valley Project"
                subtitle="Inspired by the 2017 Buck Ormsby tribute concert, Jim returned to the bandstand with seasoned Pacific Northwest musicians."
              />
              <p className="text-sm sm:text-base text-[#746E63] leading-relaxed">
                Featuring Jim Valley’s originals—including songs from <em>Rolling Sea</em>—alongside
                classic rock &amp; roll from Paul Revere &amp; The Raiders, Jerry Lee Lewis, Roy
                Orbison, The Beatles, and The Band.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="default">
                  <Link to="/jvp">Meet the Band</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/schedule">
                    <Calendar className="h-4 w-4" />
                    <span>Inquire About Booking</span>
                  </Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCD3BE] shadow-md">
                <ResponsiveImage
                  assetKey="jvp-main.jpg"
                  alt="The Jim Valley Project band"
                  className="aspect-[16/9] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTIST JOURNEY TIMELINE PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Chronicle"
            title="A Life Lived in Color"
            subtitle="Key milestones across 70 years of rock, folk, education, and recording."
          />
          <Button asChild variant="outline">
            <Link to="/journey">
              <span>Full Interactive Timeline</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {journeyPreview.map((m) => (
            <Card key={m.year} className="flex flex-col">
              <CardHeader className="pb-2">
                <Badge variant="amber" className="w-fit">{m.year}</Badge>
                <CardTitle className="text-lg mt-2">{m.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-[#746E63] leading-relaxed">
                {m.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FEATURED OFFICIAL VIDEOS */}
      <section className="border-y border-[#DCD3BE] bg-[#FCFAF3]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Watch &amp; Listen"
            title="Featured Official Videos"
            subtitle="Live performances, Rainbow Planet workshops, and archival television appearances."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredVideos.map((vid) => (
              <Card key={vid.id} className="overflow-hidden">
                <div className="aspect-video w-full bg-[#25201C]">
                  <iframe
                    src={`https://www.youtube.com/embed/${vid.id}`}
                    title={vid.title}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <CardHeader className="p-4">
                  <Badge variant="secondary" className="w-fit mb-1">{vid.category}</Badge>
                  <CardTitle className="text-base">{vid.title}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From Listeners &amp; Educators"
          title="Verified Praise"
          align="center"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="p-6">
            <Quote className="h-7 w-7 text-[#C68A22] mb-3" />
            <blockquote className="font-display text-lg italic text-[#29251F] leading-relaxed">
              &ldquo;This touches the heart and carries it to the most wonderful place. It’s
              mesmerizing.&rdquo;
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#746E63]">
              — Nancy Immel, on <em>A Garden Faire</em>
            </p>
          </Card>
          <Card className="p-6">
            <Quote className="h-7 w-7 text-[#4D8B55] mb-3" />
            <blockquote className="font-display text-lg italic text-[#29251F] leading-relaxed">
              &ldquo;Jim brings something special to our schools—music, song, dance, poetry and a
              sense of community and friendship.&rdquo;
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#746E63]">
              — Rainbow Planet School Community Review
            </p>
          </Card>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="border-t border-[#DCD3BE] bg-[#174B55] text-[#FCFAF3]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Stay Connected with Jim Valley
          </h2>
          <p className="text-sm sm:text-base text-[#DCD3BE]">
            Sign up for news on new recordings, Jim Valley Project concerts, and Rainbow Planet
            school workshops.
          </p>
          <div className="mx-auto max-w-lg text-left">
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </section>
    </PageContainer>
  );
};
