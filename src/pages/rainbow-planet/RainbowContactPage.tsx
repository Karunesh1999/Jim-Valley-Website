import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Calendar, AlertCircle } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ContactForm } from '@/components/forms/ContactForm';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const RainbowContactPage: React.FC = () => {
  return (
    <PageContainer
      rainbow
      title="Rainbow Planet Contact"
      description="Contact Rainbow Planet for school assemblies, workshops, wholesale orders, and educational conferences."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Rainbow Planet', to: '/rainbow-planet' },
            { label: 'Contact' },
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <Badge variant="rainbow">School &amp; Educational Inquiries</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">
            Rainbow Planet Contact
          </h1>
          <p className="text-base text-[#746E63]">
            For school assemblies, week-long workshops, educational conferences, and school/wholesale
            product orders.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle>Message Rainbow Planet</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <ContactForm recipientEmail="rainbowplanet@comcast.net" />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Source Contact Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[#29251F]">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#4D8B55]" />
                  <a href="mailto:rainbowplanet@comcast.net" className="hover:underline">
                    rainbowplanet@comcast.net
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#4D8B55]" />
                  <a href="mailto:jimvalley@rainbowplanet.com" className="hover:underline">
                    jimvalley@rainbowplanet.com
                  </a>
                </p>
                <p className="flex items-center gap-2 text-[#746E63]">
                  <Phone className="h-4 w-4 text-[#4D8B55]" />
                  <span>1-866-863-7739 / 253-265-3758 / 253-225-0701</span>
                </p>
                <div className="flex items-start gap-2 rounded-lg bg-[#F4EFDF] p-3 text-xs text-[#746E63]">
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#C68A22] mt-0.5" />
                  <span>
                    Historical phone numbers and email addresses are preserved from
                    rainbowplanet.com; please verify current availability before booking.
                  </span>
                </div>
                <Button asChild variant="amber" className="w-full mt-2">
                  <Link to="/schedule">
                    <Calendar className="h-4 w-4" />
                    <span>Open Booking Inquiry Form</span>
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
