import React from 'react';
import { FileText } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ImageGallery } from '@/components/common/ImageGallery';
import { TEACHER_MOVEMENTS } from '@/data/resources';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const MovementsPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Song Movements — Rainbow Planet"
      description="Illustrated movement sheets for Rainbow Planet songs including Hand Jive, Penguins, Splish Splash, Joy-oy-oy, and Friendship Train."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Teachers', to: '/rainbow-planet/teachers' },
            { label: 'Song Movements' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Movement &amp; Music</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Song Movements</h1>
          <p className="text-base text-[#746E63]">
            Movement and music work together—click any movement sheet below to enlarge, or download
            the <em>Friendship Train</em> movement guide PDF.
          </p>
          <Button asChild variant="amber">
            <a
              href="/assets/pdfs/rainbow-planet/friendship_movements.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText className="h-4 w-4" />
              <span>Friendship Train Movements (PDF)</span>
            </a>
          </Button>
        </header>

        <ImageGallery
          items={TEACHER_MOVEMENTS.map((m) => ({
            image: m.image,
            title: m.title,
            caption: m.description,
          }))}
          columns={2}
        />
      </div>
    </PageContainer>
  );
};
