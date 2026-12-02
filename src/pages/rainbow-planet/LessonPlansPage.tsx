import React from 'react';
import { Download, FileText } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { LESSON_PLAN_RESOURCES } from '@/data/resources';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export const LessonPlansPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Lesson Plans — Rainbow Planet"
      description="Lesson plans, poetry writing ideas, and downloadable PDF guides for Rainbow Planet educators."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Teachers', to: '/rainbow-planet/teachers' },
            { label: 'Lesson Plans' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">Educator Library</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Lesson Plans</h1>
          <p className="text-base text-[#746E63]">
            Downloadable classroom guides and poetry writing inspiration from teachers who prepared
            their classes for Jim Valley’s visits.
          </p>
        </header>

        {/* PDF Resource Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LESSON_PLAN_RESOURCES.map((res) => (
            <Card key={res.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-2 text-[#4D8B55]">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">PDF Resource</span>
                </div>
                <CardTitle className="text-xl mt-1">{res.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 text-sm text-[#746E63]">
                {res.description}
              </CardContent>
              <CardFooter>
                <Button asChild variant="default" size="sm">
                  <a href={res.pdfUrl} target="_blank" rel="noreferrer" download>
                    <Download className="h-4 w-4" />
                    <span>Open / Download PDF</span>
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Featured Lesson Story: Writing Poetry by Victoria Bien */}
        <Card className="p-6 sm:p-8 space-y-4">
          <Badge variant="secondary">Classroom Case Study</Badge>
          <h2 className="font-serif text-2xl font-bold text-[#174B55]">
            Writing Poetry — by Victoria Bien
          </h2>
          <p className="text-sm sm:text-base text-[#29251F]/85 leading-relaxed">
            &ldquo;Rainbow&rdquo; was written as a small-group assignment to prepare for Jim’s visit.
            Students brainstormed why they loved rainbows and how they made them feel, and Mrs.
            Bien wove the strongest lines from six groups into one collaborative poem—which Jim set
            to melody and recorded on <em>Rainbow Garden</em>.
          </p>
        </Card>
      </div>
    </PageContainer>
  );
};
