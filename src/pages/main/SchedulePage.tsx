import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { BookingForm } from '@/components/forms/BookingForm';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const SchedulePage: React.FC = () => {
  return (
    <PageContainer
      title="Schedule & Booking Inquiry"
      description="Request booking information for Jim Valley school assemblies, workshops, family concerts, educational conferences, or Jim Valley Project performances."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: 'Schedule & Booking' }]} />

        <header className="max-w-3xl space-y-4">
          <Badge variant="amber">Booking Inquiry</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Schedule &amp; Booking
          </h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            Inquire about bringing Jim Valley to your school, educational conference, community
            festival, or concert venue.
          </p>
        </header>

        <Card className="p-6 sm:p-8">
          <CardHeader className="px-0 pt-0">
            <CardTitle>Program &amp; Event Inquiry Form</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <BookingForm />
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};
