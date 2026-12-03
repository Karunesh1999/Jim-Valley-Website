import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, FileText } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ProgramDetailLayoutProps {
  title: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  pdfUrl?: string;
  pdfLabel?: string;
  children?: React.ReactNode;
}

export const ProgramDetailLayout: React.FC<ProgramDetailLayoutProps> = ({
  title,
  eyebrow,
  subtitle,
  description,
  image,
  imageAlt,
  highlights,
  pdfUrl,
  pdfLabel,
  children,
}) => {
  return (
    <PageContainer rainbow title={`${title} — Rainbow Planet`} description={description}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Badge variant="rainbow">{eyebrow}</Badge>
            <h1 className="font-serif text-hero font-bold text-[#174B55]">{title}</h1>
            <p className="font-display text-xl italic text-[#4D8B55]">{subtitle}</p>
            <p className="text-base text-[#29251F]/90 leading-relaxed">{description}</p>

            <ul className="space-y-2.5 pt-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#29251F]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4D8B55] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-3">
              <Button asChild variant="amber" size="lg">
                <Link to="/schedule">
                  <Calendar className="h-4 w-4" />
                  <span>Request Booking Info</span>
                </Link>
              </Button>
              {pdfUrl && (
                <Button asChild variant="outline" size="lg">
                  <a href={pdfUrl} target="_blank" rel="noreferrer">
                    <FileText className="h-4 w-4" />
                    <span>{pdfLabel || 'Download PDF'}</span>
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#DCD3BE] bg-[#FCFAF3] p-3 shadow-lg">
              <ResponsiveImage
                assetKey={image}
                alt={imageAlt}
                fit="natural"
                className="w-full rounded-xl"
                priority
              />
            </div>
          </div>
        </div>

        {children}
      </div>
    </PageContainer>
  );
};
