import React from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const WhatsNewPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="What's New — Rainbow Planet"
      description="Latest album releases, Jim Valley Project concerts, and Rainbow Planet updates."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: "What's New" },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Updates &amp; Highlights</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">What’s New</h1>
          <p className="text-base text-[#746E63]">
            Recent highlights across Jim Valley’s adult contemporary releases, Jim Valley Project,
            and Rainbow Planet.
          </p>
        </header>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Badge variant="amber" className="w-fit mb-1">2025 Release</Badge>
              <CardTitle>Hidden Gems — New Retrospective Album</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63]">
              <p>
                Jim’s newest collection spans 1975 recordings with The Shoestring Orchestra &amp; Jim
                Hoke through 2024 sessions with The Jim Valley Project.
              </p>
              <Button asChild size="sm">
                <Link to="/music/hidden-gems">Explore Hidden Gems</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-1">2023 Release</Badge>
              <CardTitle>Toward the Sacred</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#746E63]">
              <p>
                A collection of contemplative songs inspired by Rumi, A.A. Milne, and universal
                connection.
              </p>
              <Button asChild size="sm" variant="outline">
                <Link to="/music/toward-the-sacred">Explore Toward the Sacred</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};
