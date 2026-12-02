import React from 'react';
import { Download, Printer } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { COLORING_PAGES } from '@/data/resources';
import { getImageAsset } from '@/data/images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export const ColoringPagesPage: React.FC = () => {
  const handlePrint = (imgUrl: string, title: string) => {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(
      `<html><head><title>${title} - Rainbow Planet Coloring Page</title></head><body style="margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;"><img src="${imgUrl}" style="max-width:100%;max-height:100vh;" onload="window.print()" /></body></html>`
    );
    win.document.close();
  };

  return (
    <PageContainer
      rainbow
      title="Coloring Pages — Rainbow Planet"
      description="Printable Rainbow Planet coloring pages featuring Jim Valley song illustrations."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Kids', to: '/rainbow-planet/kids' },
            { label: 'Coloring Pages' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Printable Activities</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Coloring Pages</h1>
          <p className="text-base text-[#746E63]">
            Original Rainbow Planet coloring book illustrations. Print directly or download to
            color at home or in the classroom!
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COLORING_PAGES.map((page) => {
            const asset = getImageAsset(page.image);
            const url = asset?.original || '';
            return (
              <Card key={page.id} className="flex flex-col overflow-hidden">
                <div className="aspect-[3/4] bg-white p-3 border-b border-[#DCD3BE]">
                  <ResponsiveImage
                    assetKey={page.image}
                    alt={`${page.title} coloring page`}
                    className="h-full w-full"
                    imgClassName="object-contain"
                  />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{page.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 text-xs text-[#746E63]">
                  Rainbow Planet Coloring Book Series
                </CardContent>
                <CardFooter className="flex gap-2">
                  {url && (
                    <>
                      <Button
                        type="button"
                        size="sm"
                        variant="default"
                        className="flex-1"
                        onClick={() => handlePrint(url, page.title)}
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Print</span>
                      </Button>
                      <Button asChild size="sm" variant="outline">
                        <a href={url} download>
                          <Download className="h-3.5 w-3.5" />
                          <span>Save</span>
                        </a>
                      </Button>
                    </>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </PageContainer>
  );
};
