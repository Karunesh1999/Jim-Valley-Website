import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const DvdsPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="DVDs — Music in Motion"
      description="Music in Motion DVD by Jim Valley and Rainbow Planet."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'DVDs' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Video Release</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Music in Motion (DVD)
          </h1>
          <p className="text-base text-[#746E63]">
            Experience Jim Valley’s workshop energy on screen ($12.99 on the official Rainbow
            Planet Store).
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7">
            <div className="aspect-video overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#25201C] shadow-md">
              <iframe
                src="https://www.youtube.com/embed/2K7xbu5vV5w"
                title="From Music in Motion — Rainbow Planet Workshop"
                className="h-full w-full"
                allowFullScreen
              />
            </div>
          </div>
          <div className="md:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Music in Motion — $12.99</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-[#746E63]">
                <p>
                  Includes live workshop performances such as &ldquo;Rainbow Planet&rdquo; with
                  movement and audience participation.
                </p>
                <Button asChild variant="amber" className="w-full">
                  <a href="https://www.rainbowplanet.com/store.html" target="_blank" rel="noreferrer">
                    <span>Order via Rainbow Planet Store</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
