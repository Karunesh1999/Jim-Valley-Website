import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BOOK_TITLES = [
  'Friendship Train',
  'Bo-wo-wones',
  'Joy-oy-oy',
  'Penguins Are My Favorite Sort of Frogs',
  'Rain Forest',
  'Rainbow Planet',
];

export const BooksPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Books & Musical Play — Rainbow Planet"
      description="The Rainbow Planet Book Series (Big Books & Student Books) and Wishes Come True musical play by Jim Valley."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Books' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow" className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Reading &amp; Music</span>
          </Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Rainbow Planet Books &amp; Musical Play
          </h1>
          <p className="text-base text-[#746E63]">
            Journey to a place where you and your students can explore friendships, diversity, and
            imagination through songs and creative movement.
          </p>
        </header>

        {/* Book Series */}
        <Card className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <ResponsiveImage
                assetKey="fan-of-books.gif"
                alt="The Rainbow Planet Book Series"
                className="rounded-xl border border-[#DCD3BE] bg-white p-2"
                imgClassName="object-contain"
              />
            </div>
            <div className="md:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#174B55]">
                The Rainbow Planet Book Series
              </h2>
              <p className="text-sm text-[#746E63]">
                Available in Big Books ($20.00 each) or Student Books ($6.00 each). Integrates
                across the curriculum and encourages creative movement and imagination.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-medium text-[#174B55]">
                {BOOK_TITLES.map((t) => (
                  <li key={t} className="rounded-md bg-[#F4EFDF] px-3 py-2 border border-[#DCD3BE]">
                    {t}
                  </li>
                ))}
              </ul>
              <Button asChild variant="amber">
                <a href="https://www.rainbowplanet.com/books.php" target="_blank" rel="noreferrer">
                  <span>Order Books on Source Site</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </Card>

        {/* Wishes Come True */}
        <Card className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <ResponsiveImage
                assetKey="wishescometrue.jpg"
                alt="Wishes Come True Musical Play"
                className="rounded-xl border border-[#DCD3BE] bg-white p-2 max-w-xs mx-auto"
                imgClassName="object-contain"
              />
            </div>
            <div className="md:col-span-8 space-y-4">
              <Badge variant="secondary">Musical Play for Grades 3–7</Badge>
              <CardHeader className="p-0">
                <CardTitle className="text-2xl">
                  Wishes Come True (Secrets of the Rainbow Planet)
                </CardTitle>
                <p className="text-xs text-[#C68A22] font-medium">
                  By Jim Valley and Donalee Knowlton
                </p>
              </CardHeader>
              <CardContent className="p-0 space-y-3 text-sm text-[#746E63] leading-relaxed">
                <p>
                  Andy Alexander is trying to make sense of fickle friendships, neighborhood bullies,
                  and peer pressure. Traveling through his dreams, with the help of unique
                  characters and catchy tunes inside his imagination, Andy discovers that wishes
                  really can come true.
                </p>
                <p className="font-medium text-[#174B55]">
                  Available as a book ($12.00) and a full-instrumentation Performance CD without
                  vocals ($14.99–$20.00) so your school group can do the singing!
                </p>
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
};
