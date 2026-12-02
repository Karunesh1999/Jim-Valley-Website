import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { PRESS_ARTICLES } from '@/data/programs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export const PressPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Press & Media Coverage — Rainbow Planet"
      description="Archived newspaper features and press coverage of Jim Valley and Rainbow Planet school programs."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Press & Media Coverage' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Press Archive</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Press &amp; Media Coverage
          </h1>
          <p className="text-base text-[#746E63]">
            Original newspaper clippings and archival PDFs documenting Jim Valley’s school
            workshops, performances, and Gig Harbor garden tour.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRESS_ARTICLES.map((art) => (
            <Card key={art.title} className="flex flex-col">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <Badge variant="secondary">{art.publication}</Badge>
                  <span className="text-xs text-[#746E63]">{art.date}</span>
                </div>
                <CardTitle className="text-xl">{art.title}</CardTitle>
                <p className="text-xs text-[#C68A22]">By {art.author}</p>
              </CardHeader>
              <CardContent className="flex-1 text-sm text-[#746E63] leading-relaxed">
                {art.excerpt}
              </CardContent>
              <CardFooter>
                {art.pdfUrl && (
                  <Button asChild variant="default" size="sm">
                    <a href={art.pdfUrl} target="_blank" rel="noreferrer">
                      <FileText className="h-4 w-4" />
                      <span>Read Original Article (PDF)</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                )}
                {art.imageUrl && (
                  <Button asChild variant="outline" size="sm">
                    <a href={art.imageUrl} target="_blank" rel="noreferrer">
                      <span>View Archival Clipping</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};
