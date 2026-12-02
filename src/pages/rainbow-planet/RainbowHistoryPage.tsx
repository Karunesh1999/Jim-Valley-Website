import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Badge } from '@/components/ui/badge';

const HISTORY_ITEMS = [
  {
    title: 'Childhood & Family Piano Singalongs',
    text: 'As a young boy, Jim always felt a magical love toward music and dance. His parents and both grandmothers played piano at family gatherings, and they sang happy songs together on road trips.',
    image: 'age4.jpg',
    caption: 'Jim Valley at age 4–5.',
  },
  {
    title: 'Holding a French Horn & Learning Trumpet (1953)',
    text: 'After holding a cousin’s French horn, Jim knew he wanted more than anything to make music. In the fourth grade (1953), he learned the trumpet.',
    image: 'history.jpg',
    caption: 'Young Jim Valley.',
  },
  {
    title: 'First Guitar & The Viceroys',
    text: 'Picking up guitar at 15, Jim formed Vince Valley & The Chain Gang, soon becoming The Viceroys—pioneers of Northwest rock and roll.',
    image: 'viceroys.jpg',
    caption: 'The Viceroys.',
  },
  {
    title: 'Don & The Goodtimes & Paul Revere & The Raiders',
    text: 'From Don & The Goodtimes ("Little Sally Tease") to joining Paul Revere & The Raiders as "Harpo" on national television.',
    image: 'prr2.gif',
    caption: 'Jim Valley with Paul Revere & The Raiders.',
  },
];

export const RainbowHistoryPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Rainbow Planet History — How I Became a Singer"
      description="My Musical History: How I Became a Singer by Jim Valley."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'History' },
          ]}
        />

        <header className="space-y-4">
          <Badge variant="rainbow">Musical History</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            My Musical History: How I Became a Singer
          </h1>
          <p className="text-sm font-medium text-[#C68A22]">By Jim Valley</p>
        </header>

        <div className="space-y-12">
          {HISTORY_ITEMS.map((item) => (
            <div key={item.title} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-3">
                <h2 className="font-serif text-2xl font-bold text-[#174B55]">{item.title}</h2>
                <p className="text-base text-[#29251F]/90 leading-relaxed">{item.text}</p>
              </div>
              <div className="md:col-span-5">
                <figure className="rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] p-3 shadow-sm">
                  <ResponsiveImage
                    assetKey={item.image}
                    alt={item.caption}
                    fit="natural"
                    className="w-full rounded-lg"
                  />
                  <figcaption className="mt-2 text-xs italic text-[#746E63]">{item.caption}</figcaption>
                </figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
