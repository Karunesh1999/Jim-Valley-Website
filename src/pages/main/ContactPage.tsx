import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Sparkles, Calendar } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ContactForm } from '@/components/forms/ContactForm';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const ContactPage: React.FC = () => {
  return (
    <PageContainer
      title="Contact Jim Valley"
      description="Contact Jim Valley for music inquiries, concerts, and general questions."
    >
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Contact' }]} />

        <header className="max-w-3xl space-y-4">
          <Badge variant="amber">Get in Touch</Badge>
          <h1 className="font-serif text-hero font-bold text-[#174B55]">Contact</h1>
          <p className="text-base sm:text-lg text-[#746E63] leading-relaxed">
            Reach out to Jim Valley for music inquiries, album questions, or concert appearances.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle>Send a Message to Jim Valley</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <ContactForm recipientEmail="JimValley@Comcast.net" />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Direct Music Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[#746E63]">
                <p className="flex items-center gap-2 text-[#29251F] font-medium">
                  <Mail className="h-4 w-4 text-[#C68A22]" />
                  <a href="mailto:JimValley@Comcast.net" className="hover:underline">
                    JimValley@Comcast.net
                  </a>
                </p>
                <p className="text-xs">
                  Source: jimvalley.com/contact.html. Please verify current availability when
                  reaching out about live dates.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#4D8B55]/30 bg-[#4D8B55]/5">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#4D8B55]" />
                  <span>Rainbow Planet School Bookings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-[#746E63]">
                <p>
                  For Rainbow Planet school assemblies, week-long workshops, and educational
                  conferences, please use the dedicated Rainbow Planet contact or booking inquiry
                  form.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="default">
                    <Link to="/schedule">
                      <Calendar className="h-4 w-4" />
                      <span>Booking Form</span>
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/rainbow-planet/contact">RP Contact Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
